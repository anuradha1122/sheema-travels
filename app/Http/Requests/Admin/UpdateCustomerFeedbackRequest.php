<?php

namespace App\Http\Requests\Admin;

use App\Models\CustomerFeedback;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateCustomerFeedbackRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('edit customer feedback') ?? false;
    }

    public function rules(): array
    {
        return [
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

            'status' => ['required', Rule::in(array_keys(CustomerFeedback::statuses()))],
            'is_public' => ['nullable', 'boolean'],
            'admin_note' => ['nullable', 'string', 'max:5000'],
        ];
    }
}
