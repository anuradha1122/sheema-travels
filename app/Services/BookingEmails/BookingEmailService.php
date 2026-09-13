<?php

namespace App\Services\BookingEmails;

use App\Mail\BookingTemplateMail;
use App\Models\BookingCommunication;
use App\Models\BookingDocument;
use App\Models\BookingPayment;
use App\Models\BookingPlan;
use App\Models\EmailTemplate;
use App\Models\TourBooking;
use App\Services\Notifications\AdminNotificationService;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Schema;

class BookingEmailService
{
    public function __construct(
        private BookingTemplateVariableService $variableService,
    ) {
    }

    public function preview(
        TourBooking $tourBooking,
        ?EmailTemplate $emailTemplate = null,
        ?BookingDocument $bookingDocument = null,
        ?BookingPlan $bookingPlan = null,
        ?BookingPayment $bookingPayment = null,
        ?string $subject = null,
        ?string $message = null,
    ): array {
        $variables = $this->variableService->variables(
            tourBooking: $tourBooking,
            bookingDocument: $bookingDocument,
            bookingPlan: $bookingPlan,
            bookingPayment: $bookingPayment,
        );

        $templateSubject = $subject ?: $this->templateSubject($emailTemplate);
        $templateBody = $message ?: $this->templateBody($emailTemplate);

        return [
            'subject' => $this->variableService->replace($templateSubject, $variables),
            'message' => $this->variableService->replace($templateBody, $variables),
            'variables' => $variables,
            'supported_variables' => $this->variableService->supportedVariables(),
        ];
    }

    public function send(array $data, int $adminUserId): BookingCommunication
    {
        $tourBooking = TourBooking::query()
            ->with([
                'tourPackage',
                'bookingPlan',
                'bookingPayments',
            ])
            ->findOrFail($data['tour_booking_id']);

        $emailTemplate = ! empty($data['email_template_id'])
            ? EmailTemplate::query()->find($data['email_template_id'])
            : null;

        $bookingDocument = ! empty($data['booking_document_id'])
            ? BookingDocument::query()->find($data['booking_document_id'])
            : null;

        $bookingPlan = ! empty($data['booking_plan_id'])
            ? BookingPlan::query()->find($data['booking_plan_id'])
            : $tourBooking->bookingPlan;

        $bookingPayment = ! empty($data['booking_payment_id'])
            ? BookingPayment::query()->find($data['booking_payment_id'])
            : $tourBooking->bookingPayments?->sortByDesc('created_at')->first();

        $preview = $this->preview(
            tourBooking: $tourBooking,
            emailTemplate: $emailTemplate,
            bookingDocument: $bookingDocument,
            bookingPlan: $bookingPlan,
            bookingPayment: $bookingPayment,
            subject: $data['subject'] ?? null,
            message: $data['message'] ?? null,
        );

        $subject = $preview['subject'];
        $message = $preview['message'];
        $to = $data['to'];

        Mail::to($to)->send(new BookingTemplateMail(
            mailSubject: $subject,
            bodyHtml: $this->toHtml($message),
            attachmentPath: $bookingDocument?->generated_file_path,
            attachmentName: $bookingDocument?->document_number
                ? $bookingDocument->document_number . '.pdf'
                : null,
        ));

        $communicationData = [
            'tour_booking_id' => $tourBooking->id,
            'booking_plan_id' => $bookingPlan?->id,
            'booking_payment_id' => $bookingPayment?->id,
            'email_template_id' => $emailTemplate?->id,
            'communication_type' => 'email',
            'direction' => 'outgoing',
            'recipient_email' => $to,
            'subject' => $subject,
            'message' => $message,
            'customer_visible' => true,
            'status' => 'sent',
            'communication_date' => now()->toDateString(),
            'completed_at' => now(),
            'email_sent_at' => now(),
            'handled_by' => $adminUserId,
            'created_by' => $adminUserId,
            'updated_by' => $adminUserId,
        ];

        $communicationData = $this->filterExistingColumns('booking_communications', $communicationData);

        $communication = BookingCommunication::query()->create($communicationData);

        $this->notifyEmailSent($communication, $tourBooking, $to);

        return $communication;
    }

    public function sendDocumentEmail(
        BookingDocument $bookingDocument,
        array $data,
        int $adminUserId,
    ): BookingCommunication {
        $bookingDocument->loadMissing([
            'tourBooking',
            'tourBooking.tourPackage',
            'tourBooking.bookingPlan',
            'tourBooking.bookingPayments',
            'bookingPlan',
            'bookingPayment',
        ]);

        abort_unless($bookingDocument->tourBooking, 422, 'Booking document has no related booking.');

        $data['tour_booking_id'] = $bookingDocument->tourBooking->id;
        $data['booking_document_id'] = $bookingDocument->id;
        $data['booking_plan_id'] = $bookingDocument->booking_plan_id ?: $bookingDocument->tourBooking->bookingPlan?->id;
        $data['booking_payment_id'] = $bookingDocument->booking_payment_id ?: $bookingDocument->bookingPayment?->id;

        return $this->send($data, $adminUserId);
    }

    public function defaultCustomerEmail(TourBooking $tourBooking): ?string
    {
        foreach (['customer_email', 'email', 'guest_email', 'contact_email'] as $column) {
            if (
                Schema::hasColumn('tour_bookings', $column)
                && ! empty($tourBooking->{$column})
            ) {
                return $tourBooking->{$column};
            }
        }

        return null;
    }

    private function notifyEmailSent(
        BookingCommunication $communication,
        TourBooking $tourBooking,
        string $to,
    ): void {
        app(AdminNotificationService::class)->notifyPermission(
            permission: 'view booking communications',
            category: AdminNotificationService::CATEGORY_COMMUNICATION,
            priority: AdminNotificationService::PRIORITY_NORMAL,
            title: 'Booking email sent',
            message: "Email sent to {$to}.",
            actionUrl: route('admin.booking-communications.edit', $communication->uuid),
            actionLabel: 'View Communication',
            relatedType: BookingCommunication::class,
            relatedId: $communication->id,
            relatedUuid: $communication->uuid,
        );
    }

    private function templateSubject(?EmailTemplate $emailTemplate): string
    {
        if (! $emailTemplate) {
            return '';
        }

        return $emailTemplate->subject
            ?? $emailTemplate->title
            ?? '';
    }

    private function templateBody(?EmailTemplate $emailTemplate): string
    {
        if (! $emailTemplate) {
            return '';
        }

        return $emailTemplate->body
            ?? $emailTemplate->content
            ?? $emailTemplate->message
            ?? '';
    }

    private function toHtml(string $message): string
    {
        if ($message !== strip_tags($message)) {
            return $message;
        }

        return nl2br(e($message));
    }

    private function filterExistingColumns(string $table, array $data): array
    {
        return collect($data)
            ->filter(fn ($value, string $column) => Schema::hasColumn($table, $column))
            ->all();
    }
}
