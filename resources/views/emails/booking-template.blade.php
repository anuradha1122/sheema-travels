<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Email</title>
</head>
<body style="margin: 0; padding: 0; background: #f8fafc; font-family: Arial, sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background: #f8fafc; padding: 24px;">
        <tr>
            <td align="center">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 680px; background: #ffffff; border-radius: 18px; overflow: hidden; border: 1px solid #e2e8f0;">
                    <tr>
                        <td style="background: #0f766e; color: #ffffff; padding: 24px;">
                            <h1 style="margin: 0; font-size: 22px; line-height: 1.4;">
                                Friendly Tours
                            </h1>
                            <p style="margin: 6px 0 0; font-size: 14px; opacity: .9;">
                                Sri Lanka Travel Experiences
                            </p>
                        </td>
                    </tr>

                    <tr>
                        <td style="padding: 28px; color: #0f172a; font-size: 15px; line-height: 1.8;">
                            {!! $bodyHtml !!}
                        </td>
                    </tr>

                    <tr>
                        <td style="background: #f1f5f9; padding: 18px 28px; color: #64748b; font-size: 12px; line-height: 1.6;">
                            This email was sent by Friendly Tours regarding your travel enquiry or booking.
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
