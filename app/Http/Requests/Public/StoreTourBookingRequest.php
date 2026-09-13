<?php

namespace App\Http\Requests\Public;

use App\Models\PackageBookingOption;
use App\Models\TourBooking;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreTourBookingRequest extends FormRequest
{
    /*
    |--------------------------------------------------------------------------
    | Authorization
    |--------------------------------------------------------------------------
    */

    public function authorize(): bool
    {
        return true;
    }

    /*
    |--------------------------------------------------------------------------
    | Prepare Data
    |--------------------------------------------------------------------------
    */

    protected function prepareForValidation(): void
    {
        /*
         * Some frontend versions send "message".
         * The booking table/controller uses "special_requirements".
         */
        if (
            $this->filled('message')
            && ! $this->filled('special_requirements')
        ) {
            $this->merge([
                'special_requirements' =>
                    $this->input('message'),
            ]);
        }

        /*
         * Normalise blank option IDs.
         *
         * React can send "" for unselected values.
         * Converting them to null keeps nullable/integer validation clean.
         */
        $this->merge([
            'selected_hotel_option_id' =>
                $this->filled('selected_hotel_option_id')
                    ? $this->input('selected_hotel_option_id')
                    : null,

            'selected_room_type_option_id' =>
                $this->filled('selected_room_type_option_id')
                    ? $this->input('selected_room_type_option_id')
                    : null,

            'selected_meal_plan_option_id' =>
                $this->filled('selected_meal_plan_option_id')
                    ? $this->input('selected_meal_plan_option_id')
                    : null,

            'selected_vehicle_option_id' =>
                $this->filled('selected_vehicle_option_id')
                    ? $this->input('selected_vehicle_option_id')
                    : null,
        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | Validation Rules
    |--------------------------------------------------------------------------
    */

    public function rules(): array
    {
        return [

            /*
            |--------------------------------------------------------------------------
            | Package / Offer
            |--------------------------------------------------------------------------
            */

            'tour_package_id' => [
                'required',
                'integer',
                'exists:tour_packages,id',
            ],

            'offer_id' => [
                'nullable',
                'integer',
                'exists:offers,id',
            ],

            /*
            |--------------------------------------------------------------------------
            | Selected Hotel Comfort Level
            |--------------------------------------------------------------------------
            */

            'selected_hotel_option_id' => [
                'nullable',
                'integer',

                Rule::exists(
                    'package_booking_options',
                    'id'
                )
                    ->where(
                        'type',
                        PackageBookingOption::TYPE_HOTEL_LEVEL
                    )
                    ->where(
                        'status',
                        PackageBookingOption::STATUS_ACTIVE
                    ),
            ],

            /*
            |--------------------------------------------------------------------------
            | Selected Room Type
            |--------------------------------------------------------------------------
            */

            'selected_room_type_option_id' => [
                'nullable',
                'integer',

                Rule::exists(
                    'package_booking_options',
                    'id'
                )
                    ->where(
                        'type',
                        PackageBookingOption::TYPE_ROOM_TYPE
                    )
                    ->where(
                        'status',
                        PackageBookingOption::STATUS_ACTIVE
                    ),
            ],

            /*
            |--------------------------------------------------------------------------
            | Selected Meal Plan
            |--------------------------------------------------------------------------
            */

            'selected_meal_plan_option_id' => [
                'nullable',
                'integer',

                Rule::exists(
                    'package_booking_options',
                    'id'
                )
                    ->where(
                        'type',
                        PackageBookingOption::TYPE_MEAL_PLAN
                    )
                    ->where(
                        'status',
                        PackageBookingOption::STATUS_ACTIVE
                    ),
            ],

            /*
            |--------------------------------------------------------------------------
            | Selected Vehicle Preference
            |--------------------------------------------------------------------------
            */

            'selected_vehicle_option_id' => [
                'nullable',
                'integer',

                Rule::exists(
                    'package_booking_options',
                    'id'
                )
                    ->where(
                        'type',
                        PackageBookingOption::TYPE_VEHICLE_PREFERENCE
                    )
                    ->where(
                        'status',
                        PackageBookingOption::STATUS_ACTIVE
                    ),
            ],

            /*
            |--------------------------------------------------------------------------
            | Customer Details
            |--------------------------------------------------------------------------
            */

            'customer_name' => [
                'required',
                'string',
                'max:255',
            ],

            'email' => [
                'nullable',
                'email',
                'max:255',
            ],

            'phone' => [
                'required',
                'string',
                'max:50',
            ],

            'country' => [
                'nullable',
                'string',
                'max:100',
            ],

            /*
            |--------------------------------------------------------------------------
            | Travel Details
            |--------------------------------------------------------------------------
            */

            'travel_start_date' => [
                'required',
                'date',
                'after_or_equal:today',
            ],

            'travel_end_date' => [
                'nullable',
                'date',
                'after_or_equal:travel_start_date',
            ],

            'adults' => [
                'required',
                'integer',
                'min:1',
                'max:100',
            ],

            'children' => [
                'nullable',
                'integer',
                'min:0',
                'max:100',
            ],

            /*
            |--------------------------------------------------------------------------
            | Legacy Room Preference
            |--------------------------------------------------------------------------
            |
            | Keep this for backward compatibility with your existing
            | tour_bookings column and admin UI.
            |
            */

            'room_preference' => [
                'required',
                'string',

                Rule::in(
                    array_keys(
                        TourBooking::roomPreferences()
                    )
                ),
            ],

            /*
            |--------------------------------------------------------------------------
            | Legacy Meal Plan
            |--------------------------------------------------------------------------
            |
            | Package-specific meal selection is stored using:
            | selected_meal_plan_option_id
            |
            | This field remains for compatibility.
            |
            */

            'meal_plan' => [
                'required',
                'string',

                Rule::in(
                    array_keys(
                        TourBooking::mealPlans()
                    )
                ),
            ],

            /*
            |--------------------------------------------------------------------------
            | Pickup / Requirements
            |--------------------------------------------------------------------------
            */

            'pickup_location' => [
                'nullable',
                'string',
                'max:255',
            ],

            'special_requirements' => [
                'nullable',
                'string',
                'max:3000',
            ],

            /*
             * Older/newer frontend compatibility.
             *
             * "message" is converted to special_requirements
             * inside prepareForValidation().
             */
            'message' => [
                'nullable',
                'string',
                'max:3000',
            ],

            /*
            |--------------------------------------------------------------------------
            | Promo Code
            |--------------------------------------------------------------------------
            |
            | The public controller performs the actual promo-code
            | validity and pricing checks.
            |
            */

            'promo_code' => [
                'nullable',
                'string',
                'max:100',
            ],

            'promo_code_id' => [
                'nullable',
                'integer',
            ],

            'promo_discount_amount' => [
                'nullable',
                'numeric',
                'min:0',
            ],

            'original_price' => [
                'nullable',
                'numeric',
                'min:0',
            ],

            'final_price_after_discount' => [
                'nullable',
                'numeric',
                'min:0',
            ],

            /*
            |--------------------------------------------------------------------------
            | Add-ons
            |--------------------------------------------------------------------------
            |
            | Frontend already sends this array.
            | It is not stored in tour_bookings yet, so the controller
            | should either ignore it or later snapshot/store it.
            |
            */

            'selected_addon_option_ids' => [
                'nullable',
                'array',
            ],

            'selected_addon_option_ids.*' => [
                'integer',

                Rule::exists(
                    'package_booking_options',
                    'id'
                )
                    ->where(
                        'type',
                        PackageBookingOption::TYPE_ADDON
                    )
                    ->where(
                        'status',
                        PackageBookingOption::STATUS_ACTIVE
                    ),
            ],
        ];
    }

    /*
    |--------------------------------------------------------------------------
    | Validation Messages
    |--------------------------------------------------------------------------
    */

    public function messages(): array
    {
        return [
            'tour_package_id.required' =>
                'Tour package is required.',

            'tour_package_id.exists' =>
                'The selected tour package could not be found.',

            'customer_name.required' =>
                'Your name is required.',

            'phone.required' =>
                'Phone or WhatsApp number is required.',

            'travel_start_date.required' =>
                'Travel start date is required.',

            'travel_start_date.after_or_equal' =>
                'Travel start date must be today or a future date.',

            'travel_end_date.after_or_equal' =>
                'Travel end date must be after or equal to the start date.',

            'adults.required' =>
                'Please enter the number of adults.',

            'adults.min' =>
                'At least one adult is required.',

            'room_preference.required' =>
                'Please select a room preference.',

            'room_preference.in' =>
                'Please select a valid room preference.',

            'meal_plan.required' =>
                'Please select a meal plan.',

            'meal_plan.in' =>
                'Please select a valid meal plan.',

            'selected_hotel_option_id.exists' =>
                'The selected hotel comfort level is not available.',

            'selected_room_type_option_id.exists' =>
                'The selected room type is not available.',

            'selected_meal_plan_option_id.exists' =>
                'The selected meal plan is not available.',

            'selected_vehicle_option_id.exists' =>
                'The selected vehicle preference is not available.',

            'selected_addon_option_ids.*.exists' =>
                'One of the selected add-ons is not available.',
        ];
    }

    /*
    |--------------------------------------------------------------------------
    | Validated Data
    |--------------------------------------------------------------------------
    */

    public function validated(
        $key = null,
        $default = null
    ): mixed {
        $validated =
            parent::validated(
                $key,
                $default
            );

        if (is_array($validated)) {

            /*
             * "message" is only an alias for special_requirements.
             */
            unset(
                $validated['message']
            );

            /*
             * Add-ons are not currently a tour_bookings column.
             *
             * Do not allow TourBooking::create() to receive this array.
             * We can later incorporate it into selected_options_snapshot.
             */
            unset(
                $validated[
                    'selected_addon_option_ids'
                ]
            );
        }

        return $validated;
    }
}
