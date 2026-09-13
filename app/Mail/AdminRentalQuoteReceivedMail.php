<?php

namespace App\Mail;

use App\Models\RentalQuoteRequest;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class AdminRentalQuoteReceivedMail extends Mailable
{
    use Queueable;
    use SerializesModels;

    public function __construct(
        public RentalQuoteRequest $rentalQuoteRequest
    ) {
        $this->rentalQuoteRequest->loadMissing([
            'rentalVehicle',
        ]);
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'New Rental Quote Request - ' .
                ($this->rentalQuoteRequest->customer_name ?: 'Customer'),
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.admin-rental-quote-received',
            with: [
                'quoteRequest' => $this->rentalQuoteRequest,

                'vehicleName' =>
                    $this->rentalQuoteRequest->rentalVehicle?->name
                    ?? 'Selected Rental Vehicle',

                'adminUrl' => route(
                    'admin.rental-quote-requests.edit',
                    $this->rentalQuoteRequest->uuid
                ),
            ],
        );
    }
}
