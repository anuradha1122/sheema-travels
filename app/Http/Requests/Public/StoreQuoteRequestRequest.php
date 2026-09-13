<?php

namespace App\Http\Requests\Public;

use App\Models\TourPackage;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreQuoteRequestRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'tour_package_id' => [
                'nullable',
                'integer',
                Rule::exists('tour_packages', 'id')
                    ->where('status', TourPackage::STATUS_ACTIVE)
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
                'after_or_equal:today',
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
        ];
    }

    public function attributes(): array
    {
        return [
            'tour_package_id' => 'package',
            'customer_name' => 'name',
            'customer_email' => 'email',
            'customer_phone' => 'phone',
            'customer_country' => 'country',
            'travel_date' => 'travel date',
            'adults' => 'adults',
            'children' => 'children',
            'message' => 'message',
        ];
    }
}
