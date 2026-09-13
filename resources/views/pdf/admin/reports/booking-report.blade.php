<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Booking Report</title>

    <style>
        body {
            font-family: DejaVu Sans, sans-serif;
            color: #111827;
            font-size: 10px;
            line-height: 1.35;
        }

        .header {
            border-bottom: 2px solid #111827;
            padding-bottom: 12px;
            margin-bottom: 18px;
        }

        .title {
            font-size: 24px;
            font-weight: bold;
        }

        .muted {
            color: #6b7280;
        }

        .summary {
            width: 100%;
            margin-bottom: 18px;
            border-collapse: collapse;
        }

        .summary td {
            border: 1px solid #e5e7eb;
            padding: 8px;
            vertical-align: top;
        }

        .summary-label {
            font-size: 9px;
            color: #6b7280;
            text-transform: uppercase;
            font-weight: bold;
        }

        .summary-value {
            font-size: 15px;
            font-weight: bold;
            margin-top: 3px;
        }

        table.report {
            width: 100%;
            border-collapse: collapse;
        }

        table.report th {
            background: #f3f4f6;
            border: 1px solid #e5e7eb;
            padding: 6px;
            font-size: 9px;
            text-align: left;
        }

        table.report td {
            border: 1px solid #e5e7eb;
            padding: 6px;
            font-size: 9px;
            vertical-align: top;
        }

        .right {
            text-align: right;
        }

        .badge {
            display: inline-block;
            padding: 2px 5px;
            border-radius: 999px;
            background: #ecfdf5;
            color: #047857;
            font-size: 8px;
            font-weight: bold;
            text-transform: uppercase;
        }

        .footer {
            margin-top: 16px;
            border-top: 1px solid #e5e7eb;
            padding-top: 8px;
            font-size: 9px;
            color: #6b7280;
        }
    </style>
</head>

<body>
    <div class="header">
        <div class="title">Booking Report</div>
        <div class="muted">
            Generated at {{ $generatedAt->format('Y-m-d H:i') }}
        </div>

        <div class="muted">
            Filters:
            Search: {{ $filters['search'] ?? 'All' }},
            Booking Status: {{ $filters['booking_status'] ?? 'All' }},
            Payment Status: {{ $filters['payment_status'] ?? 'All' }},
            Date From: {{ $filters['date_from'] ?? 'All' }},
            Date To: {{ $filters['date_to'] ?? 'All' }}
        </div>
    </div>

    <table class="summary">
        <tr>
            <td>
                <div class="summary-label">Total Bookings</div>
                <div class="summary-value">{{ $summary['total_bookings'] }}</div>
            </td>
            <td>
                <div class="summary-label">Confirmed</div>
                <div class="summary-value">{{ $summary['confirmed_bookings'] }}</div>
            </td>
            <td>
                <div class="summary-label">Pending</div>
                <div class="summary-value">{{ $summary['pending_bookings'] }}</div>
            </td>
            <td>
                <div class="summary-label">Cancelled</div>
                <div class="summary-value">{{ $summary['cancelled_bookings'] }}</div>
            </td>
        </tr>

        <tr>
            <td>
                <div class="summary-label">Estimated Total</div>
                <div class="summary-value">{{ number_format($summary['estimated_total'], 2) }}</div>
            </td>
            <td>
                <div class="summary-label">Original Total</div>
                <div class="summary-value">{{ number_format($summary['original_total'], 2) }}</div>
            </td>
            <td>
                <div class="summary-label">Promo Discount</div>
                <div class="summary-value">{{ number_format($summary['promo_discount_total'], 2) }}</div>
            </td>
            <td>
                <div class="summary-label">Final Total</div>
                <div class="summary-value">{{ number_format($summary['final_total'], 2) }}</div>
            </td>
        </tr>
    </table>

    <table class="report">
        <thead>
            <tr>
                <th>Reference</th>
                <th>Customer</th>
                <th>Package</th>
                <th>Travel Dates</th>
                <th>Guests</th>
                <th>Status</th>
                <th>Payment</th>
                <th class="right">Estimated</th>
                <th class="right">Discount</th>
                <th class="right">Final</th>
                <th>Promo</th>
            </tr>
        </thead>

        <tbody>
            @forelse($bookings as $booking)
                <tr>
                    <td>{{ $booking->uuid }}</td>
                    <td>
                        <strong>{{ $booking->customer_name }}</strong><br>
                        {{ $booking->email }}<br>
                        {{ $booking->phone }}
                    </td>
                    <td>{{ $booking->tourPackage?->title ?? '-' }}</td>
                    <td>
                        {{ optional($booking->travel_start_date)->format('Y-m-d') ?: $booking->travel_start_date }}
                        <br>
                        {{ optional($booking->travel_end_date)->format('Y-m-d') ?: $booking->travel_end_date }}
                    </td>
                    <td>
                        Adults: {{ $booking->adults ?? 0 }}<br>
                        Children: {{ $booking->children ?? 0 }}
                    </td>
                    <td>
                        <span class="badge">{{ $booking->booking_status }}</span>
                    </td>
                    <td>{{ $booking->payment_status }}</td>
                    <td class="right">
                        {{ number_format((float) ($booking->estimated_total ?? 0), 2) }}
                    </td>
                    <td class="right">
                        {{ number_format((float) ($booking->promo_discount_amount ?? 0), 2) }}
                    </td>
                    <td class="right">
                        {{ number_format((float) ($booking->final_price_after_discount ?? $booking->estimated_total ?? 0), 2) }}
                    </td>
                    <td>{{ $booking->promo_code ?: '-' }}</td>
                </tr>
            @empty
                <tr>
                    <td colspan="11" style="text-align: center; padding: 18px;">
                        No bookings found for selected filters.
                    </td>
                </tr>
            @endforelse
        </tbody>
    </table>

    <div class="footer">
        This report was generated by {{ config('app.name', 'Friendly Tours') }}.
    </div>
</body>
</html>
