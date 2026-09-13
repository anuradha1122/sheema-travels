<?php

namespace App\Http\Requests\Admin;

use App\Models\EmailTemplate;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateEmailTemplateRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('edit email templates') ?? false;
    }

    public function rules(): array
    {
        $emailTemplate = $this->route('email_template') ?? $this->route('emailTemplate');

        return [
            'title' => ['required', 'string', 'max:255'],
            'slug' => [
                'nullable',
                'string',
                'max:255',
                'alpha_dash',
                Rule::unique('email_templates', 'slug')
                    ->ignore($emailTemplate?->id)
                    ->whereNull('deleted_at'),
            ],
            'template_type' => [
                'required',
                'string',
                Rule::in(array_keys(EmailTemplate::types())),
            ],
            'subject' => ['required', 'string', 'max:255'],
            'body' => ['required', 'string'],
            'status' => [
                'required',
                'string',
                Rule::in(array_keys(EmailTemplate::statuses())),
            ],
            'is_default' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
        ];
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'is_default' => $this->boolean('is_default'),
            'sort_order' => $this->input('sort_order', 0),
        ]);
    }
}
