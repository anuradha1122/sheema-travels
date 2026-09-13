<?php

namespace App\Http\Requests\Admin;

use App\Models\PackageTheme;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StorePackageThemeRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('create package themes') ?? false;
    }

    public function rules(): array
    {
        return [
            'name' => [
                'required',
                'string',
                'max:255',
            ],
            'slug' => [
                'nullable',
                'string',
                'max:255',
                'alpha_dash',
                Rule::unique('package_themes', 'slug')->whereNull('deleted_at'),
            ],
            'icon' => [
                'nullable',
                'string',
                'max:100',
            ],
            'image' => [
                'nullable',
                'image',
                'mimes:jpg,jpeg,png,webp',
                'max:4096',
            ],
            'description' => [
                'nullable',
                'string',
                'max:5000',
            ],
            'status' => [
                'required',
                'string',
                Rule::in(array_keys(PackageTheme::statusOptions())),
            ],
            'sort_order' => [
                'nullable',
                'integer',
                'min:0',
                'max:999999',
            ],
        ];
    }

    public function attributes(): array
    {
        return [
            'name' => 'theme name',
            'slug' => 'slug',
            'icon' => 'icon',
            'image' => 'image',
            'description' => 'description',
            'status' => 'status',
            'sort_order' => 'sort order',
        ];
    }
}
