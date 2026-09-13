<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreBookingCommunicationRequest;
use App\Http\Requests\Admin\UpdateBookingCommunicationRequest;
use App\Models\BookingCommunication;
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
use App\Models\EmailTemplate;
use App\Models\BookingDocument;
use App\Services\BookingEmails\BookingTemplateVariableService;

class BookingCommunicationController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view booking communications'), 403);

        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:255'],
            'communication_type' => ['nullable', 'string', 'max:100'],
            'direction' => ['nullable', 'string', 'max:100'],
            'status' => ['nullable', 'string', 'max:100'],
        ]);

        $communications = BookingCommunication::query()
            ->with([
                'tourBooking',
                'tourBooking.tourPackage:id,uuid,title,slug',
                'bookingPlan:id,uuid,tour_booking_id,status,final_price,deposit_amount,balance_amount,currency',
                'bookingPayment:id,uuid,tour_booking_id,booking_plan_id,payment_type,status,amount,currency,payment_date,payment_method,transaction_reference',
                'handledBy:id,name,email',
            ])
            ->when($filters['search'] ?? null, function ($query, string $search) {
                $query->where(function ($query) use ($search) {
                    $query
                        ->where('subject', 'like', "%{$search}%")
                        ->orWhere('message', 'like', "%{$search}%")
                        ->orWhereHas('tourBooking', function ($bookingQuery) use ($search) {
                            $this->applyTourBookingSearch($bookingQuery, $search);
                        })
                        ->orWhereHas('tourBooking.tourPackage', function ($packageQuery) use ($search) {
                            $packageQuery->where('title', 'like', "%{$search}%");
                        });
                });
            })
            ->when($filters['communication_type'] ?? null, function ($query, string $type) {
                $query->where('communication_type', $type);
            })
            ->when($filters['direction'] ?? null, function ($query, string $direction) {
                $query->where('direction', $direction);
            })
            ->when($filters['status'] ?? null, function ($query, string $status) {
                $query->where('status', $status);
            })
            ->latest()
            ->paginate(15)
            ->withQueryString()
            ->through(fn (BookingCommunication $communication) => $this->formatBookingCommunication($communication));

        return Inertia::render('Admin/BookingCommunications/Index', [
            'communications' => $communications,
            'filters' => $filters,
            'communicationTypes' => $this->communicationTypes(),
            'directions' => $this->directions(),
            'statuses' => $this->statuses(),
        ]);
    }

    public function create(Request $request): Response
    {
        abort_unless($request->user()->can('create booking communications'), 403);

        return Inertia::render('Admin/BookingCommunications/Create', [
            'bookings' => $this->bookings(),
            'users' => $this->users(),
            'communicationTypes' => $this->communicationTypes(),
            'directions' => $this->directions(),
            'statuses' => $this->statuses(),
            'emailTemplates' => $this->emailTemplates(),
'           supportedEmailVariables' => app(BookingTemplateVariableService::class)->supportedVariables(),
        ]);
    }

    public function store(StoreBookingCommunicationRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        $this->ensureRelatedRecordsBelongToBooking($validated);

        if ($request->hasFile('attachment')) {
            $validated['attachment_path'] = $request
                ->file('attachment')
                ->store('booking-communications/attachments', 'public');
        }

        unset($validated['attachment']);

        $validated = $this->applyDefaults($request, $validated);

        if (Schema::hasColumn('booking_communications', 'created_by')) {
            $validated['created_by'] = $request->user()->id;
        }

        if (Schema::hasColumn('booking_communications', 'updated_by')) {
            $validated['updated_by'] = $request->user()->id;
        }

        $bookingCommunication = BookingCommunication::query()->create($validated);

        $bookingCommunication->load([
            'tourBooking',
            'tourBooking.tourPackage:id,uuid,title,slug',
        ]);

        $this->notifyFollowUpScheduled($bookingCommunication);

        return redirect()
            ->route('admin.booking-communications.index')
            ->with('success', 'Booking communication created successfully.');
    }

    public function edit(Request $request, BookingCommunication $bookingCommunication): Response
    {
        abort_unless($request->user()->can('edit booking communications'), 403);

        $bookingCommunication->load([
            'tourBooking',
            'tourBooking.tourPackage:id,uuid,title,slug',
            'bookingPlan:id,uuid,tour_booking_id,status,final_price,deposit_amount,balance_amount,currency',
            'bookingPayment:id,uuid,tour_booking_id,booking_plan_id,payment_type,status,amount,currency,payment_date,payment_method,transaction_reference',
            'handledBy:id,name,email',
        ]);

        return Inertia::render('Admin/BookingCommunications/Edit', [
            'bookingCommunication' => $this->formatBookingCommunication($bookingCommunication),
            'bookings' => $this->bookings(),
            'users' => $this->users(),
            'communicationTypes' => $this->communicationTypes(),
            'directions' => $this->directions(),
            'statuses' => $this->statuses(),
            'emailTemplates' => $this->emailTemplates(),
            'supportedEmailVariables' => app(BookingTemplateVariableService::class)->supportedVariables(),
        ]);
    }

    public function update(UpdateBookingCommunicationRequest $request, BookingCommunication $bookingCommunication): RedirectResponse
    {
        $validated = $request->validated();

        $oldFollowUpDate = $bookingCommunication->next_follow_up_date ?? null;

        $this->ensureRelatedRecordsBelongToBooking($validated);

        if ($request->boolean('remove_attachment') && $bookingCommunication->attachment_path) {
            Storage::disk('public')->delete($bookingCommunication->attachment_path);
            $validated['attachment_path'] = null;
        }

        if ($request->hasFile('attachment')) {
            if ($bookingCommunication->attachment_path) {
                Storage::disk('public')->delete($bookingCommunication->attachment_path);
            }

            $validated['attachment_path'] = $request
                ->file('attachment')
                ->store('booking-communications/attachments', 'public');
        }

        unset($validated['attachment'], $validated['remove_attachment']);

        $validated = $this->applyDefaults($request, $validated);

        if (Schema::hasColumn('booking_communications', 'updated_by')) {
            $validated['updated_by'] = $request->user()->id;
        }

        $bookingCommunication->update($validated);

        $bookingCommunication->refresh()->load([
            'tourBooking',
            'tourBooking.tourPackage:id,uuid,title,slug',
        ]);

        if (
            ! empty($bookingCommunication->next_follow_up_date)
            && (string) $oldFollowUpDate !== (string) $bookingCommunication->next_follow_up_date
        ) {
            $this->notifyFollowUpScheduled($bookingCommunication);
        }

        return redirect()
            ->route('admin.booking-communications.index')
            ->with('success', 'Booking communication updated successfully.');
    }

    public function destroy(Request $request, BookingCommunication $bookingCommunication): RedirectResponse
    {
        abort_unless($request->user()->can('delete booking communications'), 403);

        $bookingCommunication->delete();

        return redirect()
            ->route('admin.booking-communications.index')
            ->with('success', 'Booking communication deleted successfully.');
    }

    private function bookings()
    {
        return TourBooking::query()
            ->with([
                'tourPackage:id,uuid,title,slug',
                'bookingPlan:id,uuid,tour_booking_id,status,final_price,deposit_amount,balance_amount,currency',
                'bookingPayments:id,uuid,tour_booking_id,booking_plan_id,payment_type,status,amount,currency,payment_date,payment_method,transaction_reference',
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

    private function ensureRelatedRecordsBelongToBooking(array $validated): void
    {
        if (! empty($validated['booking_plan_id'])) {
            $planExists = BookingPlan::query()
                ->where('id', $validated['booking_plan_id'])
                ->where('tour_booking_id', $validated['tour_booking_id'])
                ->exists();

            abort_unless($planExists, 422, 'Selected booking plan does not belong to the selected booking.');
        }

        if (! empty($validated['booking_payment_id'])) {
            $paymentExists = BookingPayment::query()
                ->where('id', $validated['booking_payment_id'])
                ->where('tour_booking_id', $validated['tour_booking_id'])
                ->exists();

            abort_unless($paymentExists, 422, 'Selected booking payment does not belong to the selected booking.');
        }
    }

    private function applyDefaults(Request $request, array $validated): array
    {
        if (
            Schema::hasColumn('booking_communications', 'handled_by')
            && empty($validated['handled_by'])
        ) {
            $validated['handled_by'] = $request->user()->id;
        }

        if (
            Schema::hasColumn('booking_communications', 'communication_date')
            && empty($validated['communication_date'])
        ) {
            $validated['communication_date'] = now()->toDateString();
        }

        if (
            Schema::hasColumn('booking_communications', 'status')
            && isset($validated['status'])
            && in_array($validated['status'], ['completed', 'sent'], true)
            && Schema::hasColumn('booking_communications', 'completed_at')
            && empty($validated['completed_at'])
        ) {
            $validated['completed_at'] = now();
        }

        return $validated;
    }

    private function notifyFollowUpScheduled(BookingCommunication $bookingCommunication): void
    {
        if (
            ! Schema::hasColumn('booking_communications', 'next_follow_up_date')
            || empty($bookingCommunication->next_follow_up_date)
        ) {
            return;
        }

        $bookingCommunication->loadMissing([
            'tourBooking',
            'tourBooking.tourPackage:id,uuid,title,slug',
        ]);

        app(AdminNotificationService::class)->notifyPermission(
            permission: 'view booking communications',
            category: AdminNotificationService::CATEGORY_COMMUNICATION,
            priority: AdminNotificationService::PRIORITY_HIGH,
            title: 'Follow-up scheduled',
            message: $this->followUpNotificationMessage($bookingCommunication),
            actionUrl: route('admin.booking-communications.edit', $bookingCommunication->uuid),
            actionLabel: 'View Communication',
            relatedType: BookingCommunication::class,
            relatedId: $bookingCommunication->id,
            relatedUuid: $bookingCommunication->uuid,
        );
    }

    private function followUpNotificationMessage(BookingCommunication $bookingCommunication): string
    {
        $customerName = $bookingCommunication->tourBooking
            ? $this->bookingValue($bookingCommunication->tourBooking, [
                'customer_name',
                'name',
                'full_name',
                'guest_name',
                'contact_name',
            ], 'Unknown Customer')
            : 'Unknown Customer';

        $packageTitle = $bookingCommunication->tourBooking?->tourPackage?->title;
        $followUpDate = $this->formatDate($bookingCommunication->next_follow_up_date);
        $subject = $bookingCommunication->subject ?: 'Booking communication';

        return "{$subject} follow-up is scheduled for {$followUpDate}"
            . ($customerName ? " with {$customerName}" : '')
            . ($packageTitle ? " - {$packageTitle}" : '')
            . '.';
    }

    private function formatBookingCommunication(BookingCommunication $communication): array
    {
        return [
            'id' => $communication->id,
            'uuid' => $communication->uuid,

            'tour_booking_id' => $communication->tour_booking_id,
            'booking_plan_id' => $communication->booking_plan_id,
            'booking_payment_id' => $communication->booking_payment_id,

            'tour_booking' => $communication->tourBooking
                ? $this->formatTourBooking($communication->tourBooking)
                : null,

            'booking_plan' => $communication->bookingPlan
                ? $this->formatBookingPlan($communication->bookingPlan)
                : null,

            'booking_payment' => $communication->bookingPayment
                ? $this->formatBookingPayment($communication->bookingPayment)
                : null,

            'communication_type' => $communication->communication_type,
            'direction' => $communication->direction,
            'status' => $communication->status,

            'subject' => $communication->subject,
            'message' => $communication->message,
            'internal_admin_note' => $communication->internal_admin_note,

            'communication_date' => $this->formatDate($communication->communication_date ?? null),
            'next_follow_up_date' => $this->formatDate($communication->next_follow_up_date ?? null),
            'completed_at' => $this->formatDateTime($communication->completed_at ?? null),

            'attachment_path' => $communication->attachment_path,
            'attachment_url' => $communication->attachment_path
                ? Storage::disk('public')->url($communication->attachment_path)
                : null,

            'handled_by' => $communication->handled_by ?? null,
            'handled_by_name' => $communication->handledBy?->name,

            'tour_package_title' => $communication->tourBooking?->tourPackage?->title,

            'customer_name' => $communication->tourBooking
                ? $this->bookingValue($communication->tourBooking, [
                    'customer_name',
                    'name',
                    'full_name',
                    'guest_name',
                    'contact_name',
                ], 'Unknown Customer')
                : 'Unknown Customer',

            'created_at' => $this->formatDateTime($communication->created_at),
            'updated_at' => $this->formatDateTime($communication->updated_at),

            'edit_url' => route('admin.booking-communications.edit', $communication->uuid),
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

            'booking_plan' => $booking->bookingPlan
                ? $this->formatBookingPlan($booking->bookingPlan)
                : null,

            'booking_payments' => $booking->bookingPayments
                ? $booking->bookingPayments
                    ->map(fn (BookingPayment $payment) => $this->formatBookingPayment($payment))
                    ->values()
                : [],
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

    private function formatBookingPayment(BookingPayment $payment): array
    {
        return [
            'id' => $payment->id,
            'uuid' => $payment->uuid,
            'tour_booking_id' => $payment->tour_booking_id,
            'booking_plan_id' => $payment->booking_plan_id,
            'payment_type' => $payment->payment_type,
            'status' => $payment->status,
            'amount' => round((float) $payment->amount, 2),
            'currency' => $payment->currency,
            'payment_date' => $this->formatDate($payment->payment_date),
            'payment_method' => $payment->payment_method,
            'transaction_reference' => $payment->transaction_reference,
        ];
    }

    private function communicationTypes(): array
    {
        if (method_exists(BookingCommunication::class, 'communicationTypes')) {
            return BookingCommunication::communicationTypes();
        }

        return [
            'email' => 'Email',
            'phone_call' => 'Phone Call',
            'whatsapp' => 'WhatsApp',
            'meeting' => 'Meeting',
            'note' => 'Note',
        ];
    }

    private function directions(): array
    {
        if (method_exists(BookingCommunication::class, 'directions')) {
            return BookingCommunication::directions();
        }

        return [
            'incoming' => 'Incoming',
            'outgoing' => 'Outgoing',
            'internal' => 'Internal',
        ];
    }

    private function statuses(): array
    {
        if (method_exists(BookingCommunication::class, 'statuses')) {
            return BookingCommunication::statuses();
        }

        return [
            'open' => 'Open',
            'pending' => 'Pending',
            'completed' => 'Completed',
            'archived' => 'Archived',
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

    private function formatDate(mixed $value): ?string
    {
        if (empty($value)) {
            return null;
        }

        try {
            return \Carbon\Carbon::parse($value)->format('Y-m-d');
        } catch (\Throwable) {
            return null;
        }
    }

    private function formatDateTime(mixed $value): ?string
    {
        if (empty($value)) {
            return null;
        }

        try {
            return \Carbon\Carbon::parse($value)->format('Y-m-d H:i');
        } catch (\Throwable) {
            return null;
        }
    }

    private function emailTemplates()
    {
        return EmailTemplate::query()
            ->when(\Illuminate\Support\Facades\Schema::hasColumn('email_templates', 'status'), function ($query) {
                $query->whereIn('status', ['active', 'published']);
            })
            ->orderBy('title')
            ->get()
            ->map(fn (EmailTemplate $template) => [
                'id' => $template->id,
                'uuid' => $template->uuid ?? null,
                'title' => $template->title,
                'subject' => $template->subject ?? $template->title,
                'body' => $template->body ?? $template->content ?? $template->message ?? '',
            ])
            ->values();
    }
}
