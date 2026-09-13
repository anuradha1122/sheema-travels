<?php

namespace App\Http\Requests\Admin;

use App\Models\CustomTripEnquiry;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateCustomTripEnquiryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('edit custom trip enquiries') ?? false;
    }

    public function rules(): array
    {
        return [
            'customer_name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:50'],
            'country' => ['nullable', 'string', 'max:100'],

            'preferred_destinations' => ['nullable', 'array'],
            'preferred_destinations.*' => ['nullable', 'string', 'max:255'],

            'travel_start_date' => ['nullable', 'date'],
            'travel_end_date' => ['nullable', 'date', 'after_or_equal:travel_start_date'],

            'adults' => ['required', 'integer', 'min:1', 'max:100'],
            'children' => ['nullable', 'integer', 'min:0', 'max:100'],

            'budget_range' => [
                'nullable',
                'string',
                Rule::in(array_keys(CustomTripEnquiry::budgetRanges())),
            ],

            'accommodation_type' => [
                'nullable',
                'string',
                Rule::in(array_keys(CustomTripEnquiry::accommodationTypes())),
            ],

            'travel_style' => [
                'nullable',
                'string',
                Rule::in(array_keys(CustomTripEnquiry::travelStyles())),
            ],

            'message' => ['nullable', 'string', 'max:5000'],

            'status' => [
                'required',
                'string',
                Rule::in(array_keys(CustomTripEnquiry::statuses())),
            ],

            'admin_note' => ['nullable', 'string', 'max:5000'],
        ];
    }
}
