<?php

namespace App\Http\Requests\Public;

use Illuminate\Foundation\Http\FormRequest;

class LookupBookingStatusRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'booking_reference' => [
                'required',
                'string',
                'max:255',
            ],
            'contact' => [
                'required',
                'string',
                'max:255',
            ],
        ];
    }

    public function messages(): array
    {
        return [
            'booking_reference.required' => 'Please enter your booking reference or document number.',
            'contact.required' => 'Please enter the email address or phone number used for the booking.',
        ];
    }
}
