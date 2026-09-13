<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Quote Request Received</title>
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
                        <h1
                            style="
                                margin:0;
                                font-size:22px;
                                line-height:1.4;
                            "
                        >
                            Friendly Tours
                        </h1>

                        <p
                            style="
                                margin:6px 0 0;
                                font-size:14px;
                                opacity:.9;
                            "
                        >
                            Quote Request Received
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
                            Hello {{ $quoteRequest->customer_name }},
                        </p>

                        <p>
                            Thank you for requesting a quote from Friendly Tours.
                            We have received your request
                            @if($packageTitle)
                                for <strong>{{ $packageTitle }}</strong>
                            @endif
                            and our team will contact you soon.
                        </p>

                        <div
                            style="
                                margin:24px 0;
                                padding:18px;
                                background:#f8fafc;
                                border-radius:14px;
                            "
                        >
                            <p style="margin:0 0 8px;">
                                <strong>Package:</strong>
                                {{ $packageTitle }}
                            </p>

                            @if($quoteRequest->travel_date)
                                <p style="margin:0 0 8px;">
                                    <strong>Travel Date:</strong>
                                    {{ $quoteRequest->travel_date->format('d M Y') }}
                                </p>
                            @endif

                            <p style="margin:0 0 8px;">
                                <strong>Adults:</strong>
                                {{ $quoteRequest->adults }}
                            </p>

                            <p style="margin:0;">
                                <strong>Children:</strong>
                                {{ $quoteRequest->children ?? 0 }}
                            </p>
                        </div>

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
                            line-height:1.6;
                        "
                    >
                        This is an automated email confirming that we received your quote request.
                    </td>
                </tr>
            </table>

        </td>
    </tr>
</table>

</body>
</html>
