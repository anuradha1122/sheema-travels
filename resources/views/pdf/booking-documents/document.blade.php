<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>{{ $document->title ?? 'Booking Document' }}</title>

    <style>
        @page {
            margin: 32px 36px;
        }

        body {
            font-family: DejaVu Sans, sans-serif;
            font-size: 12px;
            color: #111827;
            line-height: 1.55;
        }

        .header {
            border-bottom: 2px solid #111827;
            padding-bottom: 14px;
            margin-bottom: 22px;
        }

        .company-row {
            width: 100%;
        }

        .company-left {
            width: 65%;
            vertical-align: top;
        }

        .company-right {
            width: 35%;
            text-align: right;
            vertical-align: top;
        }

        .company-name {
            font-size: 24px;
            font-weight: bold;
            color: #111827;
            margin-bottom: 4px;
        }

        .muted {
            color: #6b7280;
        }

        .document-title {
            font-size: 20px;
            font-weight: bold;
            color: #111827;
            margin: 0;
        }

        .badge {
            display: inline-block;
            padding: 4px 8px;
            background: #eef2ff;
            color: #3730a3;
            border-radius: 999px;
            font-size: 10px;
            font-weight: bold;
            text-transform: uppercase;
        }

        .section {
            margin-bottom: 18px;
        }

        .section-title {
            font-size: 13px;
            font-weight: bold;
            text-transform: uppercase;
            color: #111827;
            border-bottom: 1px solid #e5e7eb;
            padding-bottom: 6px;
            margin-bottom: 8px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
        }

        .info-table td {
            padding: 5px 0;
            vertical-align: top;
        }

        .info-table .label {
            width: 34%;
            color: #6b7280;
            font-weight: bold;
        }

        .box {
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            padding: 12px;
            background: #f9fafb;
        }

        .grid-table td {
            width: 50%;
            vertical-align: top;
            padding-right: 14px;
        }

        .content {
            white-space: pre-line;
        }

        .footer {
            position: fixed;
            bottom: -12px;
            left: 0;
            right: 0;
            border-top: 1px solid #e5e7eb;
            padding-top: 8px;
            font-size: 10px;
            color: #6b7280;
            text-align: center;
        }

        .small {
            font-size: 10px;
        }
    </style>
</head>
<body>
    <div class="header">
        <table class="company-row">
            <tr>
                <td class="company-left">
                    <div class="company-name">
                        {{ $company['name'] ?? config('app.name') }}
                    </div>

                    @if(!empty($company['address']))
                        <div class="muted">{{ $company['address'] }}</div>
                    @endif

                    <div class="muted">
                        @if(!empty($company['phone']))
                            Phone: {{ $company['phone'] }}
                        @endif

                        @if(!empty($company['email']))
                            @if(!empty($company['phone'])) | @endif
                            Email: {{ $company['email'] }}
                        @endif
                    </div>

                    @if(!empty($company['website']))
                        <div class="muted">Website: {{ $company['website'] }}</div>
                    @endif
                </td>

                <td class="company-right">
                    <p class="document-title">
                        {{ $document->title ?? 'Booking Document' }}
                    </p>

                    <div style="margin-top: 8px;">
                        <span class="badge">
                            {{ str_replace('_', ' ', $document->document_type ?? 'document') }}
                        </span>
                    </div>

                    <div class="small muted" style="margin-top: 10px;">
                        Status: {{ ucfirst($document->status ?? 'draft') }}
                    </div>
                </td>
            </tr>
        </table>
    </div>

    <div class="section">
        <table class="grid-table">
            <tr>
                <td>
                    <div class="section-title">Document Details</div>
                    <table class="info-table">
                        <tr>
                            <td class="label">Document No.</td>
                            <td>{{ $document->document_number ?? '-' }}</td>
                        </tr>
                        <tr>
                            <td class="label">Issue Date</td>
                            <td>{{ optional($document->issue_date)->format('Y-m-d') ?? '-' }}</td>
                        </tr>
                        <tr>
                            <td class="label">Valid From</td>
                            <td>{{ optional($document->valid_from)->format('Y-m-d') ?? '-' }}</td>
                        </tr>
                        <tr>
                            <td class="label">Valid Until</td>
                            <td>{{ optional($document->valid_until)->format('Y-m-d') ?? '-' }}</td>
                        </tr>
                        <tr>
                            <td class="label">Issued By</td>
                            <td>{{ $document->issuedBy?->name ?? '-' }}</td>
                        </tr>
                    </table>
                </td>

                <td>
                    <div class="section-title">Customer Details</div>
                    <table class="info-table">
                        <tr>
                            <td class="label">Name</td>
                            <td>{{ $customer['name'] ?? '-' }}</td>
                        </tr>
                        <tr>
                            <td class="label">Email</td>
                            <td>{{ $customer['email'] ?? '-' }}</td>
                        </tr>
                        <tr>
                            <td class="label">Phone</td>
                            <td>{{ $customer['phone'] ?? '-' }}</td>
                        </tr>
                        <tr>
                            <td class="label">Country</td>
                            <td>{{ $customer['country'] ?? '-' }}</td>
                        </tr>
                        <tr>
                            <td class="label">Travellers</td>
                            <td>
                                Adults: {{ $customer['adults'] ?? 0 }},
                                Children: {{ $customer['children'] ?? 0 }}
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </div>

    @if($tourPackage)
        <div class="section">
            <div class="section-title">Tour Package</div>
            <div class="box">
                <table class="info-table">
                    <tr>
                        <td class="label">Package</td>
                        <td>{{ $tourPackage->title ?? '-' }}</td>
                    </tr>
                    <tr>
                        <td class="label">Duration</td>
                        <td>
                            {{ $tourPackage->duration_days ?? '-' }} days
                            @if(!empty($tourPackage->duration_nights))
                                / {{ $tourPackage->duration_nights }} nights
                            @endif
                        </td>
                    </tr>
                    <tr>
                        <td class="label">Starting Price</td>
                        <td>
                            {{ $tourPackage->currency ?? 'USD' }}
                            {{ number_format((float) ($tourPackage->starting_price ?? 0), 2) }}
                        </td>
                    </tr>
                </table>
            </div>
        </div>
    @endif

    @if($bookingPlan)
        <div class="section">
            <div class="section-title">Booking Plan Summary</div>
            <div class="box">
                <table class="info-table">
                    <tr>
                        <td class="label">Status</td>
                        <td>{{ ucfirst($bookingPlan->status ?? '-') }}</td>
                    </tr>
                    <tr>
                        <td class="label">Pickup Date</td>
                        <td>{{ optional($bookingPlan->pickup_date)->format('Y-m-d') ?? '-' }}</td>
                    </tr>
                    <tr>
                        <td class="label">Pickup Time</td>
                        <td>{{ $bookingPlan->pickup_time ?? '-' }}</td>
                    </tr>
                    <tr>
                        <td class="label">Pickup Location</td>
                        <td>{{ $bookingPlan->pickup_location ?? '-' }}</td>
                    </tr>
                    <tr>
                        <td class="label">Dropoff Location</td>
                        <td>{{ $bookingPlan->dropoff_location ?? '-' }}</td>
                    </tr>
                    <tr>
                        <td class="label">Final Price</td>
                        <td>{{ $bookingPlan->currency ?? 'USD' }} {{ number_format((float) ($bookingPlan->final_price ?? 0), 2) }}</td>
                    </tr>
                    <tr>
                        <td class="label">Deposit</td>
                        <td>{{ $bookingPlan->currency ?? 'USD' }} {{ number_format((float) ($bookingPlan->deposit_amount ?? 0), 2) }}</td>
                    </tr>
                    <tr>
                        <td class="label">Balance</td>
                        <td>{{ $bookingPlan->currency ?? 'USD' }} {{ number_format((float) ($bookingPlan->balance_amount ?? 0), 2) }}</td>
                    </tr>
                </table>
            </div>
        </div>
    @endif

    @if($bookingPayment)
        <div class="section">
            <div class="section-title">Payment Summary</div>
            <div class="box">
                <table class="info-table">
                    <tr>
                        <td class="label">Payment Type</td>
                        <td>{{ str_replace('_', ' ', $bookingPayment->payment_type ?? '-') }}</td>
                    </tr>
                    <tr>
                        <td class="label">Status</td>
                        <td>{{ ucfirst($bookingPayment->status ?? '-') }}</td>
                    </tr>
                    <tr>
                        <td class="label">Amount</td>
                        <td>{{ $bookingPayment->currency ?? 'USD' }} {{ number_format((float) ($bookingPayment->amount ?? 0), 2) }}</td>
                    </tr>
                    <tr>
                        <td class="label">Payment Date</td>
                        <td>{{ optional($bookingPayment->payment_date)->format('Y-m-d') ?? '-' }}</td>
                    </tr>
                    <tr>
                        <td class="label">Method</td>
                        <td>{{ str_replace('_', ' ', $bookingPayment->payment_method ?? '-') }}</td>
                    </tr>
                    <tr>
                        <td class="label">Reference</td>
                        <td>{{ $bookingPayment->transaction_reference ?? '-' }}</td>
                    </tr>
                </table>
            </div>
        </div>
    @endif

    <div class="section">
        <div class="section-title">Document Content</div>
        <div class="box content">
            {!! nl2br(e($document->document_content ?? '')) !!}
        </div>
    </div>

    @if(!empty($document->customer_visible_note))
        <div class="section">
            <div class="section-title">Customer Note</div>
            <div class="box content">
                {!! nl2br(e($document->customer_visible_note)) !!}
            </div>
        </div>
    @endif

    <div class="footer">
        Generated by {{ $company['name'] ?? config('app.name') }}.
        This document is system-generated and valid only for the booking/document details shown above.
    </div>
</body>
</html>
