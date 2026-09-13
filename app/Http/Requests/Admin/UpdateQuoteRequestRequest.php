<?php

namespace App\Http\Requests\Admin;

use App\Models\QuoteRequest;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateQuoteRequestRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('edit quote requests') ?? false;
    }

    public function rules(): array
    {
        return [
            'tour_package_id' => [
                'nullable',
                'integer',
                Rule::exists('tour_packages', 'id')
                    ->whereNull('deleted_at'),
            ],

            'customer_name' => [
                'required',
                'string',
                'max:255',
            ],

            'customer_email' => [
                'nullable',
                'email',
                'max:255',
            ],

            'customer_phone' => [
                'required',
                'string',
                'max:50',
            ],

            'customer_country' => [
                'nullable',
                'string',
                'max:100',
            ],

            'travel_date' => [
                'nullable',
                'date',
            ],

            'adults' => [
                'required',
                'integer',
                'min:1',
                'max:100',
            ],

            'children' => [
                'nullable',
                'integer',
                'min:0',
                'max:100',
            ],

            'message' => [
                'nullable',
                'string',
                'max:5000',
            ],

            'status' => [
                'required',
                'string',
                Rule::in(array_keys(QuoteRequest::statusOptions())),
            ],

            'admin_note' => [
                'nullable',
                'string',
                'max:5000',
            ],
        ];
    }

    public function attributes(): array
    {
        return [
            'tour_package_id' => 'package',
            'customer_name' => 'customer name',
            'customer_email' => 'customer email',
            'customer_phone' => 'customer phone',
            'customer_country' => 'customer country',
            'travel_date' => 'travel date',
            'adults' => 'adults',
            'children' => 'children',
            'message' => 'message',
            'status' => 'status',
            'admin_note' => 'admin note',
        ];
    }
}
