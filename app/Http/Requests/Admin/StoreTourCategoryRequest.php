<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreTourCategoryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('create tour categories') === true;
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],

            'slug' => [
                'nullable',
                'string',
                'max:255',
                'alpha_dash',
                Rule::unique('tour_categories', 'slug')->whereNull('deleted_at'),
            ],

            'description' => ['nullable', 'string', 'max:3000'],

            'status' => ['required', 'string', Rule::in(['active', 'inactive'])],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ];
    }
}
