<?php

namespace App\Mail;

use App\Models\QuoteRequest;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class AdminQuoteRequestReceivedMail extends Mailable
{
    use Queueable;
    use SerializesModels;

    public function __construct(
        public QuoteRequest $quoteRequest
    ) {
        $this->quoteRequest->loadMissing([
            'tourPackage:id,uuid,title,slug',
        ]);
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'New Quote Request - ' . $this->quoteRequest->customer_name,
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.admin-quote-request-received',
            with: [
                'quoteRequest' => $this->quoteRequest,

                'packageTitle' => $this->quoteRequest->tourPackage?->title
                    ?? 'No package selected',

                'adminUrl' => route(
                    'admin.quote-requests.edit',
                    $this->quoteRequest->uuid
                ),
            ],
        );
    }
}
