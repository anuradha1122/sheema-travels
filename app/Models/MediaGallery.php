<?php

namespace App\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class MediaGallery extends Model
{
    use HasUuid;
    use SoftDeletes;

    public const STATUS_DRAFT = 'draft';
    public const STATUS_PUBLISHED = 'published';
    public const STATUS_ARCHIVED = 'archived';

    public const CATEGORY_DESTINATION = 'destination';
    public const CATEGORY_WILDLIFE = 'wildlife';
    public const CATEGORY_BEACH = 'beach';
    public const CATEGORY_CULTURE = 'culture';
    public const CATEGORY_ADVENTURE = 'adventure';
    public const CATEGORY_HOTEL = 'hotel';
    public const CATEGORY_FOOD = 'food';
    public const CATEGORY_TRANSPORT = 'transport';
    public const CATEGORY_OTHER = 'other';

    protected $fillable = [
        'uuid',
        'destination_id',
        'tour_package_id',
        'title',
        'slug',
        'caption',
        'description',
        'category',
        'image_path',
        'alt_text',
        'status',
        'is_featured',
        'sort_order',
        'meta_title',
        'meta_description',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'is_featured' => 'boolean',
        'sort_order' => 'integer',
    ];

    public static function statuses(): array
    {
        return [
            self::STATUS_DRAFT => 'Draft',
            self::STATUS_PUBLISHED => 'Published',
            self::STATUS_ARCHIVED => 'Archived',
        ];
    }

    public static function categories(): array
    {
        return [
            self::CATEGORY_DESTINATION => 'Destination',
            self::CATEGORY_WILDLIFE => 'Wildlife',
            self::CATEGORY_BEACH => 'Beach',
            self::CATEGORY_CULTURE => 'Culture',
            self::CATEGORY_ADVENTURE => 'Adventure',
            self::CATEGORY_HOTEL => 'Hotel',
            self::CATEGORY_FOOD => 'Food',
            self::CATEGORY_TRANSPORT => 'Transport',
            self::CATEGORY_OTHER => 'Other',
        ];
    }

    public function destination(): BelongsTo
    {
        return $this->belongsTo(Destination::class);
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

    public function scopePublished(Builder $query): Builder
    {
        return $query->where('status', self::STATUS_PUBLISHED);
    }

    public function scopeFeatured(Builder $query): Builder
    {
        return $query->where('is_featured', true);
    }
}
