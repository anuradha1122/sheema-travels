<?php

namespace App\Http\Requests\Admin;

use App\Models\BookingPayment;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateBookingPaymentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('edit booking payments') ?? false;
    }

    public function rules(): array
    {
        return [
            'tour_booking_id' => ['required', 'integer', 'exists:tour_bookings,id'],
            'booking_plan_id' => ['nullable', 'integer', 'exists:booking_plans,id'],

            'payment_type' => [
                'required',
                'string',
                Rule::in(array_keys(BookingPayment::paymentTypes())),
            ],

            'status' => [
                'required',
                'string',
                Rule::in(array_keys(BookingPayment::statuses())),
            ],

            'amount' => ['required', 'numeric', 'min:0', 'max:999999999.99'],
            'currency' => ['required', 'string', 'max:10'],

            'payment_date' => ['nullable', 'date'],

            'payment_method' => [
                'nullable',
                'string',
                Rule::in(array_keys(BookingPayment::paymentMethods())),
            ],

            'transaction_reference' => ['nullable', 'string', 'max:255'],

            'payment_proof' => [
                'nullable',
                'file',
                'mimes:jpg,jpeg,png,pdf,webp',
                'max:5120',
            ],

            'remove_payment_proof' => ['nullable', 'boolean'],

            'admin_verification_note' => ['nullable', 'string'],
            'internal_note' => ['nullable', 'string'],

            'verified_by' => ['nullable', 'integer', 'exists:users,id'],
            'verified_at' => ['nullable', 'date'],
        ];
    }
}
