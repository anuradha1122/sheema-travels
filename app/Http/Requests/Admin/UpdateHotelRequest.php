<?php

namespace App\Http\Requests\Admin;

use App\Models\Hotel;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateHotelRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('edit hotels') ?? false;
    }

    public function rules(): array
    {
        $hotel = $this->route('hotel');

        return [
            'destination_id' => ['nullable', 'integer', 'exists:destinations,id'],

            'name' => ['required', 'string', 'max:255'],
            'slug' => [
                'nullable',
                'string',
                'max:255',
                Rule::unique('hotels', 'slug')->ignore($hotel?->id),
            ],

            'short_description' => ['nullable', 'string', 'max:1000'],
            'description' => ['nullable', 'string'],

            'featured_image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
            'gallery_images' => ['nullable', 'array'],
            'gallery_images.*' => ['image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],

            'address' => ['nullable', 'string', 'max:255'],
            'city' => ['nullable', 'string', 'max:100'],
            'district' => ['nullable', 'string', 'max:100'],
            'province' => ['nullable', 'string', 'max:100'],

            'star_rating' => ['nullable', 'integer', Rule::in([1, 2, 3, 4, 5])],

            'accommodation_type' => [
                'required',
                'string',
                Rule::in(array_keys(Hotel::accommodationTypes())),
            ],

            'price_range' => [
                'required',
                'string',
                Rule::in(array_keys(Hotel::priceRanges())),
            ],

            'contact_email' => ['nullable', 'email', 'max:255'],
            'contact_phone' => ['nullable', 'string', 'max:50'],
            'website_url' => ['nullable', 'url', 'max:255'],

            'latitude' => ['nullable', 'numeric', 'between:-90,90'],
            'longitude' => ['nullable', 'numeric', 'between:-180,180'],

            'amenities' => ['nullable', 'string', 'max:3000'],

            'check_in_time' => ['nullable', 'date_format:H:i'],
            'check_out_time' => ['nullable', 'date_format:H:i'],

            'status' => [
                'required',
                'string',
                Rule::in(array_keys(Hotel::statuses())),
            ],

            'is_featured' => ['nullable', 'boolean'],
            'is_preferred_partner' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],

            'meta_title' => ['nullable', 'string', 'max:255'],
            'meta_description' => ['nullable', 'string', 'max:500'],
        ];
    }
}
