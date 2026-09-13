<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StorePackageGalleryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('create package galleries') === true;
    }

    public function rules(): array
    {
        return [
            'tour_package_id' => ['required', 'integer', 'exists:tour_packages,id'],
            'image' => ['required', 'image', 'max:6144'],
            'caption' => ['nullable', 'string', 'max:255'],
            'status' => ['required', 'string', Rule::in(['active', 'inactive'])],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ];
    }
}
