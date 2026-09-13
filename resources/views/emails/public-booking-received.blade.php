<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Booking Request Received</title>
</head>
<body style="margin: 0; padding: 0; background: #f8fafc; font-family: Arial, sans-serif;">
    <table
        role="presentation"
        width="100%"
        cellpadding="0"
        cellspacing="0"
        style="background: #f8fafc; padding: 24px;"
    >
        <tr>
            <td align="center">
                <table
                    role="presentation"
                    width="100%"
                    cellpadding="0"
                    cellspacing="0"
                    style="max-width: 680px; background: #ffffff; border-radius: 18px; overflow: hidden; border: 1px solid #e2e8f0;"
                >
                    <tr>
                        <td style="background: #0f766e; color: #ffffff; padding: 24px;">
                            <h1 style="margin: 0; font-size: 22px; line-height: 1.4;">
                                Friendly Tours
                            </h1>

                            <p style="margin: 6px 0 0; font-size: 14px; opacity: .9;">
                                Booking Request Received
                            </p>
                        </td>
                    </tr>

                    <tr>
                        <td style="padding: 28px; color: #0f172a; font-size: 15px; line-height: 1.8;">
                            <p style="margin-top: 0;">
                                Hello {{ $customerName }},
                            </p>

                            <p>
                                Thank you for submitting your booking request for
                                <strong>{{ $packageTitle }}</strong>.
                                Our team has received your request and will contact you soon
                                to confirm availability, pricing and next steps.
                            </p>

                            <p>
                                <strong>Package:</strong> {{ $packageTitle }}
                            </p>

                            <p style="margin-top: 24px; font-size: 13px; color: #64748b;">
                                Feedback link for after your tour:<br>

                                <a
                                    href="{{ $feedbackUrl }}"
                                    style="color: #0f766e;"
                                >
                                    {{ $feedbackUrl }}
                                </a>
                            </p>

                            <p>
                                Thank you,<br>
                                <strong>Friendly Tours Team</strong>
                            </p>
                        </td>
                    </tr>

                    <tr>
                        <td style="background: #f1f5f9; padding: 18px 28px; color: #64748b; font-size: 12px; line-height: 1.6;">
                            This is an automated email confirming that we received your booking request.
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
