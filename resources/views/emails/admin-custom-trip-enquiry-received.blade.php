<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>New Custom Trip Enquiry</title>
</head>

<body style="margin:0; padding:0; background:#f8fafc; font-family:Arial,sans-serif;">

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

                        <h1 style="margin:8px 0 0; font-size:24px;">
                            New Custom Trip Enquiry
                        </h1>
                    </td>
                </tr>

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
                            A new custom trip enquiry has been submitted through the website.
                        </p>

                        <h2 style="margin:26px 0 12px; font-size:17px; color:#0f766e;">
                            Customer Details
                        </h2>

                        <table
                            width="100%"
                            cellpadding="8"
                            cellspacing="0"
                            style="border-collapse:collapse; background:#f8fafc;"
                        >
                            <tr>
                                <td width="35%" style="font-weight:bold;">
                                    Name
                                </td>
                                <td>
                                    {{ $enquiry->customer_name ?: '—' }}
                                </td>
                            </tr>

                            <tr>
                                <td style="font-weight:bold;">
                                    Email
                                </td>

                                <td>
                                    @if($enquiry->email)
                                        <a
                                            href="mailto:{{ $enquiry->email }}"
                                            style="color:#0f766e;"
                                        >
                                            {{ $enquiry->email }}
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
                                    {{ $enquiry->phone ?: '—' }}
                                </td>
                            </tr>

                            <tr>
                                <td style="font-weight:bold;">
                                    Country
                                </td>

                                <td>
                                    {{ $enquiry->country ?: '—' }}
                                </td>
                            </tr>
                        </table>

                        <h2 style="margin:28px 0 12px; font-size:17px; color:#0f766e;">
                            Travel Details
                        </h2>

                        <table
                            width="100%"
                            cellpadding="8"
                            cellspacing="0"
                            style="border-collapse:collapse; background:#f8fafc;"
                        >
                            <tr>
                                <td width="35%" style="font-weight:bold;">
                                    Travel Start
                                </td>

                                <td>
                                    {{ $enquiry->travel_start_date?->format('d M Y') ?: '—' }}
                                </td>
                            </tr>

                            <tr>
                                <td style="font-weight:bold;">
                                    Travel End
                                </td>

                                <td>
                                    {{ $enquiry->travel_end_date?->format('d M Y') ?: '—' }}
                                </td>
                            </tr>

                            <tr>
                                <td style="font-weight:bold;">
                                    Adults
                                </td>

                                <td>
                                    {{ $enquiry->adults ?? 0 }}
                                </td>
                            </tr>

                            <tr>
                                <td style="font-weight:bold;">
                                    Children
                                </td>

                                <td>
                                    {{ $enquiry->children ?? 0 }}
                                </td>
                            </tr>
                        </table>

                        <h2 style="margin:28px 0 12px; font-size:17px; color:#0f766e;">
                            Trip Preferences
                        </h2>

                        <table
                            width="100%"
                            cellpadding="8"
                            cellspacing="0"
                            style="border-collapse:collapse; background:#f8fafc;"
                        >
                            <tr>
                                <td width="35%" style="font-weight:bold;">
                                    Preferred Destinations
                                </td>

                                <td>
                                    @if(is_array($enquiry->preferred_destinations))
                                        {{ implode(', ', $enquiry->preferred_destinations) }}
                                    @else
                                        {{ $enquiry->preferred_destinations ?: '—' }}
                                    @endif
                                </td>
                            </tr>

                            <tr>
                                <td style="font-weight:bold;">
                                    Budget Range
                                </td>

                                <td>
                                    {{ $enquiry->budget_range ?: '—' }}
                                </td>
                            </tr>

                            <tr>
                                <td style="font-weight:bold;">
                                    Accommodation
                                </td>

                                <td>
                                    {{ $enquiry->accommodation_type ?: '—' }}
                                </td>
                            </tr>

                            <tr>
                                <td style="font-weight:bold;">
                                    Travel Style
                                </td>

                                <td>
                                    {{ $enquiry->travel_style ?: '—' }}
                                </td>
                            </tr>
                        </table>

                        @if($enquiry->message)
                            <h2 style="margin:28px 0 12px; font-size:17px; color:#0f766e;">
                                Special Requirements / Message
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
                                {!! nl2br(e($enquiry->message)) !!}
                            </div>
                        @endif

                        <h2 style="margin:28px 0 12px; font-size:17px; color:#0f766e;">
                            Enquiry Information
                        </h2>

                        <table
                            width="100%"
                            cellpadding="8"
                            cellspacing="0"
                            style="border-collapse:collapse; background:#f8fafc;"
                        >
                            <tr>
                                <td width="35%" style="font-weight:bold;">
                                    Reference
                                </td>

                                <td style="word-break:break-all;">
                                    {{ $enquiry->uuid }}
                                </td>
                            </tr>

                            <tr>
                                <td style="font-weight:bold;">
                                    Status
                                </td>

                                <td>
                                    {{ ucfirst($enquiry->status ?? 'new') }}
                                </td>
                            </tr>

                            <tr>
                                <td style="font-weight:bold;">
                                    Submitted
                                </td>

                                <td>
                                    {{ $enquiry->created_at?->format('d M Y h:i A') ?: '—' }}
                                </td>
                            </tr>
                        </table>

                        <div style="margin-top:30px; text-align:center;">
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
                                View Custom Trip Enquiry
                            </a>
                        </div>
                    </td>
                </tr>

                <tr>
                    <td
                        style="
                            background:#f1f5f9;
                            padding:18px 28px;
                            color:#64748b;
                            font-size:12px;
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
