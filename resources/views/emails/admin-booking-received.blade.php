<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">

    <title>New Booking Request</title>
</head>

<body style="margin:0; padding:0; background:#f8fafc; font-family:Arial, sans-serif;">

<table
    role="presentation"
    width="100%"
    cellpadding="0"
    cellspacing="0"
    style="background:#f8fafc; padding:24px;"
>
    <tr>
        <td align="center">

            <table
                role="presentation"
                width="100%"
                cellpadding="0"
                cellspacing="0"
                style="
                    max-width:720px;
                    background:#ffffff;
                    border-radius:18px;
                    overflow:hidden;
                    border:1px solid #e2e8f0;
                "
            >

                {{-- HEADER --}}
                <tr>
                    <td
                        style="
                            background:#0f766e;
                            color:#ffffff;
                            padding:26px;
                        "
                    >
                        <p
                            style="
                                margin:0;
                                font-size:12px;
                                text-transform:uppercase;
                                letter-spacing:1.5px;
                                opacity:.85;
                            "
                        >
                            Friendly Tours
                        </p>

                        <h1
                            style="
                                margin:8px 0 0;
                                font-size:24px;
                                line-height:1.4;
                            "
                        >
                            New Tour Booking Request
                        </h1>
                    </td>
                </tr>

                {{-- BODY --}}
                <tr>
                    <td
                        style="
                            padding:28px;
                            color:#0f172a;
                            font-size:14px;
                            line-height:1.7;
                        "
                    >

                        <p style="margin-top:0;">
                            A new tour booking request has been submitted through the website.
                        </p>

                        {{-- CUSTOMER DETAILS --}}
                        <h2
                            style="
                                margin:26px 0 12px;
                                font-size:17px;
                                color:#0f766e;
                            "
                        >
                            Customer Details
                        </h2>

                        <table
                            width="100%"
                            cellpadding="8"
                            cellspacing="0"
                            style="
                                border-collapse:collapse;
                                background:#f8fafc;
                                border-radius:12px;
                            "
                        >
                            <tr>
                                <td width="35%" style="font-weight:bold;">
                                    Name
                                </td>

                                <td>
                                    {{ $booking->customer_name ?: '—' }}
                                </td>
                            </tr>

                            <tr>
                                <td style="font-weight:bold;">
                                    Email
                                </td>

                                <td>
                                    @if($booking->email)
                                        <a
                                            href="mailto:{{ $booking->email }}"
                                            style="color:#0f766e;"
                                        >
                                            {{ $booking->email }}
                                        </a>
                                    @else
                                        —
                                    @endif
                                </td>
                            </tr>

                            <tr>
                                <td style="font-weight:bold;">
                                    Phone / WhatsApp
                                </td>

                                <td>
                                    @if($booking->phone)
                                        <a
                                            href="tel:{{ $booking->phone }}"
                                            style="color:#0f766e;"
                                        >
                                            {{ $booking->phone }}
                                        </a>
                                    @else
                                        —
                                    @endif
                                </td>
                            </tr>

                            <tr>
                                <td style="font-weight:bold;">
                                    Country
                                </td>

                                <td>
                                    {{ $booking->country ?: '—' }}
                                </td>
                            </tr>
                        </table>

                        {{-- TOUR DETAILS --}}
                        <h2
                            style="
                                margin:28px 0 12px;
                                font-size:17px;
                                color:#0f766e;
                            "
                        >
                            Tour Details
                        </h2>

                        <table
                            width="100%"
                            cellpadding="8"
                            cellspacing="0"
                            style="
                                border-collapse:collapse;
                                background:#f8fafc;
                            "
                        >
                            <tr>
                                <td width="35%" style="font-weight:bold;">
                                    Package
                                </td>

                                <td>
                                    {{ $packageTitle }}
                                </td>
                            </tr>

                            <tr>
                                <td style="font-weight:bold;">
                                    Travel Start
                                </td>

                                <td>
                                    {{ $booking->travel_start_date?->format('d M Y') ?: '—' }}
                                </td>
                            </tr>

                            <tr>
                                <td style="font-weight:bold;">
                                    Travel End
                                </td>

                                <td>
                                    {{ $booking->travel_end_date?->format('d M Y') ?: '—' }}
                                </td>
                            </tr>

                            <tr>
                                <td style="font-weight:bold;">
                                    Adults
                                </td>

                                <td>
                                    {{ $booking->adults ?? 0 }}
                                </td>
                            </tr>

                            <tr>
                                <td style="font-weight:bold;">
                                    Children
                                </td>

                                <td>
                                    {{ $booking->children ?? 0 }}
                                </td>
                            </tr>

                            <tr>
                                <td style="font-weight:bold;">
                                    Room Preference
                                </td>

                                <td>
                                    {{ ucfirst($booking->room_preference ?: 'Not sure') }}
                                </td>
                            </tr>
                        </table>

                        {{-- PACKAGE OPTIONS --}}
                        <h2
                            style="
                                margin:28px 0 12px;
                                font-size:17px;
                                color:#0f766e;
                            "
                        >
                            Selected Options
                        </h2>

                        <table
                            width="100%"
                            cellpadding="8"
                            cellspacing="0"
                            style="
                                border-collapse:collapse;
                                background:#f8fafc;
                            "
                        >
                            <tr>
                                <td width="35%" style="font-weight:bold;">
                                    Hotel Comfort Level
                                </td>

                                <td>
                                    {{ $hotelOption?->title ?: '—' }}

                                    @if($hotelOption?->subtitle)
                                        <br>

                                        <span style="font-size:12px; color:#64748b;">
                                            {{ $hotelOption->subtitle }}
                                        </span>
                                    @endif
                                </td>
                            </tr>

                            <tr>
                                <td style="font-weight:bold;">
                                    Vehicle Preference
                                </td>

                                <td>
                                    {{ $vehicleOption?->title ?: '—' }}

                                    @if($vehicleOption?->subtitle)
                                        <br>

                                        <span style="font-size:12px; color:#64748b;">
                                            {{ $vehicleOption->subtitle }}
                                        </span>
                                    @endif
                                </td>
                            </tr>

                            <tr>
                                <td style="font-weight:bold;">
                                    Pickup Location
                                </td>

                                <td>
                                    {{ $booking->pickup_location ?: '—' }}
                                </td>
                            </tr>
                        </table>

                        {{-- OFFER --}}
                        @if($booking->offer)
                            <h2
                                style="
                                    margin:28px 0 12px;
                                    font-size:17px;
                                    color:#0f766e;
                                "
                            >
                                Offer
                            </h2>

                            <table
                                width="100%"
                                cellpadding="8"
                                cellspacing="0"
                                style="
                                    border-collapse:collapse;
                                    background:#f8fafc;
                                "
                            >
                                <tr>
                                    <td width="35%" style="font-weight:bold;">
                                        Offer
                                    </td>

                                    <td>
                                        {{ $booking->offer->title }}
                                    </td>
                                </tr>

                                @if($booking->offer->promo_code)
                                    <tr>
                                        <td style="font-weight:bold;">
                                            Promo Code
                                        </td>

                                        <td>
                                            {{ $booking->offer->promo_code }}
                                        </td>
                                    </tr>
                                @endif
                            </table>
                        @endif

                        {{-- SPECIAL REQUIREMENTS --}}
                        @if($booking->special_requirements)
                            <h2
                                style="
                                    margin:28px 0 12px;
                                    font-size:17px;
                                    color:#0f766e;
                                "
                            >
                                Special Requirements
                            </h2>

                            <div
                                style="
                                    background:#fffbeb;
                                    border:1px solid #fde68a;
                                    padding:16px;
                                    border-radius:12px;
                                    color:#78350f;
                                "
                            >
                                {!! nl2br(e($booking->special_requirements)) !!}
                            </div>
                        @endif

                        {{-- INTERNAL INFO --}}
                        <h2
                            style="
                                margin:28px 0 12px;
                                font-size:17px;
                                color:#0f766e;
                            "
                        >
                            Booking Information
                        </h2>

                        <table
                            width="100%"
                            cellpadding="8"
                            cellspacing="0"
                            style="
                                border-collapse:collapse;
                                background:#f8fafc;
                            "
                        >
                            <tr>
                                <td width="35%" style="font-weight:bold;">
                                    Booking Reference
                                </td>

                                <td style="word-break:break-all;">
                                    {{ $booking->uuid }}
                                </td>
                            </tr>

                            <tr>
                                <td style="font-weight:bold;">
                                    Booking Status
                                </td>

                                <td>
                                    {{ ucfirst($booking->booking_status ?: 'pending') }}
                                </td>
                            </tr>

                            <tr>
                                <td style="font-weight:bold;">
                                    Payment Status
                                </td>

                                <td>
                                    {{ ucfirst($booking->payment_status ?: 'unpaid') }}
                                </td>
                            </tr>

                            <tr>
                                <td style="font-weight:bold;">
                                    Submitted
                                </td>

                                <td>
                                    {{ $booking->created_at?->format('d M Y h:i A') ?: '—' }}
                                </td>
                            </tr>
                        </table>

                        {{-- ADMIN BUTTON --}}
                        <div
                            style="
                                margin-top:30px;
                                text-align:center;
                            "
                        >
                            <a
                                href="{{ $adminUrl }}"
                                style="
                                    display:inline-block;
                                    background:#0f766e;
                                    color:#ffffff;
                                    text-decoration:none;
                                    padding:14px 24px;
                                    border-radius:10px;
                                    font-weight:bold;
                                "
                            >
                                View Booking in Admin Panel
                            </a>
                        </div>

                    </td>
                </tr>

                {{-- FOOTER --}}
                <tr>
                    <td
                        style="
                            background:#f1f5f9;
                            padding:18px 28px;
                            color:#64748b;
                            font-size:12px;
                            line-height:1.6;
                        "
                    >
                        This is an automated internal notification from the Friendly Tours website.
                    </td>
                </tr>

            </table>

        </td>
    </tr>
</table>

</body>
</html>
