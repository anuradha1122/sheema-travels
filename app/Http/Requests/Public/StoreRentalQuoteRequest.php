<?php

namespace App\Http\Requests\Public;

use Illuminate\Foundation\Http\FormRequest;

class StoreRentalQuoteRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'rental_vehicle_id' => ['nullable', 'exists:rental_vehicles,id'],

            'service_type' => ['nullable', 'string', 'max:100'],

            'pickup_location' => ['required', 'string', 'max:255'],
            'dropoff_location' => ['required', 'string', 'max:255'],
            'pickup_date' => ['required', 'date'],
            'pickup_time' => ['required', 'date_format:H:i'],

            'dropoff_date' => ['nullable', 'date', 'after_or_equal:pickup_date'],
            'dropoff_time' => ['nullable', 'date_format:H:i'],

            'customer_name' => ['required', 'string', 'max:150'],
            'customer_email' => ['nullable', 'email', 'max:150'],
            'country_code' => ['nullable', 'string', 'max:20'],
            'customer_phone' => ['required', 'string', 'max:50'],

            'special_request' => ['nullable', 'string', 'max:2000'],
        ];
    }

    public function messages(): array
    {
        return [
            'pickup_location.required' => 'Please enter pickup location.',
            'dropoff_location.required' => 'Please enter dropoff location.',
            'pickup_date.required' => 'Please select pickup date.',
            'pickup_time.required' => 'Please select pickup time.',
            'customer_name.required' => 'Please enter your name.',
            'customer_phone.required' => 'Please enter your phone number.',
        ];
    }
}
