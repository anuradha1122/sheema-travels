<?php

namespace App\Http\Requests\Admin;

use App\Models\PackageBookingOption;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StorePackageBookingOptionRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('create package booking options') ?? false;
    }

    public function rules(): array
    {
        return [
            'tour_package_id' => ['required', 'integer', 'exists:tour_packages,id'],

            'type' => [
                'required',
                'string',
                Rule::in(array_keys(PackageBookingOption::types())),
            ],

            'title' => ['required', 'string', 'max:255'],
            'subtitle' => ['nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:2000'],

            'star_rating' => ['nullable', 'integer', 'in:1,2,3,4,5'],
            'capacity' => ['nullable', 'integer', 'min:1', 'max:1000'],

            'price_type' => [
                'required',
                'string',
                Rule::in(array_keys(PackageBookingOption::priceTypes())),
            ],

            'extra_price' => ['nullable', 'numeric', 'min:0'],
            'currency' => ['required', 'string', 'max:10'],

            'is_default' => ['nullable', 'boolean'],

            'status' => [
                'required',
                'string',
                Rule::in(array_keys(PackageBookingOption::statuses())),
            ],

            'sort_order' => ['nullable', 'integer', 'min:0'],
        ];
    }
}
