<?php

namespace App\Http\Requests\Admin;

use App\Models\PackageInclusion;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StorePackageInclusionRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('create package inclusions') ?? false;
    }

    public function rules(): array
    {
        return [
            'tour_package_id' => [
                'required',
                'integer',
                Rule::exists('tour_packages', 'id')->whereNull('deleted_at'),
            ],
            'type' => [
                'required',
                'string',
                Rule::in(array_keys(PackageInclusion::typeOptions())),
            ],
            'title' => [
                'required',
                'string',
                'max:255',
            ],
            'description' => [
                'nullable',
                'string',
                'max:5000',
            ],
            'status' => [
                'required',
                'string',
                Rule::in(array_keys(PackageInclusion::statusOptions())),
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
            'tour_package_id' => 'package',
            'type' => 'type',
            'title' => 'title',
            'description' => 'description',
            'status' => 'status',
            'sort_order' => 'sort order',
        ];
    }
}
