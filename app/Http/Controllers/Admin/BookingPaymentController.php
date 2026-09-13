<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreBookingPaymentRequest;
use App\Http\Requests\Admin\UpdateBookingPaymentRequest;
use App\Models\BookingPayment;
use App\Models\BookingPlan;
use App\Models\TourBooking;
use App\Models\User;
use App\Services\Notifications\AdminNotificationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class BookingPaymentController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view booking payments'), 403);

        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:255'],
            'payment_type' => ['nullable', 'string', 'max:50'],
            'status' => ['nullable', 'string', 'max:50'],
            'payment_method' => ['nullable', 'string', 'max:50'],
        ]);

        $payments = BookingPayment::query()
            ->with([
                'tourBooking',
                'tourBooking.tourPackage:id,uuid,title,slug,duration_days,duration_nights,starting_price,currency',
                'tourBooking.bookingPlan:id,uuid,tour_booking_id,status,final_price,deposit_amount,balance_amount,currency',
                'bookingPlan:id,uuid,tour_booking_id,status,final_price,deposit_amount,balance_amount,currency',
                'verifiedBy:id,name,email',
            ])
            ->when($filters['search'] ?? null, function ($query, string $search) {
                $query->where(function ($query) use ($search) {
                    $query
                        ->where('transaction_reference', 'like', "%{$search}%")
                        ->orWhereHas('tourBooking', function ($bookingQuery) use ($search) {
                            $this->applyTourBookingSearch($bookingQuery, $search);
                        })
                        ->orWhereHas('tourBooking.tourPackage', function ($packageQuery) use ($search) {
                            $packageQuery->where('title', 'like', "%{$search}%");
                        });
                });
            })
            ->when($filters['payment_type'] ?? null, function ($query, string $paymentType) {
                $query->where('payment_type', $paymentType);
            })
            ->when($filters['status'] ?? null, function ($query, string $status) {
                $query->where('status', $status);
            })
            ->when($filters['payment_method'] ?? null, function ($query, string $paymentMethod) {
                $query->where('payment_method', $paymentMethod);
            })
            ->latest()
            ->paginate(15)
            ->withQueryString()
            ->through(fn (BookingPayment $payment) => $this->formatBookingPayment($payment));

        return Inertia::render('Admin/BookingPayments/Index', [
            'payments' => $payments,
            'filters' => $filters,
            'paymentTypes' => BookingPayment::paymentTypes(),
            'statuses' => BookingPayment::statuses(),
            'paymentMethods' => BookingPayment::paymentMethods(),
        ]);
    }

    public function create(Request $request): Response
    {
        abort_unless($request->user()->can('create booking payments'), 403);

        return Inertia::render('Admin/BookingPayments/Create', [
            'bookings' => $this->bookings(),
            'users' => $this->users(),
            'paymentTypes' => BookingPayment::paymentTypes(),
            'statuses' => BookingPayment::statuses(),
            'paymentMethods' => BookingPayment::paymentMethods(),
            'currencies' => $this->currencies(),
        ]);
    }

    public function store(StoreBookingPaymentRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        $this->ensureBookingPlanBelongsToBooking($validated);

        if ($request->hasFile('payment_proof')) {
            $validated['payment_proof_path'] = $request
                ->file('payment_proof')
                ->store('booking-payments/proofs', 'public');
        }

        unset($validated['payment_proof']);

        $validated = $this->applyVerificationDefaults($request, $validated);
        $validated['created_by'] = $request->user()->id;
        $validated['updated_by'] = $request->user()->id;

        $bookingPayment = BookingPayment::query()->create($validated);

        $bookingPayment->load([
            'tourBooking',
            'tourBooking.tourPackage:id,uuid,title,slug',
        ]);

        $this->notifyPaymentCreated($bookingPayment);

        return redirect()
            ->route('admin.booking-payments.index')
            ->with('success', 'Booking payment created successfully.');
    }

    public function edit(Request $request, BookingPayment $bookingPayment): Response
    {
        abort_unless($request->user()->can('edit booking payments'), 403);

        $bookingPayment->load([
            'tourBooking',
            'tourBooking.tourPackage:id,uuid,title,slug,duration_days,duration_nights,starting_price,currency',
            'tourBooking.bookingPlan:id,uuid,tour_booking_id,status,final_price,deposit_amount,balance_amount,currency',
            'bookingPlan:id,uuid,tour_booking_id,status,final_price,deposit_amount,balance_amount,currency',
            'verifiedBy:id,name,email',
        ]);

        return Inertia::render('Admin/BookingPayments/Edit', [
            'bookingPayment' => $this->formatBookingPayment($bookingPayment),
            'bookings' => $this->bookings(),
            'users' => $this->users(),
            'paymentTypes' => BookingPayment::paymentTypes(),
            'statuses' => BookingPayment::statuses(),
            'paymentMethods' => BookingPayment::paymentMethods(),
            'currencies' => $this->currencies(),
        ]);
    }

    public function update(UpdateBookingPaymentRequest $request, BookingPayment $bookingPayment): RedirectResponse
    {
        $validated = $request->validated();

        $this->ensureBookingPlanBelongsToBooking($validated);

        $oldStatus = $bookingPayment->status;
        $oldAmount = $bookingPayment->amount;

        if ($request->boolean('remove_payment_proof') && $bookingPayment->payment_proof_path) {
            Storage::disk('public')->delete($bookingPayment->payment_proof_path);
            $validated['payment_proof_path'] = null;
        }

        if ($request->hasFile('payment_proof')) {
            if ($bookingPayment->payment_proof_path) {
                Storage::disk('public')->delete($bookingPayment->payment_proof_path);
            }

            $validated['payment_proof_path'] = $request
                ->file('payment_proof')
                ->store('booking-payments/proofs', 'public');
        }

        unset($validated['payment_proof'], $validated['remove_payment_proof']);

        $validated = $this->applyVerificationDefaults($request, $validated, $bookingPayment);
        $validated['updated_by'] = $request->user()->id;

        $bookingPayment->update($validated);

        $bookingPayment->refresh()->load([
            'tourBooking',
            'tourBooking.tourPackage:id,uuid,title,slug',
        ]);

        $this->notifyPaymentUpdated($bookingPayment, $oldStatus, $oldAmount);

        return redirect()
            ->route('admin.booking-payments.index')
            ->with('success', 'Booking payment updated successfully.');
    }

    public function destroy(Request $request, BookingPayment $bookingPayment): RedirectResponse
    {
        abort_unless($request->user()->can('delete booking payments'), 403);

        $bookingPayment->delete();

        return redirect()
            ->route('admin.booking-payments.index')
            ->with('success', 'Booking payment deleted successfully.');
    }

    private function bookings()
    {
        return TourBooking::query()
            ->with([
                'tourPackage:id,uuid,title,slug,duration_days,duration_nights,starting_price,currency',
                'bookingPlan:id,uuid,tour_booking_id,status,final_price,deposit_amount,balance_amount,currency',
            ])
            ->latest()
            ->get()
            ->map(fn (TourBooking $booking) => $this->formatTourBooking($booking))
            ->values();
    }

    private function users()
    {
        return User::query()
            ->orderBy('name')
            ->get(['id', 'name', 'email']);
    }

    private function currencies(): array
    {
        return [
            'USD' => 'USD',
            'LKR' => 'LKR',
            'EUR' => 'EUR',
            'GBP' => 'GBP',
            'AUD' => 'AUD',
        ];
    }

    private function ensureBookingPlanBelongsToBooking(array $validated): void
    {
        if (empty($validated['booking_plan_id'])) {
            return;
        }

        $planExists = BookingPlan::query()
            ->where('id', $validated['booking_plan_id'])
            ->where('tour_booking_id', $validated['tour_booking_id'])
            ->exists();

        abort_unless($planExists, 422, 'Selected booking plan does not belong to the selected booking.');
    }

    private function applyVerificationDefaults(
        Request $request,
        array $validated,
        ?BookingPayment $existingPayment = null
    ): array {
        $status = $validated['status'] ?? null;

        if ($status === 'verified') {
            $validated['verified_by'] = $validated['verified_by']
                ?? $existingPayment?->verified_by
                ?? $request->user()->id;

            $validated['verified_at'] = $validated['verified_at']
                ?? $existingPayment?->verified_at
                ?? now();
        }

        if ($status !== 'verified') {
            $validated['verified_by'] = null;
            $validated['verified_at'] = null;
        }

        return $validated;
    }

    private function notifyPaymentCreated(BookingPayment $bookingPayment): void
    {
        app(AdminNotificationService::class)->notifyPermission(
            permission: 'view booking payments',
            category: AdminNotificationService::CATEGORY_PAYMENT,
            priority: AdminNotificationService::PRIORITY_HIGH,
            title: 'Booking payment recorded',
            message: $this->paymentNotificationMessage($bookingPayment, 'created'),
            actionUrl: route('admin.booking-payments.edit', $bookingPayment->uuid),
            actionLabel: 'View Payment',
            relatedType: BookingPayment::class,
            relatedId: $bookingPayment->id,
            relatedUuid: $bookingPayment->uuid,
        );
    }

    private function notifyPaymentUpdated(
        BookingPayment $bookingPayment,
        mixed $oldStatus = null,
        mixed $oldAmount = null
    ): void {
        $statusChanged = (string) $oldStatus !== (string) $bookingPayment->status;
        $amountChanged = (float) $oldAmount !== (float) $bookingPayment->amount;

        $priority = $bookingPayment->status === 'verified'
            ? AdminNotificationService::PRIORITY_NORMAL
            : AdminNotificationService::PRIORITY_HIGH;

        $title = 'Booking payment updated';

        if ($statusChanged) {
            $title = 'Booking payment status updated';
        }

        if ($bookingPayment->status === 'verified') {
            $title = 'Booking payment verified';
        }

        app(AdminNotificationService::class)->notifyPermission(
            permission: 'view booking payments',
            category: AdminNotificationService::CATEGORY_PAYMENT,
            priority: $priority,
            title: $title,
            message: $this->paymentNotificationMessage(
                bookingPayment: $bookingPayment,
                action: 'updated',
                statusChanged: $statusChanged,
                amountChanged: $amountChanged,
                oldStatus: $oldStatus,
                oldAmount: $oldAmount,
            ),
            actionUrl: route('admin.booking-payments.edit', $bookingPayment->uuid),
            actionLabel: 'View Payment',
            relatedType: BookingPayment::class,
            relatedId: $bookingPayment->id,
            relatedUuid: $bookingPayment->uuid,
        );
    }

    private function paymentNotificationMessage(
        BookingPayment $bookingPayment,
        string $action,
        bool $statusChanged = false,
        bool $amountChanged = false,
        mixed $oldStatus = null,
        mixed $oldAmount = null,
    ): string {
        $customerName = $bookingPayment->tourBooking
            ? $this->bookingValue($bookingPayment->tourBooking, [
                'customer_name',
                'name',
                'full_name',
                'guest_name',
                'contact_name',
            ], 'Unknown Customer')
            : 'Unknown Customer';

        $packageTitle = $bookingPayment->tourBooking?->tourPackage?->title;
        $amount = number_format((float) $bookingPayment->amount, 2);
        $currency = $bookingPayment->currency ?: 'USD';
        $status = str_replace('_', ' ', (string) $bookingPayment->status);

        if ($action === 'created') {
            return "{$customerName} has a new payment record of {$currency} {$amount}"
                . ($packageTitle ? " for {$packageTitle}" : '')
                . ".";
        }

        if ($statusChanged) {
            return "{$customerName}'s payment status changed from "
                . str_replace('_', ' ', (string) $oldStatus)
                . " to {$status}.";
        }

        if ($amountChanged) {
            return "{$customerName}'s payment amount changed from "
                . $currency . ' ' . number_format((float) $oldAmount, 2)
                . " to {$currency} {$amount}.";
        }

        return "{$customerName}'s payment record was updated. Current status: {$status}.";
    }

    private function formatBookingPayment(BookingPayment $payment): array
    {
        return [
            'id' => $payment->id,
            'uuid' => $payment->uuid,

            'tour_booking_id' => $payment->tour_booking_id,
            'booking_plan_id' => $payment->booking_plan_id,

            'tour_booking' => $payment->tourBooking
                ? $this->formatTourBooking($payment->tourBooking)
                : null,

            'booking_plan' => $payment->bookingPlan
                ? $this->formatBookingPlan($payment->bookingPlan)
                : null,

            'payment_type' => $payment->payment_type,
            'payment_type_label' => BookingPayment::paymentTypes()[$payment->payment_type] ?? $payment->payment_type,

            'status' => $payment->status,
            'status_label' => BookingPayment::statuses()[$payment->status] ?? $payment->status,

            'amount' => round((float) $payment->amount, 2),
            'currency' => $payment->currency,

            'payment_date' => optional($payment->payment_date)->format('Y-m-d'),
            'payment_method' => $payment->payment_method,
            'payment_method_label' => BookingPayment::paymentMethods()[$payment->payment_method] ?? $payment->payment_method,

            'transaction_reference' => $payment->transaction_reference,

            'payment_proof_path' => $payment->payment_proof_path,
            'payment_proof_url' => $payment->payment_proof_path
                ? Storage::disk('public')->url($payment->payment_proof_path)
                : null,

            'admin_note' => $payment->admin_note,

            'verified_by' => $payment->verified_by,
            'verified_by_name' => $payment->verifiedBy?->name,
            'verified_at' => optional($payment->verified_at)->format('Y-m-d H:i'),

            'created_at' => optional($payment->created_at)->format('Y-m-d'),
            'edit_url' => route('admin.booking-payments.edit', $payment->uuid),
        ];
    }

    private function formatTourBooking(TourBooking $booking): array
    {
        return [
            'id' => $booking->id,
            'uuid' => $booking->uuid,

            'tour_package_id' => $booking->tour_package_id ?? null,
            'tour_package' => $booking->tourPackage,
            'tour_package_title' => $booking->tourPackage?->title,

            'customer_name' => $this->bookingValue($booking, [
                'customer_name',
                'name',
                'full_name',
                'guest_name',
                'contact_name',
            ], 'Unknown Customer'),

            'customer_email' => $this->bookingValue($booking, [
                'customer_email',
                'email',
                'guest_email',
                'contact_email',
            ]),

            'customer_phone' => $this->bookingValue($booking, [
                'customer_phone',
                'phone',
                'mobile',
                'phone_number',
                'contact_number',
                'contact_phone',
            ]),

            'customer_country' => $this->bookingValue($booking, [
                'customer_country',
                'country',
                'guest_country',
                'nationality',
            ]),

            'travel_date' => $this->bookingValue($booking, [
                'travel_date',
                'travel_start_date',
                'arrival_date',
                'start_date',
                'preferred_date',
            ]),

            'adults' => $this->bookingValue($booking, ['adults', 'adult_count'], 0),
            'children' => $this->bookingValue($booking, ['children', 'child_count'], 0),

            'message' => $this->bookingValue($booking, [
                'message',
                'special_requirements',
                'special_request',
                'notes',
            ]),

            'status' => $this->bookingValue($booking, [
                'status',
                'booking_status',
            ], 'unknown'),

            'created_at' => optional($booking->created_at)->format('Y-m-d'),
        ];
    }

    private function formatBookingPlan(BookingPlan $plan): array
    {
        return [
            'id' => $plan->id,
            'uuid' => $plan->uuid,
            'tour_booking_id' => $plan->tour_booking_id,
            'status' => $plan->status,
            'final_price' => round((float) $plan->final_price, 2),
            'deposit_amount' => round((float) $plan->deposit_amount, 2),
            'balance_amount' => round((float) $plan->balance_amount, 2),
            'currency' => $plan->currency,
        ];
    }

    private function applyTourBookingSearch($bookingQuery, string $search): void
    {
        $columns = [
            'customer_name',
            'name',
            'full_name',
            'guest_name',
            'contact_name',
            'customer_email',
            'email',
            'guest_email',
            'contact_email',
            'customer_phone',
            'phone',
            'mobile',
            'phone_number',
            'contact_number',
            'contact_phone',
            'customer_country',
            'country',
            'guest_country',
            'nationality',
        ];

        $availableColumns = array_values(array_filter($columns, function ($column) {
            return Schema::hasColumn('tour_bookings', $column);
        }));

        if (empty($availableColumns)) {
            return;
        }

        $bookingQuery->where(function ($query) use ($availableColumns, $search) {
            foreach ($availableColumns as $index => $column) {
                if ($index === 0) {
                    $query->where($column, 'like', "%{$search}%");
                } else {
                    $query->orWhere($column, 'like', "%{$search}%");
                }
            }
        });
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
}
