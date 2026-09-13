<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Attachment;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Storage;

class BookingTemplateMail extends Mailable
{
    use Queueable;
    use SerializesModels;

    public function __construct(
        public string $mailSubject,
        public string $bodyHtml,
        public ?string $attachmentPath = null,
        public ?string $attachmentName = null,
    ) {
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: $this->mailSubject,
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.booking-template',
            with: [
                'bodyHtml' => $this->bodyHtml,
            ],
        );
    }

    public function attachments(): array
    {
        if (
            empty($this->attachmentPath)
            || ! Storage::disk('public')->exists($this->attachmentPath)
        ) {
            return [];
        }

        return [
            Attachment::fromPath(Storage::disk('public')->path($this->attachmentPath))
                ->as($this->attachmentName ?: basename($this->attachmentPath)),
        ];
    }
}
