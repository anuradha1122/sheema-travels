<?php

namespace App\Mail;

use App\Models\TourBooking;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class PublicBookingReceivedMail extends Mailable
{
    use Queueable;
    use SerializesModels;

    public function __construct(
        public TourBooking $tourBooking
    ) {
        $this->tourBooking->loadMissing([
            'tourPackage:id,uuid,title,slug',
        ]);
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Your Friendly Tours Booking Request Has Been Received',
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.public-booking-received',
            with: [
                'booking' => $this->tourBooking,

                'customerName' => $this->customerName(),

                'packageTitle' =>
                    $this->tourBooking->tourPackage?->title
                    ?? 'Selected Tour Package',

                'feedbackUrl' => route(
                    'public.customer-feedback.create',
                    [
                        'booking' => $this->tourBooking->uuid,
                    ]
                ),
            ],
        );
    }

    private function customerName(): string
    {
        return $this->tourBooking->customer_name
            ?? $this->tourBooking->name
            ?? $this->tourBooking->guest_name
            ?? 'Customer';
    }
}
