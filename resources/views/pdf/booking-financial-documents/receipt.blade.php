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
            border-bottom: 2px solid #047857;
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
            color: #047857;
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
            border: 1px solid #d1fae5;
            background: #ecfdf5;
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
            background: #ecfdf5;
            text-align: left;
            padding: 10px;
            border-bottom: 1px solid #d1fae5;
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

        .paid {
            color: #047857;
            font-size: 20px;
            font-weight: bold;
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
            <div class="muted">Sri Lanka Tour Booking Receipt</div>
        </div>

        <div class="col title">
            RECEIPT
        </div>
    </div>

    <div class="row">
        <div class="col">
            <div class="box">
                <div class="section-title">Received From</div>
                <div><strong>{{ $document->customer_name ?: 'Customer' }}</strong></div>
                <div>{{ $document->customer_email ?: '-' }}</div>
                <div>{{ $document->customer_phone ?: '-' }}</div>
            </div>
        </div>

        <div class="col">
            <div class="box">
                <div><strong>Receipt No:</strong> {{ $document->document_number }}</div>
                <div><strong>Issue Date:</strong> {{ optional($document->issue_date)->format('Y-m-d') }}</div>
                <div><strong>Booking Ref:</strong> {{ $booking->uuid }}</div>
                <div><strong>Payment ID:</strong> {{ $document->booking_payment_id ?: '-' }}</div>
            </div>
        </div>
    </div>

    <div class="box">
        <div class="section-title">Payment Summary</div>
        <div class="paid">
            Paid: {{ $document->currency }} {{ number_format((float) $document->paid_amount, 2) }}
        </div>
        <div style="margin-top: 8px;">
            <strong>Package:</strong> {{ $package->title ?? 'Tour Package' }}
        </div>
        <div>
            <strong>Travel Dates:</strong>
            {{ optional($booking->travel_start_date)->format('Y-m-d') ?: ($booking->travel_start_date ?? '-') }}
            @if($booking->travel_end_date)
                to {{ optional($booking->travel_end_date)->format('Y-m-d') ?: $booking->travel_end_date }}
            @endif
        </div>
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
                <td>Final Booking Amount</td>
                <td class="right">{{ $document->currency }} {{ number_format((float) $document->final_amount, 2) }}</td>
            </tr>

            <tr>
                <td>Paid Amount</td>
                <td class="right">{{ $document->currency }} {{ number_format((float) $document->paid_amount, 2) }}</td>
            </tr>

            <tr>
                <td class="total">Remaining Balance</td>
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
        This receipt was generated by {{ config('app.name', 'Friendly Tours') }}.
        Please keep this document for your booking records.
    </div>
</body>
</html>
