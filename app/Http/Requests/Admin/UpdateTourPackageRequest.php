<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateTourPackageRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('edit tour packages') === true;
    }

    public function rules(): array
    {
        $tourPackage = $this->route('tour_package');

        return [
            'tour_category_id' => ['nullable', 'integer', 'exists:tour_categories,id'],

            'title' => ['required', 'string', 'max:255'],
            'slug' => [
                'nullable',
                'string',
                'max:255',
                'alpha_dash',
                Rule::unique('tour_packages', 'slug')
                    ->ignore($tourPackage?->id)
                    ->whereNull('deleted_at'),
            ],

            'short_description' => ['nullable', 'string', 'max:1000'],
            'description' => ['nullable', 'string'],

            'duration_days' => ['required', 'integer', 'min:1', 'max:365'],
            'duration_nights' => ['nullable', 'integer', 'min:0', 'max:365'],

            'starting_price' => ['nullable', 'numeric', 'min:0', 'max:99999999.99'],
            'currency' => ['required', 'string', 'max:10'],

            'cover_image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:10240'],
            'banner_image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:10240'],

            'tour_type' => ['nullable', 'string', 'max:100'],
            'difficulty_level' => ['nullable', 'string', 'max:100'],

            'pickup_location' => ['nullable', 'string', 'max:255'],
            'dropoff_location' => ['nullable', 'string', 'max:255'],

            'latitude' => ['nullable', 'numeric', 'between:-90,90'],
            'longitude' => ['nullable', 'numeric', 'between:-180,180'],

            'is_featured' => ['nullable', 'boolean'],
            'is_popular' => ['nullable', 'boolean'],

            'status' => ['required', 'string', Rule::in(['active', 'inactive', 'draft'])],
            'sort_order' => ['nullable', 'integer', 'min:0'],

            'meta_title' => ['nullable', 'string', 'max:255'],
            'meta_description' => ['nullable', 'string', 'max:1000'],

            'destination_ids' => ['nullable', 'array'],
            'destination_ids.*' => ['integer', 'exists:destinations,id'],

            'theme_ids' => ['nullable','array'],
            'theme_ids.*' => ['integer', Rule::exists('package_themes', 'id')->whereNull('deleted_at')],
        ];
    }
}
