<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>{{ $document->document_number }}</title>

    <style>
        body {
            font-family: DejaVu Sans, sans-serif;
            color: #111827;
            font-size: 12px;
            line-height: 1.5;
        }

        .header {
            border-bottom: 2px solid #111827;
            padding-bottom: 18px;
            margin-bottom: 24px;
        }

        .company {
            font-size: 24px;
            font-weight: bold;
        }

        .muted {
            color: #6b7280;
        }

        .title {
            font-size: 28px;
            font-weight: bold;
            text-align: right;
        }

        .row {
            width: 100%;
            display: table;
        }

        .col {
            display: table-cell;
            vertical-align: top;
            width: 50%;
        }

        .box {
            border: 1px solid #e5e7eb;
            padding: 14px;
            border-radius: 8px;
            margin-bottom: 16px;
        }

        .section-title {
            font-weight: bold;
            font-size: 14px;
            margin-bottom: 8px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 14px;
        }

        th {
            background: #f3f4f6;
            text-align: left;
            padding: 10px;
            border-bottom: 1px solid #e5e7eb;
        }

        td {
            padding: 10px;
            border-bottom: 1px solid #e5e7eb;
        }

        .right {
            text-align: right;
        }

        .total {
            font-size: 15px;
            font-weight: bold;
        }

        .badge {
            display: inline-block;
            background: #ecfdf5;
            color: #047857;
            padding: 4px 8px;
            border-radius: 999px;
            font-weight: bold;
            font-size: 11px;
        }

        .footer {
            margin-top: 36px;
            padding-top: 12px;
            border-top: 1px solid #e5e7eb;
            color: #6b7280;
            font-size: 11px;
        }
    </style>
</head>
<body>
    <div class="header row">
        <div class="col">
            <div class="company">{{ config('app.name', 'Friendly Tours') }}</div>
            <div class="muted">Sri Lanka Tour Booking Invoice</div>
        </div>

        <div class="col title">
            INVOICE
        </div>
    </div>

    <div class="row">
        <div class="col">
            <div class="box">
                <div class="section-title">Bill To</div>
                <div><strong>{{ $document->customer_name ?: 'Customer' }}</strong></div>
                <div>{{ $document->customer_email ?: '-' }}</div>
                <div>{{ $document->customer_phone ?: '-' }}</div>
            </div>
        </div>

        <div class="col">
            <div class="box">
                <div><strong>Invoice No:</strong> {{ $document->document_number }}</div>
                <div><strong>Issue Date:</strong> {{ optional($document->issue_date)->format('Y-m-d') }}</div>
                <div><strong>Due Date:</strong> {{ optional($document->due_date)->format('Y-m-d') ?: '-' }}</div>
                <div><strong>Booking Ref:</strong> {{ $booking->uuid }}</div>
            </div>
        </div>
    </div>

    <div class="box">
        <div class="section-title">Booking Details</div>
        <div><strong>Package:</strong> {{ $package->title ?? 'Tour Package' }}</div>
        <div>
            <strong>Travel Dates:</strong>
            {{ optional($booking->travel_start_date)->format('Y-m-d') ?: ($booking->travel_start_date ?? '-') }}
            @if($booking->travel_end_date)
                to {{ optional($booking->travel_end_date)->format('Y-m-d') ?: $booking->travel_end_date }}
            @endif
        </div>
        <div><strong>Guests:</strong> {{ $booking->adults ?? 0 }} adults, {{ $booking->children ?? 0 }} children</div>

        @if($offer)
            <div><strong>Offer:</strong> {{ $offer->title }}</div>
        @endif

        @if($document->promo_code)
            <div><strong>Promo Code:</strong> <span class="badge">{{ $document->promo_code }}</span></div>
        @endif
    </div>

    <table>
        <thead>
            <tr>
                <th>Description</th>
                <th class="right">Amount</th>
            </tr>
        </thead>

        <tbody>
            <tr>
                <td>Original Tour Amount</td>
                <td class="right">{{ $document->currency }} {{ number_format((float) $document->original_amount, 2) }}</td>
            </tr>

            @if((float) $document->discount_amount > 0)
                <tr>
                    <td>Promo Discount {{ $document->promo_code ? '(' . $document->promo_code . ')' : '' }}</td>
                    <td class="right">- {{ $document->currency }} {{ number_format((float) $document->discount_amount, 2) }}</td>
                </tr>
            @endif

            <tr>
                <td class="total">Final Payable Amount</td>
                <td class="right total">{{ $document->currency }} {{ number_format((float) $document->final_amount, 2) }}</td>
            </tr>

            <tr>
                <td>Paid Amount</td>
                <td class="right">{{ $document->currency }} {{ number_format((float) $document->paid_amount, 2) }}</td>
            </tr>

            <tr>
                <td class="total">Balance Amount</td>
                <td class="right total">{{ $document->currency }} {{ number_format((float) $document->balance_amount, 2) }}</td>
            </tr>
        </tbody>
    </table>

    @if($document->customer_visible_note)
        <div class="box" style="margin-top: 20px;">
            <div class="section-title">Note</div>
            {{ $document->customer_visible_note }}
        </div>
    @endif

    <div class="footer">
        This invoice was generated by {{ config('app.name', 'Friendly Tours') }}.
        Please contact us if any booking or payment details are incorrect.
    </div>
</body>
</html>
