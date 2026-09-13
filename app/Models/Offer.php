<?php

namespace App\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Carbon;

class Offer extends Model
{
    use HasUuid;
    use SoftDeletes;

    public const DISCOUNT_TYPE_PERCENTAGE = 'percentage';
    public const DISCOUNT_TYPE_FIXED = 'fixed';
    public const DISCOUNT_TYPE_NONE = 'none';

    public const STATUS_DRAFT = 'draft';
    public const STATUS_ACTIVE = 'active';
    public const STATUS_EXPIRED = 'expired';
    public const STATUS_ARCHIVED = 'archived';

    protected $fillable = [
        'tour_package_id',
        'title',
        'slug',
        'short_description',
        'description',
        'featured_image',
        'banner_image',
        'discount_type',
        'discount_value',
        'start_date',
        'end_date',
        'promo_code',
        'status',
        'is_featured',
        'sort_order',
        'meta_title',
        'meta_description',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'start_date' => 'date',
        'end_date' => 'date',
        'discount_value' => 'decimal:2',
        'is_featured' => 'boolean',
        'sort_order' => 'integer',
    ];

    public function getRouteKeyName(): string
    {
        return 'uuid';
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

    public function scopeFeatured(Builder $query): Builder
    {
        return $query->where('is_featured', true);
    }

    public function scopeOrdered(Builder $query): Builder
    {
        return $query->orderBy('sort_order')->orderBy('title');
    }

    public function scopeCurrentlyValid(Builder $query): Builder
    {
        $today = Carbon::today();

        return $query
            ->where('status', self::STATUS_ACTIVE)
            ->where(function (Builder $dateQuery) use ($today) {
                $dateQuery
                    ->whereNull('start_date')
                    ->orWhereDate('start_date', '<=', $today);
            })
            ->where(function (Builder $dateQuery) use ($today) {
                $dateQuery
                    ->whereNull('end_date')
                    ->orWhereDate('end_date', '>=', $today);
            });
    }

    public function getDiscountLabelAttribute(): string
    {
        if ($this->discount_type === self::DISCOUNT_TYPE_PERCENTAGE && $this->discount_value) {
            return rtrim(rtrim((string) $this->discount_value, '0'), '.') . '% OFF';
        }

        if ($this->discount_type === self::DISCOUNT_TYPE_FIXED && $this->discount_value) {
            return 'Save ' . number_format((float) $this->discount_value, 2);
        }

        return 'Special Offer';
    }

    public function getIsExpiredAttribute(): bool
    {
        return $this->end_date !== null && $this->end_date->isPast();
    }

    public static function discountTypes(): array
    {
        return [
            self::DISCOUNT_TYPE_PERCENTAGE => 'Percentage',
            self::DISCOUNT_TYPE_FIXED => 'Fixed Amount',
            self::DISCOUNT_TYPE_NONE => 'No Discount',
        ];
    }

    public static function statuses(): array
    {
        return [
            self::STATUS_DRAFT => 'Draft',
            self::STATUS_ACTIVE => 'Active',
            self::STATUS_EXPIRED => 'Expired',
            self::STATUS_ARCHIVED => 'Archived',
        ];
    }

    public function tourBookings(): HasMany
    {
        return $this->hasMany(TourBooking::class);
    }
}
