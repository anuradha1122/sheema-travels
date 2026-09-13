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
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Inertia\Inertia;
use Inertia\Response;

class BookingReportController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view booking reports'), 403);

        $validated = $request->validate([
            'start_date' => ['nullable', 'date'],
            'end_date' => ['nullable', 'date', 'after_or_equal:start_date'],
            'booking_status' => ['nullable', 'string', 'max:100'],
            'package_id' => ['nullable', 'integer', 'exists:tour_packages,id'],
            'payment_status' => ['nullable', 'string', 'max:100'],
        ]);

        $filters = [
            'start_date' => $validated['start_date'] ?? now()->startOfMonth()->toDateString(),
            'end_date' => $validated['end_date'] ?? now()->toDateString(),
            'booking_status' => $validated['booking_status'] ?? '',
            'package_id' => $validated['package_id'] ?? '',
            'payment_status' => $validated['payment_status'] ?? '',
        ];

        $startDate = Carbon::parse($filters['start_date'])->startOfDay();
        $endDate = Carbon::parse($filters['end_date'])->endOfDay();

        $packages = TourPackage::query()
            ->select(['id', 'title', 'slug'])
            ->orderBy('title')
            ->get();

        $bookingStatuses = $this->bookingStatuses();
        $paymentStatuses = $this->paymentStatuses();

        $bookingQuery = $this->baseBookingQuery($filters, $startDate, $endDate);

        $bookingPlanQuery = $this->baseBookingPlanQuery($filters, $startDate, $endDate);

        $paymentQuery = $this->basePaymentQuery($filters, $startDate, $endDate);

        $documentQuery = $this->baseDocumentQuery($filters, $startDate, $endDate);

        $communicationQuery = $this->baseCommunicationQuery($filters, $startDate, $endDate);

        $totalBookings = (clone $bookingQuery)->count();

        $totalBookingPlans = (clone $bookingPlanQuery)->count();

        $totalFinalQuotedValue = (clone $bookingPlanQuery)
            ->whereNotNull('final_price')
            ->sum('final_price');

        $totalPaymentsReceived = (clone $paymentQuery)
            ->whereIn('status', [
                BookingPayment::STATUS_RECEIVED ?? 'received',
                BookingPayment::STATUS_VERIFIED ?? 'verified',
            ])
            ->sum('amount');

        $totalVerifiedPayments = (clone $paymentQuery)
            ->where('status', BookingPayment::STATUS_VERIFIED ?? 'verified')
            ->sum('amount');

        $pendingPaymentAmount = (clone $paymentQuery)
            ->where('status', BookingPayment::STATUS_PENDING ?? 'pending')
            ->sum('amount');

        $outstandingBalanceAmount = (clone $bookingPlanQuery)
            ->whereNotNull('balance_amount')
            ->sum('balance_amount');

        $totalDocumentsIssued = (clone $documentQuery)
            ->whereIn('status', [
                BookingDocument::STATUS_ISSUED ?? 'issued',
                BookingDocument::STATUS_SENT ?? 'sent',
            ])
            ->count();

        $pendingFollowUps = (clone $communicationQuery)
            ->whereNotNull('next_follow_up_date')
            ->whereDate('next_follow_up_date', '<=', now()->toDateString())
            ->whereNotIn('status', [
                BookingCommunication::STATUS_COMPLETED ?? 'completed',
                BookingCommunication::STATUS_ARCHIVED ?? 'archived',
            ])
            ->count();

        $bookingSummary = (clone $bookingQuery)
            ->with(['tourPackage'])
            ->latest()
            ->limit(15)
            ->get()
            ->map(fn (TourBooking $booking) => $this->formatTourBooking($booking));

        $paymentSummary = (clone $paymentQuery)
            ->with(['tourBooking.tourPackage', 'bookingPlan'])
            ->latest()
            ->limit(15)
            ->get()
            ->map(fn (BookingPayment $payment) => $this->formatPayment($payment));

        $packagePerformance = $this->packagePerformance($filters, $startDate, $endDate);

        $monthlyRevenue = $this->monthlyRevenue($filters, $startDate, $endDate);

        $customerCountrySummary = $this->customerCountrySummary($filters, $startDate, $endDate);

        $upcomingFollowUps = (clone $communicationQuery)
            ->with(['tourBooking.tourPackage', 'bookingPlan', 'bookingPayment', 'bookingDocument', 'handledBy'])
            ->whereNotNull('next_follow_up_date')
            ->whereDate('next_follow_up_date', '>=', now()->toDateString())
            ->whereNotIn('status', [
                BookingCommunication::STATUS_COMPLETED ?? 'completed',
                BookingCommunication::STATUS_ARCHIVED ?? 'archived',
            ])
            ->orderBy('next_follow_up_date')
            ->limit(10)
            ->get()
            ->map(fn (BookingCommunication $communication) => $this->formatCommunication($communication));

        return Inertia::render('Admin/BookingReports/Index', [
            'filters' => $filters,
            'packages' => $packages,
            'bookingStatuses' => $bookingStatuses,
            'paymentStatuses' => $paymentStatuses,
            'cards' => [
                'total_bookings' => $totalBookings,
                'total_booking_plans' => $totalBookingPlans,
                'total_final_quoted_value' => round((float) $totalFinalQuotedValue, 2),
                'total_payments_received' => round((float) $totalPaymentsReceived, 2),
                'total_verified_payments' => round((float) $totalVerifiedPayments, 2),
                'pending_payment_amount' => round((float) $pendingPaymentAmount, 2),
                'outstanding_balance_amount' => round((float) $outstandingBalanceAmount, 2),
                'total_documents_issued' => $totalDocumentsIssued,
                'pending_follow_ups' => $pendingFollowUps,
            ],
            'bookingSummary' => $bookingSummary,
            'paymentSummary' => $paymentSummary,
            'packagePerformance' => $packagePerformance,
            'monthlyRevenue' => $monthlyRevenue,
            'customerCountrySummary' => $customerCountrySummary,
            'upcomingFollowUps' => $upcomingFollowUps,
            'currency' => 'USD',
        ]);
    }

    private function baseBookingQuery(array $filters, Carbon $startDate, Carbon $endDate): Builder
    {
        $query = TourBooking::query()
            ->with(['tourPackage'])
            ->whereBetween('created_at', [$startDate, $endDate]);

        if (! empty($filters['package_id']) && Schema::hasColumn('tour_bookings', 'tour_package_id')) {
            $query->where('tour_package_id', $filters['package_id']);
        }

        if (
            ! empty($filters['booking_status'])
            && Schema::hasColumn('tour_bookings', 'status')
        ) {
            $query->where('status', $filters['booking_status']);
        }

        return $query;
    }

    private function baseBookingPlanQuery(array $filters, Carbon $startDate, Carbon $endDate): Builder
    {
        $query = BookingPlan::query()
            ->with(['tourBooking.tourPackage'])
            ->whereBetween('created_at', [$startDate, $endDate]);

        if (! empty($filters['package_id'])) {
            $query->whereHas('tourBooking', function (Builder $bookingQuery) use ($filters) {
                if (Schema::hasColumn('tour_bookings', 'tour_package_id')) {
                    $bookingQuery->where('tour_package_id', $filters['package_id']);
                }
            });
        }

        if (
            ! empty($filters['booking_status'])
            && Schema::hasColumn('tour_bookings', 'status')
        ) {
            $query->whereHas('tourBooking', function (Builder $bookingQuery) use ($filters) {
                $bookingQuery->where('status', $filters['booking_status']);
            });
        }

        return $query;
    }

    private function basePaymentQuery(array $filters, Carbon $startDate, Carbon $endDate): Builder
    {
        $dateColumn = Schema::hasColumn('booking_payments', 'payment_date')
            ? 'payment_date'
            : 'created_at';

        $query = BookingPayment::query()
            ->with(['tourBooking.tourPackage', 'bookingPlan'])
            ->whereBetween($dateColumn, [$startDate->toDateString(), $endDate->toDateString()]);

        if (! empty($filters['payment_status'])) {
            $query->where('status', $filters['payment_status']);
        }

        if (! empty($filters['package_id'])) {
            $query->whereHas('tourBooking', function (Builder $bookingQuery) use ($filters) {
                if (Schema::hasColumn('tour_bookings', 'tour_package_id')) {
                    $bookingQuery->where('tour_package_id', $filters['package_id']);
                }
            });
        }

        if (
            ! empty($filters['booking_status'])
            && Schema::hasColumn('tour_bookings', 'status')
        ) {
            $query->whereHas('tourBooking', function (Builder $bookingQuery) use ($filters) {
                $bookingQuery->where('status', $filters['booking_status']);
            });
        }

        return $query;
    }

    private function baseDocumentQuery(array $filters, Carbon $startDate, Carbon $endDate): Builder
    {
        $dateColumn = Schema::hasColumn('booking_documents', 'issue_date')
            ? 'issue_date'
            : 'created_at';

        $query = BookingDocument::query()
            ->with(['tourBooking.tourPackage', 'bookingPlan', 'bookingPayment'])
            ->whereBetween($dateColumn, [$startDate->toDateString(), $endDate->toDateString()]);

        if (! empty($filters['package_id'])) {
            $query->whereHas('tourBooking', function (Builder $bookingQuery) use ($filters) {
                if (Schema::hasColumn('tour_bookings', 'tour_package_id')) {
                    $bookingQuery->where('tour_package_id', $filters['package_id']);
                }
            });
        }

        if (
            ! empty($filters['booking_status'])
            && Schema::hasColumn('tour_bookings', 'status')
        ) {
            $query->whereHas('tourBooking', function (Builder $bookingQuery) use ($filters) {
                $bookingQuery->where('status', $filters['booking_status']);
            });
        }

        return $query;
    }

    private function baseCommunicationQuery(array $filters, Carbon $startDate, Carbon $endDate): Builder
    {
        $query = BookingCommunication::query()
            ->with(['tourBooking.tourPackage', 'bookingPlan', 'bookingPayment', 'bookingDocument'])
            ->whereBetween('communication_date', [$startDate->toDateString(), $endDate->toDateString()]);

        if (! empty($filters['package_id'])) {
            $query->whereHas('tourBooking', function (Builder $bookingQuery) use ($filters) {
                if (Schema::hasColumn('tour_bookings', 'tour_package_id')) {
                    $bookingQuery->where('tour_package_id', $filters['package_id']);
                }
            });
        }

        if (
            ! empty($filters['booking_status'])
            && Schema::hasColumn('tour_bookings', 'status')
        ) {
            $query->whereHas('tourBooking', function (Builder $bookingQuery) use ($filters) {
                $bookingQuery->where('status', $filters['booking_status']);
            });
        }

        return $query;
    }

    private function packagePerformance(array $filters, Carbon $startDate, Carbon $endDate)
    {
        $packages = TourPackage::query()
            ->select(['id', 'title', 'slug'])
            ->when(! empty($filters['package_id']), function (Builder $query) use ($filters) {
                $query->where('id', $filters['package_id']);
            })
            ->orderBy('title')
            ->limit(20)
            ->get();

        return $packages->map(function (TourPackage $package) use ($filters, $startDate, $endDate) {
            $bookingQuery = TourBooking::query()
                ->whereBetween('created_at', [$startDate, $endDate])
                ->where('tour_package_id', $package->id);

            if (
                ! empty($filters['booking_status'])
                && Schema::hasColumn('tour_bookings', 'status')
            ) {
                $bookingQuery->where('status', $filters['booking_status']);
            }

            $bookingIds = (clone $bookingQuery)->pluck('id');

            $plansQuery = BookingPlan::query()
                ->whereIn('tour_booking_id', $bookingIds);

            $paymentsQuery = BookingPayment::query()
                ->whereIn('tour_booking_id', $bookingIds);

            if (! empty($filters['payment_status'])) {
                $paymentsQuery->where('status', $filters['payment_status']);
            }

            return [
                'id' => $package->id,
                'title' => $package->title,
                'slug' => $package->slug,
                'bookings_count' => $bookingIds->count(),
                'plans_count' => (clone $plansQuery)->count(),
                'final_quoted_value' => round((float) (clone $plansQuery)->sum('final_price'), 2),
                'payments_received' => round((float) (clone $paymentsQuery)
                    ->whereIn('status', [
                        BookingPayment::STATUS_RECEIVED ?? 'received',
                        BookingPayment::STATUS_VERIFIED ?? 'verified',
                    ])
                    ->sum('amount'), 2),
                'verified_payments' => round((float) (clone $paymentsQuery)
                    ->where('status', BookingPayment::STATUS_VERIFIED ?? 'verified')
                    ->sum('amount'), 2),
            ];
        })
            ->sortByDesc('payments_received')
            ->values();
    }

    private function monthlyRevenue(array $filters, Carbon $startDate, Carbon $endDate)
    {
        $dateColumn = Schema::hasColumn('booking_payments', 'payment_date')
            ? 'payment_date'
            : 'created_at';

        $query = BookingPayment::query()
            ->select([
                DB::raw("DATE_FORMAT({$dateColumn}, '%Y-%m') as month"),
                DB::raw('SUM(amount) as total_amount'),
                DB::raw('COUNT(*) as payments_count'),
            ])
            ->whereBetween($dateColumn, [$startDate->toDateString(), $endDate->toDateString()])
            ->whereIn('status', [
                BookingPayment::STATUS_RECEIVED ?? 'received',
                BookingPayment::STATUS_VERIFIED ?? 'verified',
            ])
            ->groupBy('month')
            ->orderBy('month');

        if (! empty($filters['package_id'])) {
            $query->whereHas('tourBooking', function (Builder $bookingQuery) use ($filters) {
                if (Schema::hasColumn('tour_bookings', 'tour_package_id')) {
                    $bookingQuery->where('tour_package_id', $filters['package_id']);
                }
            });
        }

        if (! empty($filters['payment_status'])) {
            $query->where('status', $filters['payment_status']);
        }

        return $query->get()->map(fn ($row) => [
            'month' => $row->month,
            'payments_count' => (int) $row->payments_count,
            'total_amount' => round((float) $row->total_amount, 2),
        ]);
    }

    private function customerCountrySummary(array $filters, Carbon $startDate, Carbon $endDate)
    {
        $countryColumn = $this->firstExistingColumn('tour_bookings', [
            'customer_country',
            'country',
            'guest_country',
            'nationality',
        ]);

        if (! $countryColumn) {
            return [];
        }

        $query = TourBooking::query()
            ->select([
                DB::raw("COALESCE(NULLIF({$countryColumn}, ''), 'Unknown') as country"),
                DB::raw('COUNT(*) as bookings_count'),
            ])
            ->whereBetween('created_at', [$startDate, $endDate])
            ->groupBy('country')
            ->orderByDesc('bookings_count')
            ->limit(15);

        if (! empty($filters['package_id']) && Schema::hasColumn('tour_bookings', 'tour_package_id')) {
            $query->where('tour_package_id', $filters['package_id']);
        }

        if (
            ! empty($filters['booking_status'])
            && Schema::hasColumn('tour_bookings', 'status')
        ) {
            $query->where('status', $filters['booking_status']);
        }

        return $query->get()->map(fn ($row) => [
            'country' => $row->country,
            'bookings_count' => (int) $row->bookings_count,
        ]);
    }

    private function bookingStatuses(): array
    {
        if (! Schema::hasColumn('tour_bookings', 'status')) {
            return [];
        }

        return TourBooking::query()
            ->whereNotNull('status')
            ->select('status')
            ->distinct()
            ->orderBy('status')
            ->pluck('status')
            ->values()
            ->toArray();
    }

    private function paymentStatuses(): array
    {
        if (! Schema::hasColumn('booking_payments', 'status')) {
            return [];
        }

        return BookingPayment::query()
            ->whereNotNull('status')
            ->select('status')
            ->distinct()
            ->orderBy('status')
            ->pluck('status')
            ->values()
            ->toArray();
    }

    private function formatTourBooking(TourBooking $booking): array
    {
        return [
            'id' => $booking->id,
            'uuid' => $booking->uuid,

            'tour_package_id' => $booking->tour_package_id ?? null,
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
                'arrival_date',
                'start_date',
                'preferred_date',
            ]),

            'adults' => $this->bookingValue($booking, ['adults', 'adult_count'], 0),
            'children' => $this->bookingValue($booking, ['children', 'child_count'], 0),

            'status' => $this->bookingValue($booking, ['status'], 'unknown'),
            'created_at' => optional($booking->created_at)->format('Y-m-d'),
        ];
    }

    private function formatPayment(BookingPayment $payment): array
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
            'customer_name' => $payment->tourBooking
                ? $this->bookingValue($payment->tourBooking, [
                    'customer_name',
                    'name',
                    'full_name',
                    'guest_name',
                    'contact_name',
                ], 'Unknown Customer')
                : 'Unknown Customer',
        ];
    }

    private function formatCommunication(BookingCommunication $communication): array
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
            'customer_name' => $communication->tourBooking
                ? $this->bookingValue($communication->tourBooking, [
                    'customer_name',
                    'name',
                    'full_name',
                    'guest_name',
                    'contact_name',
                ], 'Unknown Customer')
                : 'Unknown Customer',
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

    private function firstExistingColumn(string $table, array $columns): ?string
    {
        foreach ($columns as $column) {
            if (Schema::hasColumn($table, $column)) {
                return $column;
            }
        }

        return null;
    }
}
