<?php

namespace App\Http\Requests\Admin;

use App\Models\Faq;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreFaqRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('create faqs') ?? false;
    }

    public function rules(): array
    {
        return [
            'question' => [
                'required',
                'string',
                'max:500',
            ],
            'answer' => [
                'required',
                'string',
                'max:10000',
            ],
            'category' => [
                'nullable',
                'string',
                'max:150',
            ],
            'status' => [
                'required',
                'string',
                Rule::in(array_keys(Faq::statusOptions())),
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
            'is_featured' => 'featured',
            'sort_order' => 'sort order',
        ];
    }
}
