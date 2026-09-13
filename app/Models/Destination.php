<?php

namespace App\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Destination extends Model
{
    use HasUuid;
    use SoftDeletes;

    public const STATUS_ACTIVE = 'active';
    public const STATUS_INACTIVE = 'inactive';

    protected $fillable = [
        'uuid',
        'name',
        'slug',
        'short_description',
        'description',
        'province',
        'district',
        'best_time_to_visit',
        'highlights',
        'latitude',
        'longitude',
        'featured_image',
        'banner_image',
        'is_featured',
        'status',
        'sort_order',
        'meta_title',
        'meta_description',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'latitude' => 'decimal:7',
        'longitude' => 'decimal:7',
        'is_featured' => 'boolean',
        'sort_order' => 'integer',
    ];

    public static function statusOptions(): array
    {
        return [
            self::STATUS_ACTIVE => 'Active',
            self::STATUS_INACTIVE => 'Inactive',
        ];
    }

    public function createdBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function updatedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'updated_by');
    }

    public function tourPackages(): BelongsToMany
    {
        return $this->belongsToMany(TourPackage::class, 'destination_tour_package')
            ->withPivot('sort_order')
            ->withTimestamps()
            ->orderByPivot('sort_order');
    }

    public function activeTourPackages(): BelongsToMany
    {
        return $this->belongsToMany(TourPackage::class, 'destination_tour_package')
            ->where('tour_packages.status', TourPackage::STATUS_ACTIVE)
            ->withPivot('sort_order')
            ->withTimestamps()
            ->orderByPivot('sort_order')
            ->orderBy('tour_packages.sort_order')
            ->orderBy('tour_packages.title');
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
        return $query
            ->orderBy('sort_order')
            ->orderBy('name');
    }

    public function mediaGalleries(): HasMany
    {
        return $this->hasMany(MediaGallery::class);
    }

    public function publishedMediaGalleries(): HasMany
    {
        return $this->hasMany(MediaGallery::class)
            ->where('status', MediaGallery::STATUS_PUBLISHED)
            ->orderBy('sort_order')
            ->orderBy('title');
    }

    public function hotels(): HasMany
    {
        return $this->hasMany(Hotel::class);
    }

    public function activeHotels(): HasMany
    {
        return $this->hasMany(Hotel::class)
            ->where('status', Hotel::STATUS_ACTIVE)
            ->orderByDesc('is_preferred_partner')
            ->orderByDesc('is_featured')
            ->orderBy('sort_order')
            ->orderBy('name');
    }
}
