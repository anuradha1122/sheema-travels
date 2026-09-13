<?php

namespace App\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class PackageBookingOption extends Model
{
    use HasUuid;
    use SoftDeletes;

    public const TYPE_HOTEL_LEVEL = 'hotel_level';
    public const TYPE_VEHICLE_PREFERENCE = 'vehicle_preference';
    public const TYPE_MEAL_PLAN = 'meal_plan';
    public const TYPE_ROOM_TYPE = 'room_type';
    public const TYPE_ADDON = 'addon';
    public const TYPE_CUSTOM = 'custom';

    public const PRICE_INCLUDED = 'included';
    public const PRICE_PER_PERSON = 'per_person';
    public const PRICE_PER_BOOKING = 'per_booking';

    public const STATUS_ACTIVE = 'active';
    public const STATUS_INACTIVE = 'inactive';

    protected $fillable = [
        'uuid',
        'tour_package_id',
        'type',
        'title',
        'subtitle',
        'description',
        'star_rating',
        'capacity',
        'price_type',
        'extra_price',
        'currency',
        'is_default',
        'status',
        'sort_order',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'star_rating' => 'integer',
        'capacity' => 'integer',
        'extra_price' => 'decimal:2',
        'is_default' => 'boolean',
        'sort_order' => 'integer',
    ];

    public static function types(): array
    {
        return [
            self::TYPE_HOTEL_LEVEL => 'Hotel Comfort Level',
            self::TYPE_VEHICLE_PREFERENCE => 'Vehicle Preference',
            self::TYPE_MEAL_PLAN => 'Meal Plan',
            self::TYPE_ROOM_TYPE => 'Room Type',
            self::TYPE_ADDON => 'Add-on',
            self::TYPE_CUSTOM => 'Custom',
        ];
    }

    public static function priceTypes(): array
    {
        return [
            self::PRICE_INCLUDED => 'Included',
            self::PRICE_PER_PERSON => 'Per Person',
            self::PRICE_PER_BOOKING => 'Per Booking',
        ];
    }

    public static function statuses(): array
    {
        return [
            self::STATUS_ACTIVE => 'Active',
            self::STATUS_INACTIVE => 'Inactive',
        ];
    }

    public function tourPackage(): BelongsTo
    {
        return $this->belongsTo(TourPackage::class);
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function updater(): BelongsTo
    {
        return $this->belongsTo(User::class, 'updated_by');
    }

    public function scopeActive(Builder $query): Builder
    {
        return $query->where('status', self::STATUS_ACTIVE);
    }

    public function scopeOfType(Builder $query, string $type): Builder
    {
        return $query->where('type', $type);
    }
}
