<?php

namespace App\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class Hotel extends Model
{
    use HasUuid;
    use SoftDeletes;

    public const STATUS_DRAFT = 'draft';
    public const STATUS_ACTIVE = 'active';
    public const STATUS_INACTIVE = 'inactive';
    public const STATUS_ARCHIVED = 'archived';

    public const TYPE_HOTEL = 'hotel';
    public const TYPE_VILLA = 'villa';
    public const TYPE_BOUTIQUE_HOTEL = 'boutique hotel';
    public const TYPE_GUEST_HOUSE = 'guest house';
    public const TYPE_RESORT = 'resort';
    public const TYPE_HOMESTAY = 'homestay';
    public const TYPE_APARTMENT = 'apartment';
    public const TYPE_ECO_LODGE = 'eco lodge';

    public const PRICE_BUDGET = 'budget';
    public const PRICE_MID_RANGE = 'mid-range';
    public const PRICE_LUXURY = 'luxury';
    public const PRICE_PREMIUM = 'premium';

    protected $fillable = [
        'uuid',
        'destination_id',
        'name',
        'slug',
        'short_description',
        'description',
        'featured_image',
        'gallery_images',
        'address',
        'city',
        'district',
        'province',
        'star_rating',
        'accommodation_type',
        'price_range',
        'contact_email',
        'contact_phone',
        'website_url',
        'latitude',
        'longitude',
        'amenities',
        'check_in_time',
        'check_out_time',
        'status',
        'is_featured',
        'is_preferred_partner',
        'sort_order',
        'meta_title',
        'meta_description',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'gallery_images' => 'array',
        'amenities' => 'array',
        'star_rating' => 'integer',
        'latitude' => 'decimal:7',
        'longitude' => 'decimal:7',
        'is_featured' => 'boolean',
        'is_preferred_partner' => 'boolean',
        'sort_order' => 'integer',
        'check_in_time' => 'datetime:H:i',
        'check_out_time' => 'datetime:H:i',
    ];

    public static function statuses(): array
    {
        return [
            self::STATUS_DRAFT => 'Draft',
            self::STATUS_ACTIVE => 'Active',
            self::STATUS_INACTIVE => 'Inactive',
            self::STATUS_ARCHIVED => 'Archived',
        ];
    }

    public static function accommodationTypes(): array
    {
        return [
            self::TYPE_HOTEL => 'Hotel',
            self::TYPE_VILLA => 'Villa',
            self::TYPE_BOUTIQUE_HOTEL => 'Boutique Hotel',
            self::TYPE_GUEST_HOUSE => 'Guest House',
            self::TYPE_RESORT => 'Resort',
            self::TYPE_HOMESTAY => 'Homestay',
            self::TYPE_APARTMENT => 'Apartment',
            self::TYPE_ECO_LODGE => 'Eco Lodge',
        ];
    }

    public static function priceRanges(): array
    {
        return [
            self::PRICE_BUDGET => 'Budget',
            self::PRICE_MID_RANGE => 'Mid-range',
            self::PRICE_LUXURY => 'Luxury',
            self::PRICE_PREMIUM => 'Premium',
        ];
    }

    public static function starRatings(): array
    {
        return [
            1 => '1 Star',
            2 => '2 Stars',
            3 => '3 Stars',
            4 => '4 Stars',
            5 => '5 Stars',
        ];
    }

    public function destination(): BelongsTo
    {
        return $this->belongsTo(Destination::class);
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

    public function scopeFeatured(Builder $query): Builder
    {
        return $query->where('is_featured', true);
    }

    public function scopePreferredPartner(Builder $query): Builder
    {
        return $query->where('is_preferred_partner', true);
    }
}
