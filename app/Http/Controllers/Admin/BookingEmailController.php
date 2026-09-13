<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BookingDocument;
use App\Models\BookingPayment;
use App\Models\BookingPlan;
use App\Models\EmailTemplate;
use App\Models\TourBooking;
use App\Services\BookingEmails\BookingEmailService;
use App\Services\BookingEmails\BookingTemplateVariableService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class BookingEmailController extends Controller
{
    public function context(Request $request, BookingEmailService $emailService): JsonResponse
    {
        abort_unless($request->user()->can('send booking emails'), 403);

        $validated = $request->validate([
            'tour_booking_id' => ['required', 'integer', 'exists:tour_bookings,id'],
        ]);

        $booking = TourBooking::query()
            ->with([
                'tourPackage:id,uuid,title,slug',
                'bookingPlan:id,uuid,tour_booking_id,status,final_price,deposit_amount,balance_amount,currency',
                'bookingPayments:id,uuid,tour_booking_id,booking_plan_id,payment_type,status,amount,currency,payment_date,payment_method,transaction_reference',
            ])
            ->findOrFail($validated['tour_booking_id']);

        $documents = BookingDocument::query()
            ->where('tour_booking_id', $booking->id)
            ->latest()
            ->get(['id', 'uuid', 'title', 'document_number', 'generated_file_path']);

        return response()->json([
            'customer_email' => $emailService->defaultCustomerEmail($booking),
            'documents' => $documents,
            'booking_plan_id' => $booking->bookingPlan?->id,
            'latest_payment_id' => $booking->bookingPayments?->sortByDesc('created_at')->first()?->id,
        ]);
    }

    public function preview(
        Request $request,
        BookingEmailService $emailService,
        BookingTemplateVariableService $variableService,
    ): JsonResponse {
        abort_unless($request->user()->can('send booking emails'), 403);

        $validated = $request->validate([
            'tour_booking_id' => ['required', 'integer', 'exists:tour_bookings,id'],
            'email_template_id' => ['nullable', 'integer', 'exists:email_templates,id'],
            'booking_document_id' => ['nullable', 'integer', 'exists:booking_documents,id'],
            'booking_plan_id' => ['nullable', 'integer', 'exists:booking_plans,id'],
            'booking_payment_id' => ['nullable', 'integer', 'exists:booking_payments,id'],
            'subject' => ['nullable', 'string', 'max:255'],
            'message' => ['nullable', 'string'],
        ]);

        $tourBooking = TourBooking::query()
            ->with([
                'tourPackage',
                'bookingPlan',
                'bookingPayments',
            ])
            ->findOrFail($validated['tour_booking_id']);

        $emailTemplate = ! empty($validated['email_template_id'])
            ? EmailTemplate::query()->find($validated['email_template_id'])
            : null;

        $bookingDocument = ! empty($validated['booking_document_id'])
            ? BookingDocument::query()->find($validated['booking_document_id'])
            : null;

        $bookingPlan = ! empty($validated['booking_plan_id'])
            ? BookingPlan::query()->find($validated['booking_plan_id'])
            : null;

        $bookingPayment = ! empty($validated['booking_payment_id'])
            ? BookingPayment::query()->find($validated['booking_payment_id'])
            : null;

        return response()->json($emailService->preview(
            tourBooking: $tourBooking,
            emailTemplate: $emailTemplate,
            bookingDocument: $bookingDocument,
            bookingPlan: $bookingPlan,
            bookingPayment: $bookingPayment,
            subject: $validated['subject'] ?? null,
            message: $validated['message'] ?? null,
        ));
    }

    public function send(Request $request, BookingEmailService $emailService): RedirectResponse
    {
        abort_unless($request->user()->can('send booking emails'), 403);

        $validated = $request->validate([
            'tour_booking_id' => ['required', 'integer', 'exists:tour_bookings,id'],
            'email_template_id' => ['nullable', 'integer', 'exists:email_templates,id'],
            'booking_document_id' => ['nullable', 'integer', 'exists:booking_documents,id'],
            'booking_plan_id' => ['nullable', 'integer', 'exists:booking_plans,id'],
            'booking_payment_id' => ['nullable', 'integer', 'exists:booking_payments,id'],
            'to' => ['required', 'email', 'max:255'],
            'subject' => ['required', 'string', 'max:255'],
            'message' => ['required', 'string'],
        ]);

        $emailService->send($validated, $request->user()->id);

        return redirect()
            ->back()
            ->with('success', 'Email sent successfully and communication log created.');
    }

    public function sendDocumentEmail(
        Request $request,
        BookingDocument $bookingDocument,
        BookingEmailService $emailService,
    ): RedirectResponse {
        abort_unless($request->user()->can('send booking emails'), 403);

        $validated = $request->validate([
            'email_template_id' => ['nullable', 'integer', 'exists:email_templates,id'],
            'to' => ['required', 'email', 'max:255'],
            'subject' => ['required', 'string', 'max:255'],
            'message' => ['required', 'string'],
        ]);

        abort_if(
            empty($bookingDocument->generated_file_path),
            422,
            'This document does not have a generated PDF/file to attach.'
        );

        $emailService->sendDocumentEmail(
            bookingDocument: $bookingDocument,
            data: $validated,
            adminUserId: $request->user()->id,
        );

        return redirect()
            ->back()
            ->with('success', 'Booking document email sent successfully.');
    }
}
