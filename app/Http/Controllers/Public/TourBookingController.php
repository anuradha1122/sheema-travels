<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Http\Requests\Public\StoreTourBookingRequest;
use App\Mail\AdminBookingReceivedMail;
use App\Mail\PublicBookingReceivedMail;
use App\Models\Offer;
use App\Models\PackageBookingOption;
use App\Models\PromoCode;
use App\Models\SiteSetting;
use App\Models\TourBooking;
use App\Services\Notifications\AdminNotificationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Schema;

class TourBookingController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | Store Public Tour Booking
    |--------------------------------------------------------------------------
    */

    public function store(
        StoreTourBookingRequest $request
    ): RedirectResponse {
        $validated = $request->validated();

        /*
        |--------------------------------------------------------------------------
        | Validate Offer
        |--------------------------------------------------------------------------
        */

        if (! empty($validated['offer_id'])) {
            $offerExists = Offer::query()
                ->whereKey(
                    $validated['offer_id']
                )
                ->where(
                    'status',
                    Offer::STATUS_ACTIVE
                )
                ->where(function ($query) use ($validated) {
                    $query
                        ->whereNull('tour_package_id')
                        ->orWhere(
                            'tour_package_id',
                            $validated['tour_package_id']
                        );
                })
                ->exists();

            abort_unless(
                $offerExists,
                422,
                'The selected offer is not available.'
            );
        }

        /*
        |--------------------------------------------------------------------------
        | Validate Selected Hotel Comfort Level
        |--------------------------------------------------------------------------
        */

        $this->ensureSelectedOptionBelongsToPackage(
            $validated[
                'selected_hotel_option_id'
            ] ?? null,
            (int) $validated['tour_package_id'],
            PackageBookingOption::TYPE_HOTEL_LEVEL,
            'The selected hotel comfort level is not available for this package.'
        );

        /*
        |--------------------------------------------------------------------------
        | Validate Selected Room Type
        |--------------------------------------------------------------------------
        */

        $this->ensureSelectedOptionBelongsToPackage(
            $validated[
                'selected_room_type_option_id'
            ] ?? null,
            (int) $validated['tour_package_id'],
            PackageBookingOption::TYPE_ROOM_TYPE,
            'The selected room type is not available for this package.'
        );

        /*
        |--------------------------------------------------------------------------
        | Validate Selected Meal Plan
        |--------------------------------------------------------------------------
        */

        $this->ensureSelectedOptionBelongsToPackage(
            $validated[
                'selected_meal_plan_option_id'
            ] ?? null,
            (int) $validated['tour_package_id'],
            PackageBookingOption::TYPE_MEAL_PLAN,
            'The selected meal plan is not available for this package.'
        );

        /*
        |--------------------------------------------------------------------------
        | Validate Selected Vehicle
        |--------------------------------------------------------------------------
        */

        $this->ensureSelectedOptionBelongsToPackage(
            $validated[
                'selected_vehicle_option_id'
            ] ?? null,
            (int) $validated['tour_package_id'],
            PackageBookingOption::TYPE_VEHICLE_PREFERENCE,
            'The selected vehicle preference is not available for this package.'
        );

        /*
        |--------------------------------------------------------------------------
        | Promo Code
        |--------------------------------------------------------------------------
        */

        $appliedPromoCode =
            $this->applyPromoCodeToValidatedData(
                $validated
            );

        /*
        |--------------------------------------------------------------------------
        | Booking Defaults
        |--------------------------------------------------------------------------
        */

        $validated['children'] =
            $validated['children'] ?? 0;

        $validated['room_preference'] =
            $validated['room_preference']
            ?? TourBooking::ROOM_NOT_SURE;

        $validated['meal_plan'] =
            $validated['meal_plan']
            ?? TourBooking::MEAL_NOT_SURE;

        $validated['payment_status'] =
            TourBooking::PAYMENT_UNPAID;

        $validated['booking_status'] =
            TourBooking::STATUS_PENDING;

        /*
        |--------------------------------------------------------------------------
        | Selected Options Snapshot
        |--------------------------------------------------------------------------
        */

        $validated['selected_options_snapshot'] =
            $this->selectedOptionsSnapshot(
                $validated
            );

        /*
        |--------------------------------------------------------------------------
        | Create Booking
        |--------------------------------------------------------------------------
        */

        $tourBooking =
            TourBooking::create(
                $validated
            );

        /*
        |--------------------------------------------------------------------------
        | Promo Code Usage
        |--------------------------------------------------------------------------
        */

        if ($appliedPromoCode) {
            $appliedPromoCode
                ->incrementUsage();
        }

        /*
        |--------------------------------------------------------------------------
        | Send Emails
        |--------------------------------------------------------------------------
        */

        $this->sendBookingEmails(
            $tourBooking
        );

        /*
        |--------------------------------------------------------------------------
        | Admin Notification
        |--------------------------------------------------------------------------
        */

        app(
            AdminNotificationService::class
        )->notifyPermission(
            permission: 'view tour bookings',
            category:
                AdminNotificationService::CATEGORY_BOOKING,
            priority:
                AdminNotificationService::PRIORITY_HIGH,
            title: 'New booking received',
            message:
                $this->newBookingNotificationMessage(
                    $tourBooking
                ),
            actionUrl: route(
                'admin.tour-bookings.edit',
                $tourBooking->uuid
            ),
            actionLabel: 'View Booking',
            relatedType: TourBooking::class,
            relatedId: $tourBooking->id,
            relatedUuid: $tourBooking->uuid,
        );

        /*
        |--------------------------------------------------------------------------
        | Redirect Back
        |--------------------------------------------------------------------------
        */

        return back()
            ->with(
                'success',
                'Your booking request has been submitted successfully. Our team will contact you soon.'
            )
            ->with(
                'booking_reference',
                $tourBooking->uuid
            );
    }

    /*
    |--------------------------------------------------------------------------
    | Apply Promo Code
    |--------------------------------------------------------------------------
    */

    private function applyPromoCodeToValidatedData(
        array &$validated
    ): ?PromoCode {
        $promoCodeValue =
            $validated['promo_code']
            ?? null;

        if (empty($promoCodeValue)) {
            return null;
        }

        /*
        |--------------------------------------------------------------------------
        | Determine Original Price
        |--------------------------------------------------------------------------
        */

        $originalPrice = (float) (
            $validated['original_price']
            ?? $validated['final_price']
            ?? $validated['total_price']
            ?? 0
        );

        if ($originalPrice <= 0) {
            return null;
        }

        /*
        |--------------------------------------------------------------------------
        | Find Promo Code
        |--------------------------------------------------------------------------
        */

        $promoCode = PromoCode::query()
            ->where(
                'code',
                strtoupper(
                    trim($promoCodeValue)
                )
            )
            ->first();

        if (! $promoCode) {
            return null;
        }

        /*
        |--------------------------------------------------------------------------
        | Customer Email
        |--------------------------------------------------------------------------
        */

        $customerEmail =
            $validated['email']
            ?? $validated['customer_email']
            ?? $validated['guest_email']
            ?? $validated['contact_email']
            ?? null;

        $tourPackageId =
            $validated['tour_package_id']
            ?? null;

        /*
        |--------------------------------------------------------------------------
        | Verify Promo Code
        |--------------------------------------------------------------------------
        */

        if (
            ! $promoCode->isUsable(
                $originalPrice,
                $customerEmail,
                $tourPackageId
                    ? (int) $tourPackageId
                    : null
            )
        ) {
            return null;
        }

        /*
        |--------------------------------------------------------------------------
        | Calculate Discount
        |--------------------------------------------------------------------------
        */

        $discountAmount =
            $promoCode->calculateDiscount(
                $originalPrice
            );

        $finalPriceAfterDiscount =
            max(
                $originalPrice
                - $discountAmount,
                0
            );

        /*
        |--------------------------------------------------------------------------
        | Store Promo Fields Only If Columns Exist
        |--------------------------------------------------------------------------
        */

        if (
            Schema::hasColumn(
                'tour_bookings',
                'promo_code_id'
            )
        ) {
            $validated['promo_code_id'] =
                $promoCode->id;
        }

        if (
            Schema::hasColumn(
                'tour_bookings',
                'promo_code'
            )
        ) {
            $validated['promo_code'] =
                $promoCode->code;
        }

        if (
            Schema::hasColumn(
                'tour_bookings',
                'promo_discount_amount'
            )
        ) {
            $validated[
                'promo_discount_amount'
            ] = $discountAmount;
        }

        if (
            Schema::hasColumn(
                'tour_bookings',
                'original_price'
            )
        ) {
            $validated['original_price'] =
                $originalPrice;
        }

        if (
            Schema::hasColumn(
                'tour_bookings',
                'final_price_after_discount'
            )
        ) {
            $validated[
                'final_price_after_discount'
            ] = $finalPriceAfterDiscount;
        }

        return $promoCode;
    }

    /*
    |--------------------------------------------------------------------------
    | Ensure Selected Option Belongs To Package
    |--------------------------------------------------------------------------
    */

    private function ensureSelectedOptionBelongsToPackage(
        ?int $optionId,
        int $tourPackageId,
        string $type,
        string $message
    ): void {
        if (! $optionId) {
            return;
        }

        $exists =
            PackageBookingOption::query()
                ->whereKey($optionId)
                ->where(
                    'tour_package_id',
                    $tourPackageId
                )
                ->where(
                    'type',
                    $type
                )
                ->where(
                    'status',
                    PackageBookingOption::STATUS_ACTIVE
                )
                ->exists();

        abort_unless(
            $exists,
            422,
            $message
        );
    }

    /*
    |--------------------------------------------------------------------------
    | Selected Booking Options Snapshot
    |--------------------------------------------------------------------------
    */

    private function selectedOptionsSnapshot(
        array $validated
    ): array {
        /*
         * Collect all selected package option IDs.
         */
        $optionIds = collect([
            $validated[
                'selected_hotel_option_id'
            ] ?? null,

            $validated[
                'selected_room_type_option_id'
            ] ?? null,

            $validated[
                'selected_meal_plan_option_id'
            ] ?? null,

            $validated[
                'selected_vehicle_option_id'
            ] ?? null,
        ])
            ->filter()
            ->values();

        if ($optionIds->isEmpty()) {
            return [];
        }

        /*
         * Store a snapshot of the selections.
         *
         * This protects booking history if package options
         * are edited later.
         */
        return PackageBookingOption::query()
            ->whereIn(
                'id',
                $optionIds
            )
            ->get()
            ->mapWithKeys(
                function (
                    PackageBookingOption $option
                ) {
                    return [
                        $option->type => [
                            'id' =>
                                $option->id,

                            'uuid' =>
                                $option->uuid,

                            'type' =>
                                $option->type,

                            'title' =>
                                $option->title,

                            'subtitle' =>
                                $option->subtitle,

                            'description' =>
                                $option->description,

                            'star_rating' =>
                                $option->star_rating,

                            'capacity' =>
                                $option->capacity,

                            'price_type' =>
                                $option->price_type,

                            'extra_price' =>
                                $option->extra_price,

                            'currency' =>
                                $option->currency,
                        ],
                    ];
                }
            )
            ->all();
    }

    /*
    |--------------------------------------------------------------------------
    | Admin Notification Message
    |--------------------------------------------------------------------------
    */

    private function newBookingNotificationMessage(
        TourBooking $tourBooking
    ): string {
        $customerName =
            $tourBooking->customer_name
            ?: 'A customer';

        $travelDate =
            $tourBooking->travel_start_date
            ?? $tourBooking->travel_date
            ?? $tourBooking->start_date
            ?? null;

        if ($travelDate) {
            return "{$customerName} submitted a new booking request for {$travelDate}.";
        }

        return "{$customerName} submitted a new booking request.";
    }

    /*
    |--------------------------------------------------------------------------
    | Booking Emails
    |--------------------------------------------------------------------------
    */

    private function sendBookingEmails(
        TourBooking $tourBooking
    ): void {
        $this->sendCustomerBookingReceivedEmail(
            $tourBooking
        );

        $this->sendAdminBookingReceivedEmail(
            $tourBooking
        );
    }

    /*
    |--------------------------------------------------------------------------
    | Customer Booking Email
    |--------------------------------------------------------------------------
    */

    private function sendCustomerBookingReceivedEmail(
        TourBooking $tourBooking
    ): void {
        $customerEmail =
            $tourBooking->email
            ?? $tourBooking->customer_email
            ?? $tourBooking->guest_email
            ?? $tourBooking->contact_email
            ?? null;

        if (empty($customerEmail)) {
            return;
        }

        try {
            Mail::to(
                $customerEmail
            )->send(
                new PublicBookingReceivedMail(
                    $tourBooking
                )
            );
        } catch (\Throwable $exception) {
            Log::error(
                'Customer booking received email failed.',
                [
                    'tour_booking_id' =>
                        $tourBooking->id,

                    'tour_booking_uuid' =>
                        $tourBooking->uuid,

                    'customer_email' =>
                        $customerEmail,

                    'error' =>
                        $exception->getMessage(),
                ]
            );
        }
    }

    /*
    |--------------------------------------------------------------------------
    | Admin Booking Email
    |--------------------------------------------------------------------------
    */

    private function sendAdminBookingReceivedEmail(
        TourBooking $tourBooking
    ): void {
        $adminEmail =
            SiteSetting::current()->email;

        if (empty($adminEmail)) {
            Log::warning(
                'Admin booking email was not sent because Site Settings email is empty.',
                [
                    'tour_booking_id' =>
                        $tourBooking->id,

                    'tour_booking_uuid' =>
                        $tourBooking->uuid,
                ]
            );

            return;
        }

        try {
            Mail::to(
                $adminEmail
            )->send(
                new AdminBookingReceivedMail(
                    $tourBooking
                )
            );
        } catch (\Throwable $exception) {
            Log::error(
                'Admin booking received email failed.',
                [
                    'tour_booking_id' =>
                        $tourBooking->id,

                    'tour_booking_uuid' =>
                        $tourBooking->uuid,

                    'admin_email' =>
                        $adminEmail,

                    'error' =>
                        $exception->getMessage(),
                ]
            );
        }
    }
}
