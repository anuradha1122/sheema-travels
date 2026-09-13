<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdatePromoCodeRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('edit promo codes') ?? false;
    }

    public function rules(): array
    {
        $promoCode = $this->route('promoCode');

        return [
            'tour_package_id' => ['nullable', 'integer', 'exists:tour_packages,id'],

            'code' => [
                'required',
                'string',
                'max:50',
                'alpha_dash',
                Rule::unique('promo_codes', 'code')
                    ->ignore($promoCode?->id)
                    ->whereNull('deleted_at'),
            ],

            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],

            'discount_type' => [
                'required',
                Rule::in(['percentage', 'fixed']),
            ],

            'discount_value' => ['required', 'numeric', 'min:0.01'],
            'minimum_booking_amount' => ['nullable', 'numeric', 'min:0'],
            'maximum_discount_amount' => ['nullable', 'numeric', 'min:0'],

            'usage_limit' => ['nullable', 'integer', 'min:1'],
            'valid_from' => ['nullable', 'date'],
            'valid_until' => ['nullable', 'date', 'after_or_equal:valid_from'],

            'restricted_customer_email' => ['nullable', 'email', 'max:255'],

            'status' => [
                'required',
                Rule::in(['active', 'inactive', 'expired']),
            ],

            'admin_note' => ['nullable', 'string'],
        ];
    }

    protected function prepareForValidation(): void
    {
        if ($this->has('code')) {
            $this->merge([
                'code' => strtoupper(trim((string) $this->input('code'))),
            ]);
        }
    }
}
