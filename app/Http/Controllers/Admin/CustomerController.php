<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BookingCommunication;
use App\Models\BookingDocument;
use App\Models\BookingPayment;
use App\Models\BookingPlan;
use App\Models\ContactMessage;
use App\Models\Customer;
use App\Models\CustomTripEnquiry;
use App\Models\TourBooking;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Inertia\Inertia;
use Inertia\Response;

class CustomerController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view customers'), 403);

        $validated = $request->validate([
            'search' => ['nullable', 'string', 'max:255'],
            'repeat_only' => ['nullable', 'boolean'],
            'country' => ['nullable', 'string', 'max:255'],
        ]);

        $filters = [
            'search' => $validated['search'] ?? '',
            'repeat_only' => (bool) ($validated['repeat_only'] ?? false),
            'country' => $validated['country'] ?? '',
        ];

        $customers = Customer::query()
            ->search($filters['search'])
            ->when($filters['repeat_only'], fn (Builder $query) => $query->where('is_repeat_customer', true))
            ->when($filters['country'], fn (Builder $query) => $query->where('country', $filters['country']))
            ->latest('last_activity_at')
            ->latest()
            ->paginate(15)
            ->withQueryString()
            ->through(fn (Customer $customer) => $this->formatCustomerIndex($customer));

        $countries = Customer::query()
            ->whereNotNull('country')
            ->where('country', '!=', '')
            ->distinct()
            ->orderBy('country')
            ->pluck('country')
            ->values();

        return Inertia::render('Admin/Customers/Index', [
            'customers' => $customers,
            'filters' => $filters,
            'countries' => $countries,
            'stats' => [
                'total_customers' => Customer::query()->count(),
                'repeat_customers' => Customer::query()->where('is_repeat_customer', true)->count(),
                'active_customers' => Customer::query()->where('status', Customer::STATUS_ACTIVE)->count(),
                'countries_count' => Customer::query()
                    ->whereNotNull('country')
                    ->where('country', '!=', '')
                    ->distinct('country')
                    ->count('country'),
            ],
            'canSync' => $request->user()->can('sync customers'),
        ]);
    }

    public function show(Request $request, Customer $customer): Response
    {
        abort_unless($request->user()->can('view customers'), 403);

        $summary = $this->customerSummary($customer);

        $tourBookings = $this->customerTourBookingsQuery($customer)
            ->with(['tourPackage'])
            ->latest()
            ->limit(20)
            ->get()
            ->map(fn (TourBooking $booking) => $this->formatTourBooking($booking));

        $bookingPlans = BookingPlan::query()
            ->with(['tourBooking.tourPackage'])
            ->whereHas('tourBooking', fn (Builder $query) => $this->applyTourBookingCustomerMatch($query, $customer))
            ->latest()
            ->limit(20)
            ->get()
            ->map(fn (BookingPlan $plan) => $this->formatBookingPlan($plan));

        $bookingPayments = BookingPayment::query()
            ->with(['tourBooking.tourPackage', 'bookingPlan'])
            ->whereHas('tourBooking', fn (Builder $query) => $this->applyTourBookingCustomerMatch($query, $customer))
            ->latest()
            ->limit(20)
            ->get()
            ->map(fn (BookingPayment $payment) => $this->formatBookingPayment($payment));

        $bookingDocuments = BookingDocument::query()
            ->with(['tourBooking.tourPackage', 'bookingPlan', 'bookingPayment'])
            ->whereHas('tourBooking', fn (Builder $query) => $this->applyTourBookingCustomerMatch($query, $customer))
            ->latest()
            ->limit(20)
            ->get()
            ->map(fn (BookingDocument $document) => $this->formatBookingDocument($document));

        $bookingCommunications = BookingCommunication::query()
            ->with(['tourBooking.tourPackage', 'bookingPlan', 'bookingPayment', 'bookingDocument', 'handledBy'])
            ->whereHas('tourBooking', fn (Builder $query) => $this->applyTourBookingCustomerMatch($query, $customer))
            ->latest('communication_date')
            ->latest()
            ->limit(20)
            ->get()
            ->map(fn (BookingCommunication $communication) => $this->formatBookingCommunication($communication));

        $customTripEnquiries = $this->customerCustomTripEnquiriesQuery($customer)
            ->latest()
            ->limit(20)
            ->get()
            ->map(fn (CustomTripEnquiry $enquiry) => $this->formatCustomTripEnquiry($enquiry));

        $contactMessages = $this->customerContactMessagesQuery($customer)
            ->latest()
            ->limit(20)
            ->get()
            ->map(fn (ContactMessage $message) => $this->formatContactMessage($message));

        return Inertia::render('Admin/Customers/Show', [
            'customer' => $this->formatCustomerShow($customer),
            'summary' => $summary,
            'tourBookings' => $tourBookings,
            'bookingPlans' => $bookingPlans,
            'bookingPayments' => $bookingPayments,
            'bookingDocuments' => $bookingDocuments,
            'bookingCommunications' => $bookingCommunications,
            'customTripEnquiries' => $customTripEnquiries,
            'contactMessages' => $contactMessages,
            'currency' => 'USD',
        ]);
    }

    public function sync(Request $request): RedirectResponse
    {
        abort_unless($request->user()->can('sync customers'), 403);

        $createdOrUpdated = 0;

        DB::transaction(function () use ($request, &$createdOrUpdated) {
            $profiles = collect()
                ->merge($this->profilesFromTourBookings())
                ->merge($this->profilesFromCustomTripEnquiries())
                ->merge($this->profilesFromContactMessages());

            $profiles
                ->filter(fn (array $profile) => ! empty($profile['email']) || ! empty($profile['phone']))
                ->each(function (array $profile) use ($request, &$createdOrUpdated) {
                    $customer = $this->findMatchingCustomer($profile);

                    $touchpoints = $this->countTouchpoints($profile['email'] ?? null, $profile['phone'] ?? null);
                    $lastActivity = $this->latestActivityAt($profile['email'] ?? null, $profile['phone'] ?? null);

                    if (! $customer) {
                        $customer = new Customer();
                        $customer->uuid = (string) str()->uuid();
                        $customer->created_by = $request->user()->id;
                    }

                    $customer->fill([
                        'name' => $customer->name ?: ($profile['name'] ?? null),
                        'email' => $customer->email ?: ($profile['email'] ?? null),
                        'phone' => $customer->phone ?: ($profile['phone'] ?? null),
                        'country' => $customer->country ?: ($profile['country'] ?? null),
                        'source' => $customer->source ?: ($profile['source'] ?? null),
                        'status' => $customer->status ?: Customer::STATUS_ACTIVE,
                        'total_touchpoints' => $touchpoints,
                        'is_repeat_customer' => $touchpoints >= 2,
                        'last_activity_at' => $lastActivity,
                        'updated_by' => $request->user()->id,
                    ]);

                    $customer->save();
                    $createdOrUpdated++;
                });
        });

        return redirect()
            ->route('admin.customers.index')
            ->with('success', "{$createdOrUpdated} customer profiles synced successfully.");
    }

    private function formatCustomerIndex(Customer $customer): array
    {
        return [
            'id' => $customer->id,
            'uuid' => $customer->uuid,
            'name' => $customer->name,
            'email' => $customer->email,
            'phone' => $customer->phone,
            'country' => $customer->country,
            'source' => $customer->source,
            'status' => $customer->status,
            'total_touchpoints' => $customer->total_touchpoints,
            'is_repeat_customer' => $customer->is_repeat_customer,
            'last_activity_at' => optional($customer->last_activity_at)->format('Y-m-d'),
            'show_url' => route('admin.customers.show', $customer->uuid),
        ];
    }

    private function formatCustomerShow(Customer $customer): array
    {
        return [
            'id' => $customer->id,
            'uuid' => $customer->uuid,
            'name' => $customer->name,
            'email' => $customer->email,
            'phone' => $customer->phone,
            'country' => $customer->country,
            'source' => $customer->source,
            'status' => $customer->status,
            'total_touchpoints' => $customer->total_touchpoints,
            'is_repeat_customer' => $customer->is_repeat_customer,
            'last_activity_at' => optional($customer->last_activity_at)->format('Y-m-d H:i'),
            'admin_note' => $customer->admin_note,
        ];
    }

    private function customerSummary(Customer $customer): array
    {
        $bookingQuery = $this->customerTourBookingsQuery($customer);

        $totalBookings = (clone $bookingQuery)->count();

        $confirmedBookings = 0;

        if (Schema::hasColumn('tour_bookings', 'status')) {
            $confirmedBookings = (clone $bookingQuery)
                ->whereIn('status', ['confirmed', 'approved', 'completed'])
                ->count();
        }

        $paymentQuery = BookingPayment::query()
            ->whereHas('tourBooking', fn (Builder $query) => $this->applyTourBookingCustomerMatch($query, $customer));

        $totalPaidAmount = (clone $paymentQuery)
            ->whereIn('status', ['received', 'verified'])
            ->sum('amount');

        $pendingPaymentAmount = (clone $paymentQuery)
            ->where('status', 'pending')
            ->sum('amount');

        $outstandingBalance = BookingPlan::query()
            ->whereHas('tourBooking', fn (Builder $query) => $this->applyTourBookingCustomerMatch($query, $customer))
            ->sum('balance_amount');

        $latestBookingDate = (clone $bookingQuery)->latest()->value('created_at');

        return [
            'total_bookings' => $totalBookings,
            'confirmed_bookings' => $confirmedBookings,
            'total_paid_amount' => round((float) $totalPaidAmount, 2),
            'pending_payment_amount' => round((float) $pendingPaymentAmount, 2),
            'outstanding_balance' => round((float) $outstandingBalance, 2),
            'latest_booking_date' => $latestBookingDate
                ? optional($latestBookingDate)->format('Y-m-d')
                : null,
            'repeat_customer_detected' => $customer->is_repeat_customer,
            'total_touchpoints' => $customer->total_touchpoints,
        ];
    }

    private function customerTourBookingsQuery(Customer $customer): Builder
    {
        return TourBooking::query()
            ->where(function (Builder $query) use ($customer) {
                $this->applyTourBookingCustomerMatch($query, $customer);
            });
    }

    private function customerCustomTripEnquiriesQuery(Customer $customer): Builder
    {
        $query = CustomTripEnquiry::query();

        return $query->where(function (Builder $query) use ($customer) {
            $this->applyGenericCustomerMatch($query, 'custom_trip_enquiries', $customer, [
                'name' => ['customer_name', 'name', 'full_name'],
                'email' => ['customer_email', 'email'],
                'phone' => ['customer_phone', 'phone', 'mobile'],
                'country' => ['country', 'customer_country'],
            ]);
        });
    }

    private function customerContactMessagesQuery(Customer $customer): Builder
    {
        $query = ContactMessage::query();

        return $query->where(function (Builder $query) use ($customer) {
            $this->applyGenericCustomerMatch($query, 'contact_messages', $customer, [
                'name' => ['name', 'customer_name', 'full_name'],
                'email' => ['email', 'customer_email'],
                'phone' => ['phone', 'customer_phone', 'mobile'],
                'country' => ['country', 'customer_country'],
            ]);
        });
    }

    private function applyTourBookingCustomerMatch(Builder $query, Customer $customer): void
    {
        $this->applyGenericCustomerMatch($query, 'tour_bookings', $customer, [
            'name' => [
                'customer_name',
                'name',
                'full_name',
                'guest_name',
                'contact_name',
            ],
            'email' => [
                'customer_email',
                'email',
                'guest_email',
                'contact_email',
            ],
            'phone' => [
                'customer_phone',
                'phone',
                'mobile',
                'phone_number',
                'contact_number',
                'contact_phone',
            ],
            'country' => [
                'customer_country',
                'country',
                'guest_country',
                'nationality',
            ],
        ]);
    }

    private function applyGenericCustomerMatch(Builder $query, string $table, Customer $customer, array $columns): void
    {
        $matched = false;

        if ($customer->email) {
            foreach (($columns['email'] ?? []) as $column) {
                if (Schema::hasColumn($table, $column)) {
                    $matched
                        ? $query->orWhere($column, $customer->email)
                        : $query->where($column, $customer->email);

                    $matched = true;
                }
            }
        }

        if ($customer->phone) {
            foreach (($columns['phone'] ?? []) as $column) {
                if (Schema::hasColumn($table, $column)) {
                    $matched
                        ? $query->orWhere($column, $customer->phone)
                        : $query->where($column, $customer->phone);

                    $matched = true;
                }
            }
        }

        if (! $matched && $customer->name) {
            foreach (($columns['name'] ?? []) as $column) {
                if (Schema::hasColumn($table, $column)) {
                    $matched
                        ? $query->orWhere($column, 'like', "%{$customer->name}%")
                        : $query->where($column, 'like', "%{$customer->name}%");

                    $matched = true;
                }
            }
        }

        if (! $matched) {
            $query->whereRaw('1 = 0');
        }
    }

    private function profilesFromTourBookings(): Collection
    {
        return TourBooking::query()
            ->latest()
            ->get()
            ->map(fn (TourBooking $booking) => [
                'name' => $this->bookingValue($booking, [
                    'customer_name',
                    'name',
                    'full_name',
                    'guest_name',
                    'contact_name',
                ]),
                'email' => $this->bookingValue($booking, [
                    'customer_email',
                    'email',
                    'guest_email',
                    'contact_email',
                ]),
                'phone' => $this->bookingValue($booking, [
                    'customer_phone',
                    'phone',
                    'mobile',
                    'phone_number',
                    'contact_number',
                    'contact_phone',
                ]),
                'country' => $this->bookingValue($booking, [
                    'customer_country',
                    'country',
                    'guest_country',
                    'nationality',
                ]),
                'source' => 'tour_booking',
            ]);
    }

    private function profilesFromCustomTripEnquiries(): Collection
    {
        return CustomTripEnquiry::query()
            ->latest()
            ->get()
            ->map(fn (CustomTripEnquiry $enquiry) => [
                'name' => $this->modelValue($enquiry, ['customer_name', 'name', 'full_name']),
                'email' => $this->modelValue($enquiry, ['customer_email', 'email']),
                'phone' => $this->modelValue($enquiry, ['customer_phone', 'phone', 'mobile']),
                'country' => $this->modelValue($enquiry, ['country', 'customer_country']),
                'source' => 'custom_trip_enquiry',
            ]);
    }

    private function profilesFromContactMessages(): Collection
    {
        return ContactMessage::query()
            ->latest()
            ->get()
            ->map(fn (ContactMessage $message) => [
                'name' => $this->modelValue($message, ['name', 'customer_name', 'full_name']),
                'email' => $this->modelValue($message, ['email', 'customer_email']),
                'phone' => $this->modelValue($message, ['phone', 'customer_phone', 'mobile']),
                'country' => $this->modelValue($message, ['country', 'customer_country']),
                'source' => 'contact_message',
            ]);
    }

    private function findMatchingCustomer(array $profile): ?Customer
    {
        return Customer::query()
            ->where(function (Builder $query) use ($profile) {
                if (! empty($profile['email'])) {
                    $query->where('email', $profile['email']);
                }

                if (! empty($profile['phone'])) {
                    if (! empty($profile['email'])) {
                        $query->orWhere('phone', $profile['phone']);
                    } else {
                        $query->where('phone', $profile['phone']);
                    }
                }
            })
            ->first();
    }

    private function countTouchpoints(?string $email, ?string $phone): int
    {
        $count = 0;

        if ($email || $phone) {
            $count += $this->countMatchingRows('tour_bookings', TourBooking::query(), [
                'email' => ['customer_email', 'email', 'guest_email', 'contact_email'],
                'phone' => ['customer_phone', 'phone', 'mobile', 'phone_number', 'contact_number', 'contact_phone'],
            ], $email, $phone);

            $count += $this->countMatchingRows('custom_trip_enquiries', CustomTripEnquiry::query(), [
                'email' => ['customer_email', 'email'],
                'phone' => ['customer_phone', 'phone', 'mobile'],
            ], $email, $phone);

            $count += $this->countMatchingRows('contact_messages', ContactMessage::query(), [
                'email' => ['email', 'customer_email'],
                'phone' => ['phone', 'customer_phone', 'mobile'],
            ], $email, $phone);
        }

        return $count;
    }

    private function countMatchingRows(string $table, Builder $query, array $columns, ?string $email, ?string $phone): int
    {
        $hasCondition = false;

        $query->where(function (Builder $query) use ($table, $columns, $email, $phone, &$hasCondition) {
            if ($email) {
                foreach (($columns['email'] ?? []) as $column) {
                    if (Schema::hasColumn($table, $column)) {
                        $hasCondition
                            ? $query->orWhere($column, $email)
                            : $query->where($column, $email);

                        $hasCondition = true;
                    }
                }
            }

            if ($phone) {
                foreach (($columns['phone'] ?? []) as $column) {
                    if (Schema::hasColumn($table, $column)) {
                        $hasCondition
                            ? $query->orWhere($column, $phone)
                            : $query->where($column, $phone);

                        $hasCondition = true;
                    }
                }
            }

            if (! $hasCondition) {
                $query->whereRaw('1 = 0');
            }
        });

        return $query->count();
    }

    private function latestActivityAt(?string $email, ?string $phone): mixed
    {
        $dates = collect();

        if ($email || $phone) {
            $dates = $dates
                ->merge($this->latestMatchingDate('tour_bookings', TourBooking::query(), [
                    'email' => ['customer_email', 'email', 'guest_email', 'contact_email'],
                    'phone' => ['customer_phone', 'phone', 'mobile', 'phone_number', 'contact_number', 'contact_phone'],
                ], $email, $phone))
                ->merge($this->latestMatchingDate('custom_trip_enquiries', CustomTripEnquiry::query(), [
                    'email' => ['customer_email', 'email'],
                    'phone' => ['customer_phone', 'phone', 'mobile'],
                ], $email, $phone))
                ->merge($this->latestMatchingDate('contact_messages', ContactMessage::query(), [
                    'email' => ['email', 'customer_email'],
                    'phone' => ['phone', 'customer_phone', 'mobile'],
                ], $email, $phone));
        }

        return $dates->filter()->sortDesc()->first();
    }

    private function latestMatchingDate(string $table, Builder $query, array $columns, ?string $email, ?string $phone): Collection
    {
        $hasCondition = false;

        $query->where(function (Builder $query) use ($table, $columns, $email, $phone, &$hasCondition) {
            if ($email) {
                foreach (($columns['email'] ?? []) as $column) {
                    if (Schema::hasColumn($table, $column)) {
                        $hasCondition
                            ? $query->orWhere($column, $email)
                            : $query->where($column, $email);

                        $hasCondition = true;
                    }
                }
            }

            if ($phone) {
                foreach (($columns['phone'] ?? []) as $column) {
                    if (Schema::hasColumn($table, $column)) {
                        $hasCondition
                            ? $query->orWhere($column, $phone)
                            : $query->where($column, $phone);

                        $hasCondition = true;
                    }
                }
            }

            if (! $hasCondition) {
                $query->whereRaw('1 = 0');
            }
        });

        return collect([$query->latest()->value('created_at')]);
    }

    private function formatTourBooking(TourBooking $booking): array
    {
        return [
            'id' => $booking->id,
            'uuid' => $booking->uuid,
            'tour_package_title' => $booking->tourPackage?->title,
            'customer_name' => $this->bookingValue($booking, ['customer_name', 'name', 'full_name', 'guest_name', 'contact_name']),
            'customer_email' => $this->bookingValue($booking, ['customer_email', 'email', 'guest_email', 'contact_email']),
            'customer_phone' => $this->bookingValue($booking, ['customer_phone', 'phone', 'mobile', 'phone_number', 'contact_number', 'contact_phone']),
            'travel_date' => $this->bookingValue($booking, ['travel_date', 'arrival_date', 'start_date', 'preferred_date']),
            'adults' => $this->bookingValue($booking, ['adults', 'adult_count'], 0),
            'children' => $this->bookingValue($booking, ['children', 'child_count'], 0),
            'status' => $this->bookingValue($booking, ['status'], 'unknown'),
            'created_at' => optional($booking->created_at)->format('Y-m-d'),
        ];
    }

    private function formatBookingPlan(BookingPlan $plan): array
    {
        return [
            'id' => $plan->id,
            'uuid' => $plan->uuid,
            'status' => $plan->status,
            'tour_package_title' => $plan->tourBooking?->tourPackage?->title,
            'pickup_date' => optional($plan->pickup_date)->format('Y-m-d'),
            'pickup_time' => $plan->pickup_time,
            'final_price' => round((float) $plan->final_price, 2),
            'deposit_amount' => round((float) $plan->deposit_amount, 2),
            'balance_amount' => round((float) $plan->balance_amount, 2),
            'currency' => $plan->currency,
            'created_at' => optional($plan->created_at)->format('Y-m-d'),
        ];
    }

    private function formatBookingPayment(BookingPayment $payment): array
    {
        return [
            'id' => $payment->id,
            'uuid' => $payment->uuid,
            'payment_type' => $payment->payment_type,
            'status' => $payment->status,
            'amount' => round((float) $payment->amount, 2),
            'currency' => $payment->currency,
            'payment_date' => optional($payment->payment_date)->format('Y-m-d'),
            'payment_method' => $payment->payment_method,
            'transaction_reference' => $payment->transaction_reference,
            'tour_package_title' => $payment->tourBooking?->tourPackage?->title,
        ];
    }

    private function formatBookingDocument(BookingDocument $document): array
    {
        return [
            'id' => $document->id,
            'uuid' => $document->uuid,
            'document_type' => $document->document_type,
            'status' => $document->status,
            'title' => $document->title,
            'document_number' => $document->document_number,
            'issue_date' => optional($document->issue_date)->format('Y-m-d'),
            'tour_package_title' => $document->tourBooking?->tourPackage?->title,
        ];
    }

    private function formatBookingCommunication(BookingCommunication $communication): array
    {
        return [
            'id' => $communication->id,
            'uuid' => $communication->uuid,
            'communication_type' => $communication->communication_type,
            'direction' => $communication->direction,
            'status' => $communication->status,
            'subject' => $communication->subject,
            'communication_date' => optional($communication->communication_date)->format('Y-m-d'),
            'next_follow_up_date' => optional($communication->next_follow_up_date)->format('Y-m-d'),
            'handled_by' => $communication->handledBy?->name,
            'tour_package_title' => $communication->tourBooking?->tourPackage?->title,
        ];
    }

    private function formatCustomTripEnquiry(CustomTripEnquiry $enquiry): array
    {
        return [
            'id' => $enquiry->id,
            'uuid' => $enquiry->uuid,
            'customer_name' => $this->modelValue($enquiry, ['customer_name', 'name']),
            'customer_email' => $this->modelValue($enquiry, ['customer_email', 'email']),
            'customer_phone' => $this->modelValue($enquiry, ['customer_phone', 'phone']),
            'country' => $this->modelValue($enquiry, ['country', 'customer_country']),
            'travel_start_date' => optional($this->modelValue($enquiry, ['travel_start_date']))?->format('Y-m-d'),
            'travel_end_date' => optional($this->modelValue($enquiry, ['travel_end_date']))?->format('Y-m-d'),
            'adults' => $this->modelValue($enquiry, ['adults'], 0),
            'children' => $this->modelValue($enquiry, ['children'], 0),
            'budget_range' => $this->modelValue($enquiry, ['budget_range']),
            'status' => $this->modelValue($enquiry, ['status'], 'unknown'),
            'created_at' => optional($enquiry->created_at)->format('Y-m-d'),
        ];
    }

    private function formatContactMessage(ContactMessage $message): array
    {
        return [
            'id' => $message->id,
            'uuid' => $message->uuid,
            'name' => $this->modelValue($message, ['name', 'customer_name']),
            'email' => $this->modelValue($message, ['email', 'customer_email']),
            'phone' => $this->modelValue($message, ['phone', 'customer_phone']),
            'country' => $this->modelValue($message, ['country', 'customer_country']),
            'subject' => $this->modelValue($message, ['subject']),
            'status' => $this->modelValue($message, ['status'], 'unknown'),
            'created_at' => optional($message->created_at)->format('Y-m-d'),
        ];
    }

    private function bookingValue(TourBooking $booking, array $columns, mixed $default = null): mixed
    {
        foreach ($columns as $column) {
            if (array_key_exists($column, $booking->getAttributes())) {
                return $booking->{$column};
            }
        }

        return $default;
    }

    private function modelValue($model, array $columns, mixed $default = null): mixed
    {
        foreach ($columns as $column) {
            if (array_key_exists($column, $model->getAttributes())) {
                return $model->{$column};
            }
        }

        return $default;
    }
}
