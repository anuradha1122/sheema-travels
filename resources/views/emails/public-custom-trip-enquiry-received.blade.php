<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Custom Trip Enquiry Received</title>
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
                    max-width:680px;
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
                            padding:24px;
                        "
                    >
                        <h1 style="margin:0; font-size:22px;">
                            Friendly Tours
                        </h1>

                        <p style="margin:6px 0 0; font-size:14px; opacity:.9;">
                            Custom Trip Enquiry Received
                        </p>
                    </td>
                </tr>

                <tr>
                    <td
                        style="
                            padding:28px;
                            color:#0f172a;
                            font-size:15px;
                            line-height:1.8;
                        "
                    >
                        <p style="margin-top:0;">
                            Hello {{ $enquiry->customer_name }},
                        </p>

                        <p>
                            Thank you for sharing your Sri Lanka travel plans with Friendly Tours.
                            Our travel team has received your custom trip enquiry and will review
                            your preferences carefully.
                        </p>

                        <div
                            style="
                                margin:24px 0;
                                padding:18px;
                                background:#f8fafc;
                                border-radius:14px;
                            "
                        >
                            @if($enquiry->travel_start_date)
                                <p style="margin:0 0 8px;">
                                    <strong>Travel Start:</strong>
                                    {{ $enquiry->travel_start_date->format('d M Y') }}
                                </p>
                            @endif

                            @if($enquiry->travel_end_date)
                                <p style="margin:0 0 8px;">
                                    <strong>Travel End:</strong>
                                    {{ $enquiry->travel_end_date->format('d M Y') }}
                                </p>
                            @endif

                            <p style="margin:0 0 8px;">
                                <strong>Adults:</strong>
                                {{ $enquiry->adults ?? 1 }}
                            </p>

                            <p style="margin:0;">
                                <strong>Children:</strong>
                                {{ $enquiry->children ?? 0 }}
                            </p>
                        </div>

                        <p>
                            We will contact you soon with the next steps for creating
                            your personalized itinerary and quotation.
                        </p>

                        <p>
                            Thank you,<br>
                            <strong>Friendly Tours Team</strong>
                        </p>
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
                        This is an automated confirmation that we received your custom trip enquiry.
                    </td>
                </tr>
            </table>

        </td>
    </tr>
</table>

</body>
</html>
