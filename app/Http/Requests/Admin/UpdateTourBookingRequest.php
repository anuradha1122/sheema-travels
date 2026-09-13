<?php

namespace App\Http\Requests\Admin;

use App\Models\TourBooking;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateTourBookingRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('edit tour bookings') ?? false;
    }

    public function rules(): array
    {
        return [
            'tour_package_id' => ['required', 'integer', 'exists:tour_packages,id'],
            'offer_id' => ['nullable', 'integer', 'exists:offers,id'],

            'customer_name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:50'],
            'country' => ['nullable', 'string', 'max:100'],

            'travel_start_date' => ['nullable', 'date'],
            'travel_end_date' => ['nullable', 'date', 'after_or_equal:travel_start_date'],

            'adults' => ['required', 'integer', 'min:1', 'max:100'],
            'children' => ['nullable', 'integer', 'min:0', 'max:100'],

            'room_preference' => [
                'required',
                'string',
                Rule::in(array_keys(TourBooking::roomPreferences())),
            ],

            'pickup_location' => ['nullable', 'string', 'max:255'],
            'special_requirements' => ['nullable', 'string', 'max:3000'],

            'estimated_total' => ['nullable', 'numeric', 'min:0', 'max:999999999.99'],

            'payment_status' => [
                'required',
                'string',
                Rule::in(array_keys(TourBooking::paymentStatuses())),
            ],

            'booking_status' => [
                'required',
                'string',
                Rule::in(array_keys(TourBooking::bookingStatuses())),
            ],

            'admin_note' => ['nullable', 'string', 'max:5000'],
        ];
    }
}
