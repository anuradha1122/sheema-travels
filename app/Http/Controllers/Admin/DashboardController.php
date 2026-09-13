<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BookingCommunication;
use App\Models\BookingPayment;
use App\Models\BookingPlan;
use App\Models\ContactMessage;
use App\Models\CustomTripEnquiry;
use App\Models\TourBooking;
use App\Models\TourPackage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();

        $canViewPackages = $user->can('view tour packages');
        $canViewBookings = $user->can('view tour bookings');
        $canViewPlans = $user->can('view booking plans');
        $canViewPayments = $user->can('view booking payments');
        $canViewContacts = $user->can('view contact messages');
        $canViewCustomTrips = $user->can('view custom trip enquiries');
        $canViewCommunications = $user->can('view booking communications');

        return Inertia::render('Admin/Dashboard', [
            'cards' => [
                'total_tour_packages' => $canViewPackages
                    ? TourPackage::query()->count()
                    : null,

                'active_tour_packages' => $canViewPackages
                    ? $this->activeTourPackagesCount()
                    : null,

                'total_bookings' => $canViewBookings
                    ? TourBooking::query()->count()
                    : null,

                'new_pending_bookings' => $canViewBookings
                    ? $this->newPendingBookingsCount()
                    : null,

                'confirmed_bookings' => $canViewBookings
                    ? $this->confirmedBookingsCount()
                    : null,

                'total_booking_plans' => $canViewPlans
                    ? BookingPlan::query()->count()
                    : null,

                'total_revenue_received' => $canViewPayments
                    ? $this->paymentsReceivedTotal()
                    : null,

                'verified_payments_total' => $canViewPayments
                    ? $this->verifiedPaymentsTotal()
                    : null,

                'pending_payment_amount' => $canViewPayments
                    ? $this->pendingPaymentAmount()
                    : null,

                'outstanding_balance' => $canViewPlans
                    ? $this->outstandingBalance()
                    : null,

                'unread_new_contact_messages' => $canViewContacts
                    ? $this->newContactMessagesCount()
                    : null,

                'pending_custom_trip_enquiries' => $canViewCustomTrips
                    ? $this->pendingCustomTripEnquiriesCount()
                    : null,

                'pending_follow_ups' => $canViewCommunications
                    ? $this->pendingFollowUpsCount()
                    : null,
            ],

            'recentBookings' => $canViewBookings
                ? $this->recentBookings()
                : [],

            'recentPayments' => $canViewPayments
                ? $this->recentPayments()
                : [],

            'upcomingFollowUps' => $canViewCommunications
                ? $this->upcomingFollowUps()
                : [],

            'popularPackages' => $canViewBookings && $canViewPackages
                ? $this->popularPackages()
                : [],

            'latestContactMessages' => $canViewContacts
                ? $this->latestContactMessages()
                : [],

            'latestCustomTripEnquiries' => $canViewCustomTrips
                ? $this->latestCustomTripEnquiries()
                : [],

            'permissions' => [
                'can_view_packages' => $canViewPackages,
                'can_view_bookings' => $canViewBookings,
                'can_view_plans' => $canViewPlans,
                'can_view_payments' => $canViewPayments,
                'can_view_contacts' => $canViewContacts,
                'can_view_custom_trips' => $canViewCustomTrips,
                'can_view_communications' => $canViewCommunications,
            ],

            'charts' => [
                'booking_status_breakdown' => $canViewBookings
                    ? $this->bookingStatusBreakdown()
                    : [],

                'payment_status_breakdown' => $canViewPayments
                    ? $this->paymentStatusBreakdown()
                    : [],

                'monthly_revenue' => $canViewPayments
                    ? $this->monthlyRevenue()
                    : [],

                'popular_packages_chart' => $canViewBookings && $canViewPackages
                    ? $this->popularPackagesChart()
                    : [],
            ],

            'currency' => 'USD',
        ]);
    }

    private function activeTourPackagesCount(): int
    {
        if (! Schema::hasColumn('tour_packages', 'status')) {
            return TourPackage::query()->count();
        }

        return TourPackage::query()
            ->whereIn('status', ['active', 'published'])
            ->count();
    }

    private function newPendingBookingsCount(): int
    {
        if (! Schema::hasColumn('tour_bookings', 'status')) {
            return 0;
        }

        return TourBooking::query()
            ->whereIn('status', [
                'new',
                'pending',
                'submitted',
                'requested',
                'booking_requested',
            ])
            ->count();
    }

    private function confirmedBookingsCount(): int
    {
        if (! Schema::hasColumn('tour_bookings', 'status')) {
            return 0;
        }

        return TourBooking::query()
            ->whereIn('status', [
                'confirmed',
                'approved',
                'completed',
            ])
            ->count();
    }

    private function paymentsReceivedTotal(): float
    {
        return round((float) BookingPayment::query()
            ->whereIn('status', [
                'received',
                'verified',
            ])
            ->sum('amount'), 2);
    }

    private function verifiedPaymentsTotal(): float
    {
        return round((float) BookingPayment::query()
            ->where('status', 'verified')
            ->sum('amount'), 2);
    }

    private function pendingPaymentAmount(): float
    {
        return round((float) BookingPayment::query()
            ->where('status', 'pending')
            ->sum('amount'), 2);
    }

    private function outstandingBalance(): float
    {
        if (! Schema::hasColumn('booking_plans', 'balance_amount')) {
            return 0;
        }

        return round((float) BookingPlan::query()
            ->whereNotNull('balance_amount')
            ->sum('balance_amount'), 2);
    }

    private function newContactMessagesCount(): int
    {
        if (! Schema::hasColumn('contact_messages', 'status')) {
            return ContactMessage::query()->count();
        }

        return ContactMessage::query()
            ->whereIn('status', [
                'new',
                'unread',
            ])
            ->count();
    }

    private function pendingCustomTripEnquiriesCount(): int
    {
        if (! Schema::hasColumn('custom_trip_enquiries', 'status')) {
            return CustomTripEnquiry::query()->count();
        }

        return CustomTripEnquiry::query()
            ->whereIn('status', [
                'new',
                'pending',
                'contacted',
                'planning',
            ])
            ->count();
    }

    private function pendingFollowUpsCount(): int
    {
        if (! Schema::hasColumn('booking_communications', 'next_follow_up_date')) {
            return 0;
        }

        return BookingCommunication::query()
            ->whereNotNull('next_follow_up_date')
            ->whereDate('next_follow_up_date', '<=', now()->toDateString())
            ->whereNotIn('status', [
                'completed',
                'archived',
            ])
            ->count();
    }

    private function recentBookings()
    {
        return TourBooking::query()
            ->with(['tourPackage'])
            ->latest()
            ->limit(8)
            ->get()
            ->map(fn (TourBooking $booking) => $this->formatTourBooking($booking));
    }

    private function recentPayments()
    {
        return BookingPayment::query()
            ->with(['tourBooking.tourPackage', 'bookingPlan'])
            ->latest()
            ->limit(8)
            ->get()
            ->map(fn (BookingPayment $payment) => $this->formatPayment($payment));
    }

    private function upcomingFollowUps()
    {
        if (! Schema::hasColumn('booking_communications', 'next_follow_up_date')) {
            return [];
        }

        return BookingCommunication::query()
            ->with(['tourBooking.tourPackage', 'bookingPlan', 'bookingPayment', 'bookingDocument', 'handledBy'])
            ->whereNotNull('next_follow_up_date')
            ->whereDate('next_follow_up_date', '>=', now()->toDateString())
            ->whereNotIn('status', [
                'completed',
                'archived',
            ])
            ->orderBy('next_follow_up_date')
            ->limit(8)
            ->get()
            ->map(fn (BookingCommunication $communication) => $this->formatCommunication($communication));
    }

    private function popularPackages()
    {
        if (! Schema::hasColumn('tour_bookings', 'tour_package_id')) {
            return [];
        }

        return TourPackage::query()
            ->select(['tour_packages.id', 'tour_packages.uuid', 'tour_packages.title', 'tour_packages.slug'])
            ->withCount('tourBookings')
            ->orderByDesc('tour_bookings_count')
            ->limit(8)
            ->get()
            ->map(fn (TourPackage $package) => [
                'id' => $package->id,
                'uuid' => $package->uuid,
                'title' => $package->title,
                'slug' => $package->slug,
                'bookings_count' => $package->tour_bookings_count,
            ]);
    }

    private function latestContactMessages()
    {
        return ContactMessage::query()
            ->latest()
            ->limit(6)
            ->get()
            ->map(fn (ContactMessage $message) => [
                'id' => $message->id,
                'uuid' => $message->uuid,
                'name' => $message->name,
                'email' => $message->email,
                'phone' => $message->phone,
                'country' => $message->country,
                'subject' => $message->subject,
                'status' => $message->status,
                'created_at' => optional($message->created_at)->format('Y-m-d'),
            ]);
    }

    private function latestCustomTripEnquiries()
    {
        return CustomTripEnquiry::query()
            ->latest()
            ->limit(6)
            ->get()
            ->map(fn (CustomTripEnquiry $enquiry) => [
                'id' => $enquiry->id,
                'uuid' => $enquiry->uuid,
                'customer_name' => $enquiry->customer_name,
                'customer_email' => $enquiry->customer_email,
                'customer_phone' => $enquiry->customer_phone,
                'country' => $enquiry->country,
                'travel_start_date' => optional($enquiry->travel_start_date)->format('Y-m-d'),
                'travel_end_date' => optional($enquiry->travel_end_date)->format('Y-m-d'),
                'adults' => $enquiry->adults,
                'children' => $enquiry->children,
                'budget_range' => $enquiry->budget_range,
                'status' => $enquiry->status,
                'created_at' => optional($enquiry->created_at)->format('Y-m-d'),
            ]);
    }

    private function bookingStatusBreakdown(): array
    {
        if (! Schema::hasColumn('tour_bookings', 'status')) {
            return [];
        }

        return TourBooking::query()
            ->selectRaw("COALESCE(NULLIF(status, ''), 'unknown') as label")
            ->selectRaw('COUNT(*) as value')
            ->groupBy('label')
            ->orderByDesc('value')
            ->limit(6)
            ->get()
            ->map(fn ($row) => [
                'label' => ucfirst(str_replace('_', ' ', $row->label)),
                'value' => (int) $row->value,
            ])
            ->toArray();
    }

    private function paymentStatusBreakdown(): array
    {
        if (! Schema::hasColumn('booking_payments', 'status')) {
            return [];
        }

        return BookingPayment::query()
            ->selectRaw("COALESCE(NULLIF(status, ''), 'unknown') as label")
            ->selectRaw('COUNT(*) as value')
            ->groupBy('label')
            ->orderByDesc('value')
            ->limit(6)
            ->get()
            ->map(fn ($row) => [
                'label' => ucfirst(str_replace('_', ' ', $row->label)),
                'value' => (int) $row->value,
            ])
            ->toArray();
    }

    private function monthlyRevenue(): array
    {
        $dateColumn = Schema::hasColumn('booking_payments', 'payment_date')
            ? 'payment_date'
            : 'created_at';

        return BookingPayment::query()
            ->selectRaw("DATE_FORMAT({$dateColumn}, '%Y-%m') as label")
            ->selectRaw('SUM(amount) as value')
            ->whereIn('status', [
                'received',
                'verified',
            ])
            ->whereDate($dateColumn, '>=', now()->subMonths(5)->startOfMonth()->toDateString())
            ->groupBy('label')
            ->orderBy('label')
            ->get()
            ->map(fn ($row) => [
                'label' => $row->label,
                'value' => round((float) $row->value, 2),
            ])
            ->toArray();
    }

    private function popularPackagesChart(): array
    {
        if (! Schema::hasColumn('tour_bookings', 'tour_package_id')) {
            return [];
        }

        return TourPackage::query()
            ->select(['tour_packages.id', 'tour_packages.title'])
            ->withCount('tourBookings')
            ->orderByDesc('tour_bookings_count')
            ->limit(6)
            ->get()
            ->map(fn (TourPackage $package) => [
                'label' => $package->title,
                'value' => (int) $package->tour_bookings_count,
            ])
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

            'adults' => $this->bookingValue($booking, [
                'adults',
                'adult_count',
            ], 0),

            'children' => $this->bookingValue($booking, [
                'children',
                'child_count',
            ], 0),

            'status' => $this->bookingValue($booking, [
                'status',
            ], 'unknown'),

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
}
