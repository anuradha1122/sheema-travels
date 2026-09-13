<?php

namespace App\Http\Requests\Admin;

use App\Models\TeamMember;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreTeamMemberRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('create team members') ?? false;
    }

    public function rules(): array
    {
        return [
            'name' => [
                'required',
                'string',
                'max:255',
            ],
            'designation' => [
                'nullable',
                'string',
                'max:255',
            ],
            'bio' => [
                'nullable',
                'string',
                'max:5000',
            ],
            'photo' => [
                'nullable',
                'image',
                'mimes:jpg,jpeg,png,webp',
                'max:4096',
            ],
            'email' => [
                'nullable',
                'email',
                'max:255',
            ],
            'phone' => [
                'nullable',
                'string',
                'max:50',
            ],
            'facebook_url' => [
                'nullable',
                'url',
                'max:255',
            ],
            'instagram_url' => [
                'nullable',
                'url',
                'max:255',
            ],
            'linkedin_url' => [
                'nullable',
                'url',
                'max:255',
            ],
            'status' => [
                'required',
                'string',
                Rule::in(array_keys(TeamMember::statusOptions())),
            ],
            'is_featured' => [
                'nullable',
                'boolean',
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
            'facebook_url' => 'Facebook URL',
            'instagram_url' => 'Instagram URL',
            'linkedin_url' => 'LinkedIn URL',
            'is_featured' => 'featured',
            'sort_order' => 'sort order',
        ];
    }
}
