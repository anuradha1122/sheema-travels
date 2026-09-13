<?php

namespace App\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\SoftDeletes;

class TourBooking extends Model
{
    use HasUuid;
    use SoftDeletes;

    /*
    |--------------------------------------------------------------------------
    | Room Preferences
    |--------------------------------------------------------------------------
    */

    public const ROOM_SINGLE = 'single';
    public const ROOM_DOUBLE = 'double';
    public const ROOM_TWIN = 'twin';
    public const ROOM_TRIPLE = 'triple';
    public const ROOM_FAMILY = 'family';
    public const ROOM_NOT_SURE = 'not sure';

    /*
    |--------------------------------------------------------------------------
    | Meal Plans
    |--------------------------------------------------------------------------
    */

    public const MEAL_ROOM_ONLY = 'room only';
    public const MEAL_BREAKFAST = 'breakfast only';
    public const MEAL_HALF_BOARD = 'half board';
    public const MEAL_FULL_BOARD = 'full board';
    public const MEAL_ALL_INCLUSIVE = 'all inclusive';
    public const MEAL_NOT_SURE = 'not sure';

    /*
    |--------------------------------------------------------------------------
    | Payment Statuses
    |--------------------------------------------------------------------------
    */

    public const PAYMENT_UNPAID = 'unpaid';
    public const PAYMENT_DEPOSIT_PAID = 'deposit paid';
    public const PAYMENT_PAID = 'paid';
    public const PAYMENT_REFUNDED = 'refunded';

    /*
    |--------------------------------------------------------------------------
    | Booking Statuses
    |--------------------------------------------------------------------------
    */

    public const STATUS_PENDING = 'pending';
    public const STATUS_REVIEWED = 'reviewed';
    public const STATUS_CONFIRMED = 'confirmed';
    public const STATUS_CANCELLED = 'cancelled';
    public const STATUS_COMPLETED = 'completed';

    /*
    |--------------------------------------------------------------------------
    | Fillable
    |--------------------------------------------------------------------------
    */

    protected $fillable = [
        'uuid',

        'tour_package_id',
        'offer_id',

        'customer_name',
        'email',
        'phone',
        'country',

        'travel_start_date',
        'travel_end_date',

        'adults',
        'children',

        /*
        |--------------------------------------------------------------------------
        | Legacy / Simple Preferences
        |--------------------------------------------------------------------------
        */

        'room_preference',
        'meal_plan',

        'pickup_location',
        'special_requirements',

        /*
        |--------------------------------------------------------------------------
        | Selected Package Booking Options
        |--------------------------------------------------------------------------
        */

        'selected_hotel_option_id',
        'selected_room_type_option_id',
        'selected_meal_plan_option_id',
        'selected_vehicle_option_id',

        'selected_options_snapshot',

        /*
        |--------------------------------------------------------------------------
        | Pricing / Booking Management
        |--------------------------------------------------------------------------
        */

        'estimated_total',

        'payment_status',
        'booking_status',

        'admin_note',

        /*
        |--------------------------------------------------------------------------
        | Promo Code / Pricing
        |--------------------------------------------------------------------------
        */

        'promo_code_id',
        'promo_code',
        'promo_discount_amount',
        'original_price',
        'final_price_after_discount',

        /*
        |--------------------------------------------------------------------------
        | Timeline
        |--------------------------------------------------------------------------
        */

        'confirmed_at',
        'cancelled_at',

        /*
        |--------------------------------------------------------------------------
        | Audit
        |--------------------------------------------------------------------------
        */

        'created_by',
        'updated_by',
    ];

    /*
    |--------------------------------------------------------------------------
    | Casts
    |--------------------------------------------------------------------------
    */

    protected $casts = [
        'travel_start_date' => 'date',
        'travel_end_date' => 'date',

        'adults' => 'integer',
        'children' => 'integer',

        'estimated_total' => 'decimal:2',

        'selected_options_snapshot' => 'array',

        'promo_discount_amount' => 'decimal:2',
        'original_price' => 'decimal:2',
        'final_price_after_discount' => 'decimal:2',

        'confirmed_at' => 'datetime',
        'cancelled_at' => 'datetime',
    ];

    /*
    |--------------------------------------------------------------------------
    | Room Preference Options
    |--------------------------------------------------------------------------
    */

    public static function roomPreferences(): array
    {
        return [
            self::ROOM_SINGLE => 'Single',
            self::ROOM_DOUBLE => 'Double',
            self::ROOM_TWIN => 'Twin',
            self::ROOM_TRIPLE => 'Triple',
            self::ROOM_FAMILY => 'Family',
            self::ROOM_NOT_SURE => 'Not sure',
        ];
    }

    /*
    |--------------------------------------------------------------------------
    | Meal Plan Options
    |--------------------------------------------------------------------------
    */

    public static function mealPlans(): array
    {
        return [
            self::MEAL_ROOM_ONLY => 'Room Only',
            self::MEAL_BREAKFAST => 'Breakfast Only',
            self::MEAL_HALF_BOARD => 'Half Board',
            self::MEAL_FULL_BOARD => 'Full Board',
            self::MEAL_ALL_INCLUSIVE => 'All Inclusive',
            self::MEAL_NOT_SURE => 'Not sure',
        ];
    }

    /*
    |--------------------------------------------------------------------------
    | Payment Status Options
    |--------------------------------------------------------------------------
    */

    public static function paymentStatuses(): array
    {
        return [
            self::PAYMENT_UNPAID => 'Unpaid',
            self::PAYMENT_DEPOSIT_PAID => 'Deposit paid',
            self::PAYMENT_PAID => 'Paid',
            self::PAYMENT_REFUNDED => 'Refunded',
        ];
    }

    /*
    |--------------------------------------------------------------------------
    | Booking Status Options
    |--------------------------------------------------------------------------
    */

    public static function bookingStatuses(): array
    {
        return [
            self::STATUS_PENDING => 'Pending',
            self::STATUS_REVIEWED => 'Reviewed',
            self::STATUS_CONFIRMED => 'Confirmed',
            self::STATUS_CANCELLED => 'Cancelled',
            self::STATUS_COMPLETED => 'Completed',
        ];
    }

    /*
    |--------------------------------------------------------------------------
    | Core Relationships
    |--------------------------------------------------------------------------
    */

    public function tourPackage(): BelongsTo
    {
        return $this->belongsTo(
            TourPackage::class
        );
    }

    public function offer(): BelongsTo
    {
        return $this->belongsTo(
            Offer::class
        );
    }

    /*
    |--------------------------------------------------------------------------
    | Package Booking Option Relationships
    |--------------------------------------------------------------------------
    */

    public function selectedHotelOption(): BelongsTo
    {
        return $this->belongsTo(
            PackageBookingOption::class,
            'selected_hotel_option_id'
        );
    }

    public function selectedRoomTypeOption(): BelongsTo
    {
        return $this->belongsTo(
            PackageBookingOption::class,
            'selected_room_type_option_id'
        );
    }

    public function selectedMealPlanOption(): BelongsTo
    {
        return $this->belongsTo(
            PackageBookingOption::class,
            'selected_meal_plan_option_id'
        );
    }

    public function selectedVehicleOption(): BelongsTo
    {
        return $this->belongsTo(
            PackageBookingOption::class,
            'selected_vehicle_option_id'
        );
    }

    /*
    |--------------------------------------------------------------------------
    | Promo Code
    |--------------------------------------------------------------------------
    */

    public function promoCode(): BelongsTo
    {
        return $this->belongsTo(
            PromoCode::class,
            'promo_code_id'
        );
    }

    /*
    |--------------------------------------------------------------------------
    | Audit Relationships
    |--------------------------------------------------------------------------
    */

    public function creator(): BelongsTo
    {
        return $this->belongsTo(
            User::class,
            'created_by'
        );
    }

    public function updater(): BelongsTo
    {
        return $this->belongsTo(
            User::class,
            'updated_by'
        );
    }

    /*
    |--------------------------------------------------------------------------
    | Booking Planning / Payments / Documents
    |--------------------------------------------------------------------------
    */

    public function bookingPlan(): HasOne
    {
        return $this->hasOne(
            BookingPlan::class
        );
    }

    public function bookingPayments(): HasMany
    {
        return $this->hasMany(
            BookingPayment::class
        );
    }

    public function bookingDocuments(): HasMany
    {
        return $this->hasMany(
            BookingDocument::class
        );
    }

    public function bookingCommunications(): HasMany
    {
        return $this->hasMany(
            BookingCommunication::class
        );
    }

    public function customerFeedback(): HasMany
    {
        return $this->hasMany(
            CustomerFeedback::class
        );
    }

    public function financialDocuments(): HasMany
    {
        return $this->hasMany(
            BookingFinancialDocument::class
        );
    }

    /*
    |--------------------------------------------------------------------------
    | Scopes
    |--------------------------------------------------------------------------
    */

    public function scopePending(
        Builder $query
    ): Builder {
        return $query->where(
            'booking_status',
            self::STATUS_PENDING
        );
    }

    public function scopeConfirmed(
        Builder $query
    ): Builder {
        return $query->where(
            'booking_status',
            self::STATUS_CONFIRMED
        );
    }
}
