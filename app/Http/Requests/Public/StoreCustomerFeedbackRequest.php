<?php

namespace App\Http\Requests\Public;

use Illuminate\Foundation\Http\FormRequest;

class StoreCustomerFeedbackRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'booking_uuid' => ['required', 'string', 'max:255'],
            'contact' => ['required', 'string', 'max:255'],

            'customer_name' => ['required', 'string', 'max:255'],
            'customer_email' => ['nullable', 'email', 'max:255'],
            'customer_phone' => ['nullable', 'string', 'max:50'],
            'customer_country' => ['nullable', 'string', 'max:100'],

            'overall_rating' => ['required', 'integer', 'min:1', 'max:5'],
            'booking_process_rating' => ['nullable', 'integer', 'min:1', 'max:5'],
            'transport_rating' => ['nullable', 'integer', 'min:1', 'max:5'],
            'hotel_rating' => ['nullable', 'integer', 'min:1', 'max:5'],
            'itinerary_rating' => ['nullable', 'integer', 'min:1', 'max:5'],
            'communication_rating' => ['nullable', 'integer', 'min:1', 'max:5'],
            'value_for_money_rating' => ['nullable', 'integer', 'min:1', 'max:5'],

            'what_went_well' => ['nullable', 'string', 'max:5000'],
            'what_can_improve' => ['nullable', 'string', 'max:5000'],
            'public_review_text' => ['nullable', 'string', 'max:5000'],
            'private_feedback' => ['nullable', 'string', 'max:5000'],
        ];
    }

    public function messages(): array
    {
        return [
            'booking_uuid.required' => 'Please enter your booking reference.',
            'contact.required' => 'Please enter the email or phone number used for the booking.',
            'overall_rating.required' => 'Please select an overall rating.',
        ];
    }
}
