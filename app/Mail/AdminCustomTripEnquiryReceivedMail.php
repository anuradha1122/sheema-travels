<?php

namespace App\Mail;

use App\Models\CustomTripEnquiry;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class AdminCustomTripEnquiryReceivedMail extends Mailable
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
            subject: 'New Custom Trip Enquiry - ' .
                ($this->customTripEnquiry->customer_name ?: 'Customer'),
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.admin-custom-trip-enquiry-received',
            with: [
                'enquiry' => $this->customTripEnquiry,

                'adminUrl' => route(
                    'admin.custom-trip-enquiries.edit',
                    $this->customTripEnquiry->uuid
                ),
            ],
        );
    }
}
