<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateRentalQuoteRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'status' => [
                'required',
                Rule::in(['new', 'contacted', 'quoted', 'confirmed', 'cancelled']),
            ],
            'admin_note' => ['nullable', 'string', 'max:5000'],
        ];
    }
}
