<?php

namespace App\Http\Requests\Admin;

use App\Models\Offer;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreOfferRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('create offers') ?? false;
    }

    public function rules(): array
    {
        return [
            'tour_package_id' => ['nullable', 'integer', 'exists:tour_packages,id'],

            'title' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', 'unique:offers,slug'],

            'short_description' => ['nullable', 'string', 'max:1000'],
            'description' => ['nullable', 'string'],

            'featured_image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            'banner_image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:6144'],

            'discount_type' => [
                'required',
                'string',
                Rule::in(array_keys(Offer::discountTypes())),
            ],
            'discount_value' => [
                'nullable',
                'numeric',
                'min:0',
                'max:99999999.99',
                'required_if:discount_type,percentage,fixed',
            ],

            'start_date' => ['nullable', 'date'],
            'end_date' => ['nullable', 'date', 'after_or_equal:start_date'],

            'promo_code' => ['nullable', 'string', 'max:100'],

            'status' => [
                'required',
                'string',
                Rule::in(array_keys(Offer::statuses())),
            ],

            'is_featured' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],

            'meta_title' => ['nullable', 'string', 'max:255'],
            'meta_description' => ['nullable', 'string', 'max:500'],
        ];
    }
}
