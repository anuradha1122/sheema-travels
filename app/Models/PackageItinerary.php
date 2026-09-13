<?php

namespace App\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class PackageItinerary extends Model
{
    use HasUuid;
    use SoftDeletes;

    public const STATUS_ACTIVE = 'active';
    public const STATUS_INACTIVE = 'inactive';

    protected $fillable = [
        'uuid',
        'tour_package_id',
        'day_number',
        'title',
        'location_name',
        'latitude',
        'longitude',
        'description',
        'activities',
        'highlights',
        'accommodation',
        'meal_plan',
        'travel_time',
        'transport_mode',
        'image',
        'status',
        'sort_order',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'day_number' => 'integer',
        'latitude' => 'decimal:7',
        'longitude' => 'decimal:7',
        'activities' => 'array',
        'highlights' => 'array',
        'sort_order' => 'integer',
    ];

    public function tourPackage(): BelongsTo
    {
        return $this->belongsTo(TourPackage::class, 'tour_package_id');
    }

    public function createdBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function updatedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'updated_by');
    }

    public static function statusOptions(): array
    {
        return [
            self::STATUS_ACTIVE => 'Active',
            self::STATUS_INACTIVE => 'Inactive',
        ];
    }

    public function galleries(): HasMany
    {
        return $this->hasMany(PackageItineraryGallery::class, 'package_itinerary_id')
            ->orderBy('sort_order')
            ->orderBy('id');
    }
}
