<?php

namespace App\Exports\Admin;

use App\Models\TourBooking;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;

class BookingReportExport implements FromCollection, WithHeadings, WithMapping, ShouldAutoSize
{
    public function __construct(
        private readonly array $filters = []
    ) {
    }

    public function collection(): Collection
    {
        return TourBooking::query()
            ->with([
                'tourPackage:id,title',
                'offer:id,title,promo_code',
            ])
            ->when($this->filters['search'] ?? null, function (Builder $query, string $search) {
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
                $this->filters['booking_status'] ?? null,
                fn (Builder $query, string $status) => $query->where('booking_status', $status)
            )
            ->when(
                $this->filters['payment_status'] ?? null,
                fn (Builder $query, string $status) => $query->where('payment_status', $status)
            )
            ->when(
                $this->filters['tour_package_id'] ?? null,
                fn (Builder $query, int|string $packageId) => $query->where('tour_package_id', $packageId)
            )
            ->when(
                $this->filters['date_from'] ?? null,
                fn (Builder $query, string $dateFrom) => $query->whereDate('travel_start_date', '>=', $dateFrom)
            )
            ->when(
                $this->filters['date_to'] ?? null,
                fn (Builder $query, string $dateTo) => $query->whereDate('travel_start_date', '<=', $dateTo)
            )
            ->latest()
            ->get();
    }

    public function headings(): array
    {
        return [
            'Booking UUID',
            'Customer Name',
            'Email',
            'Phone',
            'Country',
            'Tour Package',
            'Offer',
            'Travel Start Date',
            'Travel End Date',
            'Adults',
            'Children',
            'Booking Status',
            'Payment Status',
            'Estimated Total',
            'Original Price',
            'Promo Code',
            'Promo Discount',
            'Final Price After Discount',
            'Created Date',
        ];
    }

    public function map($booking): array
    {
        return [
            $booking->uuid,
            $booking->customer_name,
            $booking->email,
            $booking->phone,
            $booking->country,
            $booking->tourPackage?->title,
            $booking->offer?->title,
            $this->formatDate($booking->travel_start_date),
            $this->formatDate($booking->travel_end_date),
            $booking->adults,
            $booking->children,
            $booking->booking_status,
            $booking->payment_status,
            $this->money($booking->estimated_total),
            $this->money($booking->original_price),
            $booking->promo_code,
            $this->money($booking->promo_discount_amount),
            $this->money($booking->final_price_after_discount),
            $this->formatDateTime($booking->created_at),
        ];
    }

    private function money(mixed $value): string
    {
        return number_format((float) ($value ?? 0), 2, '.', '');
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
}
