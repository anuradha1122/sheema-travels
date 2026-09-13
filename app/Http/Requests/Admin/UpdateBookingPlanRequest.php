<?php

namespace App\Http\Requests\Admin;

use App\Models\BookingPlan;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateBookingPlanRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('edit booking plans') ?? false;
    }

    public function rules(): array
    {
        $bookingPlan = $this->route('booking_plan');

        return [
            'tour_booking_id' => [
                'required',
                'integer',
                'exists:tour_bookings,id',
                Rule::unique('booking_plans', 'tour_booking_id')
                    ->ignore($bookingPlan?->id)
                    ->whereNull('deleted_at'),
            ],

            'status' => [
                'required',
                'string',
                Rule::in(array_keys(BookingPlan::statuses())),
            ],

            'pickup_date' => ['nullable', 'date'],
            'pickup_time' => ['nullable', 'date_format:H:i'],
            'pickup_location' => ['nullable', 'string', 'max:255'],
            'dropoff_location' => ['nullable', 'string', 'max:255'],

            'final_price' => ['nullable', 'numeric', 'min:0', 'max:999999999.99'],
            'deposit_amount' => ['nullable', 'numeric', 'min:0', 'max:999999999.99'],
            'balance_amount' => ['nullable', 'numeric', 'min:0', 'max:999999999.99'],
            'currency' => ['required', 'string', 'max:10'],

            'internal_itinerary_notes' => ['nullable', 'string'],
            'hotel_notes' => ['nullable', 'string'],
            'vehicle_notes' => ['nullable', 'string'],
            'meal_notes' => ['nullable', 'string'],
            'special_arrangement_notes' => ['nullable', 'string'],

            'admin_checklist' => ['nullable', 'array'],
            'admin_checklist.*.label' => ['nullable', 'string', 'max:255'],
            'admin_checklist.*.checked' => ['nullable', 'boolean'],

            'customer_visible_note' => ['nullable', 'string'],
            'internal_admin_note' => ['nullable', 'string'],

            'assigned_user_id' => ['nullable', 'integer', 'exists:users,id'],
        ];
    }
}
