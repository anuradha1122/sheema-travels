<?php

namespace App\Http\Requests\Admin;

use App\Models\BookingCommunication;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateBookingCommunicationRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('edit booking communications') ?? false;
    }

    public function rules(): array
    {
        return [
            'tour_booking_id' => ['required', 'integer', 'exists:tour_bookings,id'],
            'booking_plan_id' => ['nullable', 'integer', 'exists:booking_plans,id'],
            'booking_payment_id' => ['nullable', 'integer', 'exists:booking_payments,id'],
            'booking_document_id' => ['nullable', 'integer', 'exists:booking_documents,id'],

            'communication_type' => [
                'required',
                'string',
                Rule::in(array_keys(BookingCommunication::communicationTypes())),
            ],

            'direction' => [
                'required',
                'string',
                Rule::in(array_keys(BookingCommunication::directions())),
            ],

            'status' => [
                'required',
                'string',
                Rule::in(array_keys(BookingCommunication::statuses())),
            ],

            'subject' => ['nullable', 'string', 'max:255'],
            'message' => ['nullable', 'string'],

            'communication_date' => ['nullable', 'date'],
            'next_follow_up_date' => ['nullable', 'date'],

            'attachment' => [
                'nullable',
                'file',
                'mimes:pdf,jpg,jpeg,png,webp,doc,docx,xls,xlsx',
                'max:10240',
            ],

            'remove_attachment' => ['nullable', 'boolean'],

            'customer_response_summary' => ['nullable', 'string'],
            'internal_admin_note' => ['nullable', 'string'],

            'handled_by' => ['nullable', 'integer', 'exists:users,id'],
        ];
    }
}
