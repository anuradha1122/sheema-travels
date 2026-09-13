<?php

namespace App\Http\Requests\Admin;

use App\Models\MediaGallery;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreMediaGalleryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('create media galleries') ?? false;
    }

    public function rules(): array
    {
        return [
            'destination_id' => ['nullable', 'integer', 'exists:destinations,id'],
            'tour_package_id' => ['nullable', 'integer', 'exists:tour_packages,id'],

            'title' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', 'unique:media_galleries,slug'],

            'caption' => ['nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string'],

            'category' => ['required', 'string', Rule::in(array_keys(MediaGallery::categories()))],

            'image' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
            'alt_text' => ['nullable', 'string', 'max:255'],

            'status' => ['required', 'string', Rule::in(array_keys(MediaGallery::statuses()))],
            'is_featured' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],

            'meta_title' => ['nullable', 'string', 'max:255'],
            'meta_description' => ['nullable', 'string', 'max:500'],
        ];
    }
}
