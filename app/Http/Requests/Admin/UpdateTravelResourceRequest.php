<?php

namespace App\Http\Requests\Admin;

use App\Models\TravelResource;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateTravelResourceRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('edit travel resources') ?? false;
    }

    public function rules(): array
    {
        $travelResource = $this->route('travel_resource') ?? $this->route('travelResource');

        return [
            'title' => ['required', 'string', 'max:255'],

            'slug' => [
                'nullable',
                'string',
                'max:255',
                Rule::unique('travel_resources', 'slug')->ignore($travelResource?->id),
            ],

            'short_description' => ['nullable', 'string', 'max:1000'],
            'description' => ['nullable', 'string'],

            'category' => [
                'required',
                'string',
                Rule::in(array_keys(TravelResource::categories())),
            ],

            'file' => [
                'nullable',
                'file',
                'mimes:pdf,doc,docx',
                'max:20480',
            ],

            'featured_image' => [
                'nullable',
                'image',
                'mimes:jpg,jpeg,png,webp',
                'max:4096',
            ],

            'remove_file' => ['nullable', 'boolean'],
            'remove_featured_image' => ['nullable', 'boolean'],

            'status' => [
                'required',
                'string',
                Rule::in(array_keys(TravelResource::statuses())),
            ],

            'is_featured' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],

            'meta_title' => ['nullable', 'string', 'max:255'],
            'meta_description' => ['nullable', 'string', 'max:500'],
        ];
    }
}
