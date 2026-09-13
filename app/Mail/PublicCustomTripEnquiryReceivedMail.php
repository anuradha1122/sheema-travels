<?php

namespace App\Mail;

use App\Models\CustomTripEnquiry;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class PublicCustomTripEnquiryReceivedMail extends Mailable
{
    use Queueable;
    use SerializesModels;

    public function __construct(
        public CustomTripEnquiry $customTripEnquiry
    ) {
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Your Friendly Tours Custom Trip Enquiry Has Been Received',
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.public-custom-trip-enquiry-received',
            with: [
                'enquiry' => $this->customTripEnquiry,
            ],
        );
    }
}
