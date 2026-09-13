<?php

namespace App\Http\Requests\Admin;

use App\Models\BookingDocument;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateBookingDocumentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('edit booking documents') ?? false;
    }

    public function rules(): array
    {
        $bookingDocument = $this->route('booking_document');

        return [
            'tour_booking_id' => ['required', 'integer', 'exists:tour_bookings,id'],
            'booking_plan_id' => ['nullable', 'integer', 'exists:booking_plans,id'],
            'booking_payment_id' => ['nullable', 'integer', 'exists:booking_payments,id'],

            'document_type' => [
                'required',
                'string',
                Rule::in(array_keys(BookingDocument::documentTypes())),
            ],

            'status' => [
                'required',
                'string',
                Rule::in(array_keys(BookingDocument::statuses())),
            ],

            'title' => ['required', 'string', 'max:255'],

            'document_number' => [
                'nullable',
                'string',
                'max:255',
                Rule::unique('booking_documents', 'document_number')
                    ->ignore($bookingDocument?->id),
            ],

            'issue_date' => ['nullable', 'date'],
            'valid_from' => ['nullable', 'date'],
            'valid_until' => ['nullable', 'date', 'after_or_equal:valid_from'],

            'document_content' => ['nullable', 'string'],
            'customer_visible_note' => ['nullable', 'string'],
            'internal_admin_note' => ['nullable', 'string'],

            'document_file' => [
                'nullable',
                'file',
                'mimes:pdf,jpg,jpeg,png,webp,doc,docx',
                'max:10240',
            ],

            'remove_document_file' => ['nullable', 'boolean'],

            'sent_at' => ['nullable', 'date'],
            'issued_by' => ['nullable', 'integer', 'exists:users,id'],
        ];
    }
}
