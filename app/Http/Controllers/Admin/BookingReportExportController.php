<?php

namespace App\Http\Controllers\Admin;

use App\Exports\Admin\BookingReportExport;
use App\Http\Controllers\Controller;
use App\Models\TourBooking;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Maatwebsite\Excel\Facades\Excel;
use Symfony\Component\HttpFoundation\BinaryFileResponse;
use Symfony\Component\HttpFoundation\Response as SymfonyResponse;

class BookingReportExportController extends Controller
{
    public function excel(Request $request): BinaryFileResponse
    {
        abort_unless($request->user()->can('export booking reports'), 403);

        $filters = $this->validatedFilters($request);

        $fileName = 'booking-report-' . now()->format('Y-m-d-His') . '.xlsx';

        return Excel::download(
            new BookingReportExport($filters),
            $fileName
        );
    }

    public function pdf(Request $request): SymfonyResponse
    {
        abort_unless($request->user()->can('export booking reports'), 403);

        $filters = $this->validatedFilters($request);

        $bookings = $this->bookingQuery($filters)
            ->latest()
            ->get();

        $summary = [
            'total_bookings' => $bookings->count(),
            'confirmed_bookings' => $bookings->where('booking_status', TourBooking::STATUS_CONFIRMED)->count(),
            'cancelled_bookings' => $bookings->where('booking_status', TourBooking::STATUS_CANCELLED)->count(),
            'pending_bookings' => $bookings->where('booking_status', TourBooking::STATUS_PENDING)->count(),

            'estimated_total' => $bookings->sum(fn ($booking) => (float) ($booking->estimated_total ?? 0)),
            'original_total' => $bookings->sum(fn ($booking) => (float) ($booking->original_price ?? 0)),
            'promo_discount_total' => $bookings->sum(fn ($booking) => (float) ($booking->promo_discount_amount ?? 0)),
            'final_total' => $bookings->sum(fn ($booking) => (float) ($booking->final_price_after_discount ?? $booking->estimated_total ?? 0)),
        ];

        $pdf = Pdf::loadView('pdf.admin.reports.booking-report', [
            'bookings' => $bookings,
            'summary' => $summary,
            'filters' => $filters,
            'generatedAt' => now(),
        ])->setPaper('a4', 'landscape');

        return $pdf->download('booking-report-' . now()->format('Y-m-d-His') . '.pdf');
    }

    private function validatedFilters(Request $request): array
    {
        return $request->validate([
            'search' => ['nullable', 'string', 'max:255'],
            'booking_status' => ['nullable', 'string', 'max:100'],
            'payment_status' => ['nullable', 'string', 'max:100'],
            'tour_package_id' => ['nullable', 'integer', 'exists:tour_packages,id'],
            'date_from' => ['nullable', 'date'],
            'date_to' => ['nullable', 'date'],
        ]);
    }

    private function bookingQuery(array $filters): Builder
    {
        return TourBooking::query()
            ->with([
                'tourPackage:id,title',
                'offer:id,title,promo_code',
            ])
            ->when($filters['search'] ?? null, function (Builder $query, string $search) {
                $query->where(function (Builder $searchQuery) use ($search) {
                    $searchQuery
                        ->where('customer_name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%")
                        ->orWhere('phone', 'like', "%{$search}%")
                        ->orWhere('country', 'like', "%{$search}%")
                        ->orWhere('uuid', 'like', "%{$search}%")
                        ->orWhere('promo_code', 'like', "%{$search}%");
                });
            })
            ->when(
                $filters['booking_status'] ?? null,
                fn (Builder $query, string $status) => $query->where('booking_status', $status)
            )
            ->when(
                $filters['payment_status'] ?? null,
                fn (Builder $query, string $status) => $query->where('payment_status', $status)
            )
            ->when(
                $filters['tour_package_id'] ?? null,
                fn (Builder $query, int|string $packageId) => $query->where('tour_package_id', $packageId)
            )
            ->when(
                $filters['date_from'] ?? null,
                fn (Builder $query, string $dateFrom) => $query->whereDate('travel_start_date', '>=', $dateFrom)
            )
            ->when(
                $filters['date_to'] ?? null,
                fn (Builder $query, string $dateTo) => $query->whereDate('travel_start_date', '<=', $dateTo)
            );
    }
}
