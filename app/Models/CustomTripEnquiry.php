<?php

namespace App\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class CustomTripEnquiry extends Model
{
    use HasUuid;
    use SoftDeletes;

    public const STATUS_NEW = 'new';
    public const STATUS_CONTACTED = 'contacted';
    public const STATUS_PLANNING = 'planning';
    public const STATUS_QUOTED = 'quoted';
    public const STATUS_CONFIRMED = 'confirmed';
    public const STATUS_CANCELLED = 'cancelled';

    public const TRAVEL_STYLE_LUXURY = 'luxury';
    public const TRAVEL_STYLE_MID_RANGE = 'mid-range';
    public const TRAVEL_STYLE_BUDGET = 'budget';
    public const TRAVEL_STYLE_ADVENTURE = 'adventure';
    public const TRAVEL_STYLE_FAMILY = 'family';
    public const TRAVEL_STYLE_HONEYMOON = 'honeymoon';
    public const TRAVEL_STYLE_CULTURAL = 'cultural';
    public const TRAVEL_STYLE_WILDLIFE = 'wildlife';
    public const TRAVEL_STYLE_BEACH = 'beach';

    protected $fillable = [
        'customer_name',
        'email',
        'phone',
        'country',
        'preferred_destinations',
        'travel_start_date',
        'travel_end_date',
        'adults',
        'children',
        'budget_range',
        'accommodation_type',
        'travel_style',
        'message',
        'status',
        'admin_note',
        'contacted_at',
        'quoted_at',
        'confirmed_at',
        'cancelled_at',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'preferred_destinations' => 'array',
        'travel_start_date' => 'date',
        'travel_end_date' => 'date',
        'adults' => 'integer',
        'children' => 'integer',
        'contacted_at' => 'datetime',
        'quoted_at' => 'datetime',
        'confirmed_at' => 'datetime',
        'cancelled_at' => 'datetime',
    ];

    public function getRouteKeyName(): string
    {
        return 'uuid';
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function updater(): BelongsTo
    {
        return $this->belongsTo(User::class, 'updated_by');
    }

    public function scopeLatestFirst(Builder $query): Builder
    {
        return $query->latest();
    }

    public function scopeStatus(Builder $query, ?string $status): Builder
    {
        return $status ? $query->where('status', $status) : $query;
    }

    public static function statuses(): array
    {
        return [
            self::STATUS_NEW => 'New',
            self::STATUS_CONTACTED => 'Contacted',
            self::STATUS_PLANNING => 'Planning',
            self::STATUS_QUOTED => 'Quoted',
            self::STATUS_CONFIRMED => 'Confirmed',
            self::STATUS_CANCELLED => 'Cancelled',
        ];
    }

    public static function travelStyles(): array
    {
        return [
            self::TRAVEL_STYLE_LUXURY => 'Luxury',
            self::TRAVEL_STYLE_MID_RANGE => 'Mid-range',
            self::TRAVEL_STYLE_BUDGET => 'Budget',
            self::TRAVEL_STYLE_ADVENTURE => 'Adventure',
            self::TRAVEL_STYLE_FAMILY => 'Family',
            self::TRAVEL_STYLE_HONEYMOON => 'Honeymoon',
            self::TRAVEL_STYLE_CULTURAL => 'Cultural',
            self::TRAVEL_STYLE_WILDLIFE => 'Wildlife',
            self::TRAVEL_STYLE_BEACH => 'Beach',
        ];
    }

    public static function accommodationTypes(): array
    {
        return [
            'hotel' => 'Hotel',
            'boutique_hotel' => 'Boutique Hotel',
            'villa' => 'Villa',
            'resort' => 'Resort',
            'guest_house' => 'Guest House',
            'eco_lodge' => 'Eco Lodge',
            'mixed' => 'Mixed / Flexible',
        ];
    }

    public static function budgetRanges(): array
    {
        return [
            'under_1000' => 'Under USD 1,000',
            '1000_2500' => 'USD 1,000 - 2,500',
            '2500_5000' => 'USD 2,500 - 5,000',
            '5000_10000' => 'USD 5,000 - 10,000',
            'above_10000' => 'Above USD 10,000',
            'not_sure' => 'Not sure yet',
        ];
    }
}
