<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdatePackageItineraryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('edit package itineraries') === true;
    }

    public function rules(): array
    {
        $packageItinerary = $this->route('package_itinerary');

        return [
            'tour_package_id' => ['required', 'integer', 'exists:tour_packages,id'],

            'day_number' => [
                'required',
                'integer',
                'min:1',
                'max:365',
                Rule::unique('package_itineraries', 'day_number')
                    ->where('tour_package_id', $this->input('tour_package_id'))
                    ->whereNull('deleted_at')
                    ->ignore($packageItinerary?->id),
            ],

            'title' => ['required', 'string', 'max:255'],
            'location_name' => ['nullable', 'string', 'max:255'],

            'latitude' => ['nullable', 'numeric', 'between:-90,90'],
            'longitude' => ['nullable', 'numeric', 'between:-180,180'],

            'description' => ['nullable', 'string'],

            'activities_text' => ['nullable', 'string', 'max:5000'],
            'highlights_text' => ['nullable', 'string', 'max:5000'],

            'accommodation' => ['nullable', 'string', 'max:255'],
            'meal_plan' => ['nullable', 'string', 'max:255'],
            'travel_time' => ['nullable', 'string', 'max:255'],
            'transport_mode' => ['nullable', 'string', 'max:255'],

            'status' => ['required', 'string', Rule::in(['active', 'inactive'])],
            'sort_order' => ['nullable', 'integer', 'min:0'],

            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],

            'gallery_images' => ['nullable', 'array', 'max:6'],
            'gallery_images.*' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],

            'gallery_existing_captions' => ['nullable', 'array'],
            'gallery_existing_captions.*' => ['nullable', 'string', 'max:255'],

            'replace_gallery' => ['nullable', 'boolean'],
        ];
    }
}
