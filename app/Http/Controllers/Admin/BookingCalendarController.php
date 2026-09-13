<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BookingCommunication;
use App\Models\BookingDocument;
use App\Models\BookingPayment;
use App\Models\BookingPlan;
use App\Models\TourBooking;
use App\Models\TourPackage;
use Carbon\Carbon;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Schema;
use Inertia\Inertia;
use Inertia\Response;

class BookingCalendarController extends Controller
{
    public const EVENT_BOOKING_TRAVEL_DATE = 'booking_travel_date';
    public const EVENT_PLAN_PICKUP_DATE = 'booking_plan_pickup_date';
    public const EVENT_PAYMENT_DATE = 'payment_date';
    public const EVENT_DOCUMENT_ISSUE_DATE = 'document_issue_date';
    public const EVENT_DOCUMENT_VALID_UNTIL = 'document_valid_until_date';
    public const EVENT_COMMUNICATION_FOLLOW_UP = 'communication_follow_up_date';

    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view booking calendar'), 403);

        $validated = $request->validate([
            'month' => ['nullable', 'integer', 'min:1', 'max:12'],
            'year' => ['nullable', 'integer', 'min:2020', 'max:2100'],
            'event_type' => ['nullable', 'string', 'max:100'],
            'booking_status' => ['nullable', 'string', 'max:100'],
            'package_id' => ['nullable', 'integer', 'exists:tour_packages,id'],
            'selected_date' => ['nullable', 'date'],
        ]);

        $month = (int) ($validated['month'] ?? now()->month);
        $year = (int) ($validated['year'] ?? now()->year);

        $startDate = Carbon::create($year, $month, 1)->startOfMonth();
        $endDate = (clone $startDate)->endOfMonth();

        $filters = [
            'month' => $month,
            'year' => $year,
            'event_type' => $validated['event_type'] ?? '',
            'booking_status' => $validated['booking_status'] ?? '',
            'package_id' => $validated['package_id'] ?? '',
            'selected_date' => $validated['selected_date'] ?? now()->toDateString(),
        ];

        $events = $this->events($startDate, $endDate, $filters)
            ->sortBy([
                ['date', 'asc'],
                ['sort_order', 'asc'],
                ['title', 'asc'],
            ])
            ->values();

        $eventsByDate = $events
            ->groupBy('date')
            ->map(fn (Collection $items) => $items->values())
            ->toArray();

        $selectedDate = $filters['selected_date'];

        if (
            Carbon::parse($selectedDate)->lt($startDate)
            || Carbon::parse($selectedDate)->gt($endDate)
        ) {
            $selectedDate = $startDate->toDateString();
        }

        return Inertia::render('Admin/BookingCalendar/Index', [
            'filters' => array_merge($filters, [
                'selected_date' => $selectedDate,
            ]),
            'calendar' => [
                'month' => $month,
                'year' => $year,
                'month_name' => $startDate->format('F'),
                'start_date' => $startDate->toDateString(),
                'end_date' => $endDate->toDateString(),
                'days' => $this->calendarDays($startDate, $endDate),
            ],
            'events' => $events,
            'eventsByDate' => $eventsByDate,
            'selectedDateEvents' => $eventsByDate[$selectedDate] ?? [],
            'summary' => $this->summary($events),
            'eventTypes' => $this->eventTypes(),
            'bookingStatuses' => $this->bookingStatuses(),
            'packages' => $this->packages(),
            'monthOptions' => $this->monthOptions(),
            'yearOptions' => $this->yearOptions(),
        ]);
    }

    private function events(Carbon $startDate, Carbon $endDate, array $filters): Collection
    {
        $events = collect();

        $eventType = $filters['event_type'] ?? '';

        if ($this->shouldIncludeEventType($eventType, self::EVENT_BOOKING_TRAVEL_DATE)) {
            $events = $events->merge(
                $this->bookingTravelDateEvents($startDate, $endDate, $filters)
            );
        }

        if ($this->shouldIncludeEventType($eventType, self::EVENT_PLAN_PICKUP_DATE)) {
            $events = $events->merge(
                $this->bookingPlanPickupDateEvents($startDate, $endDate, $filters)
            );
        }

        if ($this->shouldIncludeEventType($eventType, self::EVENT_PAYMENT_DATE)) {
            $events = $events->merge(
                $this->paymentDateEvents($startDate, $endDate, $filters)
            );
        }

        if ($this->shouldIncludeEventType($eventType, self::EVENT_DOCUMENT_ISSUE_DATE)) {
            $events = $events->merge(
                $this->documentIssueDateEvents($startDate, $endDate, $filters)
            );
        }

        if ($this->shouldIncludeEventType($eventType, self::EVENT_DOCUMENT_VALID_UNTIL)) {
            $events = $events->merge(
                $this->documentValidUntilEvents($startDate, $endDate, $filters)
            );
        }

        if ($this->shouldIncludeEventType($eventType, self::EVENT_COMMUNICATION_FOLLOW_UP)) {
            $events = $events->merge(
                $this->communicationFollowUpEvents($startDate, $endDate, $filters)
            );
        }

        return $events;
    }

    private function bookingTravelDateEvents(Carbon $startDate, Carbon $endDate, array $filters): Collection
    {
        $dateColumn = $this->tourBookingTravelDateColumn();

        if (! $dateColumn) {
            return collect();
        }

        return TourBooking::query()
            ->with(['tourPackage:id,uuid,title,slug'])
            ->whereBetween($dateColumn, [$startDate->toDateString(), $endDate->toDateString()])
            ->when($filters['booking_status'] ?? null, function (Builder $query, string $status) {
                if (Schema::hasColumn('tour_bookings', 'status')) {
                    $query->where('status', $status);
                }
            })
            ->when($filters['package_id'] ?? null, function (Builder $query, int|string $packageId) {
                if (Schema::hasColumn('tour_bookings', 'tour_package_id')) {
                    $query->where('tour_package_id', $packageId);
                }
            })
            ->get()
            ->map(function (TourBooking $booking) use ($dateColumn) {
                return [
                    'id' => "booking-travel-{$booking->id}",
                    'record_id' => $booking->id,
                    'record_uuid' => $booking->uuid,
                    'event_type' => self::EVENT_BOOKING_TRAVEL_DATE,
                    'event_type_label' => $this->eventTypes()[self::EVENT_BOOKING_TRAVEL_DATE],
                    'date' => $this->formatDate($booking->{$dateColumn}),
                    'title' => 'Travel Date',
                    'subtitle' => $booking->tourPackage?->title ?: 'Tour booking',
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
                    'package_title' => $booking->tourPackage?->title,
                    'status' => $this->bookingValue($booking, ['status'], 'unknown'),
                    'time' => null,
                    'amount' => null,
                    'currency' => null,
                    'url' => route('admin.tour-bookings.edit', $booking->uuid),
                    'color' => 'indigo',
                    'sort_order' => 10,
                ];
            });
    }

    private function bookingPlanPickupDateEvents(Carbon $startDate, Carbon $endDate, array $filters): Collection
    {
        if (! Schema::hasColumn('booking_plans', 'pickup_date')) {
            return collect();
        }

        return BookingPlan::query()
            ->with(['tourBooking.tourPackage:id,uuid,title,slug'])
            ->whereBetween('pickup_date', [$startDate->toDateString(), $endDate->toDateString()])
            ->whereHas('tourBooking', function (Builder $query) use ($filters) {
                $this->applyBookingFilters($query, $filters);
            })
            ->get()
            ->map(function (BookingPlan $plan) {
                $booking = $plan->tourBooking;

                return [
                    'id' => "plan-pickup-{$plan->id}",
                    'record_id' => $plan->id,
                    'record_uuid' => $plan->uuid,
                    'event_type' => self::EVENT_PLAN_PICKUP_DATE,
                    'event_type_label' => $this->eventTypes()[self::EVENT_PLAN_PICKUP_DATE],
                    'date' => $this->formatDate($plan->pickup_date),
                    'title' => 'Pickup / Operation',
                    'subtitle' => $plan->pickup_location ?: 'Booking plan pickup',
                    'customer_name' => $booking
                        ? $this->bookingValue($booking, [
                            'customer_name',
                            'name',
                            'full_name',
                            'guest_name',
                            'contact_name',
                        ], 'Unknown Customer')
                        : 'Unknown Customer',
                    'customer_email' => $booking
                        ? $this->bookingValue($booking, [
                            'customer_email',
                            'email',
                            'guest_email',
                            'contact_email',
                        ])
                        : null,
                    'customer_phone' => $booking
                        ? $this->bookingValue($booking, [
                            'customer_phone',
                            'phone',
                            'mobile',
                            'phone_number',
                            'contact_number',
                            'contact_phone',
                        ])
                        : null,
                    'package_title' => $booking?->tourPackage?->title,
                    'status' => $plan->status,
                    'time' => $plan->pickup_time,
                    'amount' => $plan->final_price,
                    'currency' => $plan->currency,
                    'url' => route('admin.booking-plans.edit', $plan->uuid),
                    'color' => 'emerald',
                    'sort_order' => 20,
                ];
            });
    }

    private function paymentDateEvents(Carbon $startDate, Carbon $endDate, array $filters): Collection
    {
        if (! Schema::hasColumn('booking_payments', 'payment_date')) {
            return collect();
        }

        return BookingPayment::query()
            ->with(['tourBooking.tourPackage:id,uuid,title,slug'])
            ->whereBetween('payment_date', [$startDate->toDateString(), $endDate->toDateString()])
            ->whereHas('tourBooking', function (Builder $query) use ($filters) {
                $this->applyBookingFilters($query, $filters);
            })
            ->get()
            ->map(function (BookingPayment $payment) {
                $booking = $payment->tourBooking;

                return [
                    'id' => "payment-{$payment->id}",
                    'record_id' => $payment->id,
                    'record_uuid' => $payment->uuid,
                    'event_type' => self::EVENT_PAYMENT_DATE,
                    'event_type_label' => $this->eventTypes()[self::EVENT_PAYMENT_DATE],
                    'date' => $this->formatDate($payment->payment_date),
                    'title' => 'Payment Date',
                    'subtitle' => str_replace('_', ' ', $payment->payment_type ?: 'payment'),
                    'customer_name' => $booking
                        ? $this->bookingValue($booking, [
                            'customer_name',
                            'name',
                            'full_name',
                            'guest_name',
                            'contact_name',
                        ], 'Unknown Customer')
                        : 'Unknown Customer',
                    'customer_email' => $booking
                        ? $this->bookingValue($booking, [
                            'customer_email',
                            'email',
                            'guest_email',
                            'contact_email',
                        ])
                        : null,
                    'customer_phone' => $booking
                        ? $this->bookingValue($booking, [
                            'customer_phone',
                            'phone',
                            'mobile',
                            'phone_number',
                            'contact_number',
                            'contact_phone',
                        ])
                        : null,
                    'package_title' => $booking?->tourPackage?->title,
                    'status' => $payment->status,
                    'time' => null,
                    'amount' => $payment->amount,
                    'currency' => $payment->currency,
                    'url' => route('admin.booking-payments.edit', $payment->uuid),
                    'color' => 'amber',
                    'sort_order' => 30,
                ];
            });
    }

    private function documentIssueDateEvents(Carbon $startDate, Carbon $endDate, array $filters): Collection
    {
        if (! Schema::hasColumn('booking_documents', 'issue_date')) {
            return collect();
        }

        return BookingDocument::query()
            ->with(['tourBooking.tourPackage:id,uuid,title,slug'])
            ->whereBetween('issue_date', [$startDate->toDateString(), $endDate->toDateString()])
            ->whereHas('tourBooking', function (Builder $query) use ($filters) {
                $this->applyBookingFilters($query, $filters);
            })
            ->get()
            ->map(function (BookingDocument $document) {
                $booking = $document->tourBooking;

                return [
                    'id' => "document-issue-{$document->id}",
                    'record_id' => $document->id,
                    'record_uuid' => $document->uuid,
                    'event_type' => self::EVENT_DOCUMENT_ISSUE_DATE,
                    'event_type_label' => $this->eventTypes()[self::EVENT_DOCUMENT_ISSUE_DATE],
                    'date' => $this->formatDate($document->issue_date),
                    'title' => 'Document Issued',
                    'subtitle' => $document->title ?: $document->document_number,
                    'customer_name' => $booking
                        ? $this->bookingValue($booking, [
                            'customer_name',
                            'name',
                            'full_name',
                            'guest_name',
                            'contact_name',
                        ], 'Unknown Customer')
                        : 'Unknown Customer',
                    'customer_email' => $booking
                        ? $this->bookingValue($booking, [
                            'customer_email',
                            'email',
                            'guest_email',
                            'contact_email',
                        ])
                        : null,
                    'customer_phone' => $booking
                        ? $this->bookingValue($booking, [
                            'customer_phone',
                            'phone',
                            'mobile',
                            'phone_number',
                            'contact_number',
                            'contact_phone',
                        ])
                        : null,
                    'package_title' => $booking?->tourPackage?->title,
                    'status' => $document->status,
                    'time' => null,
                    'amount' => null,
                    'currency' => null,
                    'url' => route('admin.booking-documents.edit', $document->uuid),
                    'color' => 'blue',
                    'sort_order' => 40,
                ];
            });
    }

    private function documentValidUntilEvents(Carbon $startDate, Carbon $endDate, array $filters): Collection
    {
        if (! Schema::hasColumn('booking_documents', 'valid_until')) {
            return collect();
        }

        return BookingDocument::query()
            ->with(['tourBooking.tourPackage:id,uuid,title,slug'])
            ->whereBetween('valid_until', [$startDate->toDateString(), $endDate->toDateString()])
            ->whereHas('tourBooking', function (Builder $query) use ($filters) {
                $this->applyBookingFilters($query, $filters);
            })
            ->get()
            ->map(function (BookingDocument $document) {
                $booking = $document->tourBooking;

                return [
                    'id' => "document-valid-until-{$document->id}",
                    'record_id' => $document->id,
                    'record_uuid' => $document->uuid,
                    'event_type' => self::EVENT_DOCUMENT_VALID_UNTIL,
                    'event_type_label' => $this->eventTypes()[self::EVENT_DOCUMENT_VALID_UNTIL],
                    'date' => $this->formatDate($document->valid_until),
                    'title' => 'Document Valid Until',
                    'subtitle' => $document->title ?: $document->document_number,
                    'customer_name' => $booking
                        ? $this->bookingValue($booking, [
                            'customer_name',
                            'name',
                            'full_name',
                            'guest_name',
                            'contact_name',
                        ], 'Unknown Customer')
                        : 'Unknown Customer',
                    'customer_email' => $booking
                        ? $this->bookingValue($booking, [
                            'customer_email',
                            'email',
                            'guest_email',
                            'contact_email',
                        ])
                        : null,
                    'customer_phone' => $booking
                        ? $this->bookingValue($booking, [
                            'customer_phone',
                            'phone',
                            'mobile',
                            'phone_number',
                            'contact_number',
                            'contact_phone',
                        ])
                        : null,
                    'package_title' => $booking?->tourPackage?->title,
                    'status' => $document->status,
                    'time' => null,
                    'amount' => null,
                    'currency' => null,
                    'url' => route('admin.booking-documents.edit', $document->uuid),
                    'color' => 'rose',
                    'sort_order' => 50,
                ];
            });
    }

    private function communicationFollowUpEvents(Carbon $startDate, Carbon $endDate, array $filters): Collection
    {
        if (! Schema::hasColumn('booking_communications', 'next_follow_up_date')) {
            return collect();
        }

        return BookingCommunication::query()
            ->with(['tourBooking.tourPackage:id,uuid,title,slug'])
            ->whereBetween('next_follow_up_date', [$startDate->toDateString(), $endDate->toDateString()])
            ->whereHas('tourBooking', function (Builder $query) use ($filters) {
                $this->applyBookingFilters($query, $filters);
            })
            ->get()
            ->map(function (BookingCommunication $communication) {
                $booking = $communication->tourBooking;

                return [
                    'id' => "communication-follow-up-{$communication->id}",
                    'record_id' => $communication->id,
                    'record_uuid' => $communication->uuid,
                    'event_type' => self::EVENT_COMMUNICATION_FOLLOW_UP,
                    'event_type_label' => $this->eventTypes()[self::EVENT_COMMUNICATION_FOLLOW_UP],
                    'date' => $this->formatDate($communication->next_follow_up_date),
                    'title' => 'Follow-up Due',
                    'subtitle' => $communication->subject ?: str_replace('_', ' ', $communication->communication_type ?: 'communication'),
                    'customer_name' => $booking
                        ? $this->bookingValue($booking, [
                            'customer_name',
                            'name',
                            'full_name',
                            'guest_name',
                            'contact_name',
                        ], 'Unknown Customer')
                        : 'Unknown Customer',
                    'customer_email' => $booking
                        ? $this->bookingValue($booking, [
                            'customer_email',
                            'email',
                            'guest_email',
                            'contact_email',
                        ])
                        : null,
                    'customer_phone' => $booking
                        ? $this->bookingValue($booking, [
                            'customer_phone',
                            'phone',
                            'mobile',
                            'phone_number',
                            'contact_number',
                            'contact_phone',
                        ])
                        : null,
                    'package_title' => $booking?->tourPackage?->title,
                    'status' => $communication->status,
                    'time' => null,
                    'amount' => null,
                    'currency' => null,
                    'url' => route('admin.booking-communications.edit', $communication->uuid),
                    'color' => 'purple',
                    'sort_order' => 60,
                ];
            });
    }

    private function applyBookingFilters(Builder $query, array $filters): void
    {
        if (! empty($filters['booking_status']) && Schema::hasColumn('tour_bookings', 'status')) {
            $query->where('status', $filters['booking_status']);
        }

        if (! empty($filters['package_id']) && Schema::hasColumn('tour_bookings', 'tour_package_id')) {
            $query->where('tour_package_id', $filters['package_id']);
        }
    }

    private function calendarDays(Carbon $startDate, Carbon $endDate): array
    {
        $days = [];

        $calendarStart = (clone $startDate)->startOfWeek(Carbon::SUNDAY);
        $calendarEnd = (clone $endDate)->endOfWeek(Carbon::SATURDAY);

        $current = clone $calendarStart;

        while ($current->lte($calendarEnd)) {
            $days[] = [
                'date' => $current->toDateString(),
                'day' => $current->day,
                'is_current_month' => $current->month === $startDate->month,
                'is_today' => $current->isToday(),
                'weekday' => $current->format('D'),
            ];

            $current->addDay();
        }

        return $days;
    }

    private function summary(Collection $events): array
    {
        return [
            'total_events' => $events->count(),
            'booking_travel_dates' => $events->where('event_type', self::EVENT_BOOKING_TRAVEL_DATE)->count(),
            'pickup_dates' => $events->where('event_type', self::EVENT_PLAN_PICKUP_DATE)->count(),
            'payments' => $events->where('event_type', self::EVENT_PAYMENT_DATE)->count(),
            'documents' => $events
                ->whereIn('event_type', [
                    self::EVENT_DOCUMENT_ISSUE_DATE,
                    self::EVENT_DOCUMENT_VALID_UNTIL,
                ])
                ->count(),
            'follow_ups' => $events->where('event_type', self::EVENT_COMMUNICATION_FOLLOW_UP)->count(),
        ];
    }

    private function eventTypes(): array
    {
        return [
            self::EVENT_BOOKING_TRAVEL_DATE => 'Booking Travel Date',
            self::EVENT_PLAN_PICKUP_DATE => 'Booking Plan Pickup Date',
            self::EVENT_PAYMENT_DATE => 'Payment Date',
            self::EVENT_DOCUMENT_ISSUE_DATE => 'Document Issue Date',
            self::EVENT_DOCUMENT_VALID_UNTIL => 'Document Valid Until Date',
            self::EVENT_COMMUNICATION_FOLLOW_UP => 'Communication Follow-up Date',
        ];
    }

    private function bookingStatuses(): array
    {
        if (! Schema::hasColumn('tour_bookings', 'status')) {
            return [];
        }

        return TourBooking::query()
            ->whereNotNull('status')
            ->where('status', '!=', '')
            ->distinct()
            ->orderBy('status')
            ->pluck('status')
            ->mapWithKeys(fn ($status) => [$status => ucfirst(str_replace('_', ' ', $status))])
            ->toArray();
    }

    private function packages(): array
    {
        return TourPackage::query()
            ->orderBy('title')
            ->get(['id', 'title'])
            ->map(fn (TourPackage $package) => [
                'id' => $package->id,
                'title' => $package->title,
            ])
            ->toArray();
    }

    private function monthOptions(): array
    {
        return collect(range(1, 12))
            ->mapWithKeys(fn ($month) => [
                $month => Carbon::create(null, $month, 1)->format('F'),
            ])
            ->toArray();
    }

    private function yearOptions(): array
    {
        $currentYear = now()->year;

        return collect(range($currentYear - 2, $currentYear + 3))
            ->mapWithKeys(fn ($year) => [$year => $year])
            ->toArray();
    }

    private function shouldIncludeEventType(?string $selectedType, string $eventType): bool
    {
        return empty($selectedType) || $selectedType === $eventType;
    }

    private function tourBookingTravelDateColumn(): ?string
    {
        $columns = [
            'travel_date',
            'arrival_date',
            'start_date',
            'preferred_date',
        ];

        foreach ($columns as $column) {
            if (Schema::hasColumn('tour_bookings', $column)) {
                return $column;
            }
        }

        return null;
    }

    private function formatDate(mixed $value): ?string
    {
        if (empty($value)) {
            return null;
        }

        try {
            return Carbon::parse($value)->toDateString();
        } catch (\Throwable) {
            return null;
        }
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
