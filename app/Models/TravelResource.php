<?php

namespace App\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class TravelResource extends Model
{
    use HasUuid;
    use SoftDeletes;

    public const CATEGORY_TRAVEL_GUIDE = 'travel guide';
    public const CATEGORY_PACKING_LIST = 'packing list';
    public const CATEGORY_ITINERARY_GUIDE = 'itinerary guide';
    public const CATEGORY_DESTINATION_GUIDE = 'destination guide';
    public const CATEGORY_VISA_INFO = 'visa info';
    public const CATEGORY_CULTURE_GUIDE = 'culture guide';
    public const CATEGORY_SAFETY_TIPS = 'safety tips';

    public const STATUS_DRAFT = 'draft';
    public const STATUS_PUBLISHED = 'published';
    public const STATUS_ARCHIVED = 'archived';

    protected $fillable = [
        'title',
        'slug',
        'short_description',
        'description',
        'category',
        'file_path',
        'file_original_name',
        'file_mime_type',
        'file_size',
        'featured_image',
        'download_count',
        'status',
        'is_featured',
        'sort_order',
        'meta_title',
        'meta_description',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'file_size' => 'integer',
        'download_count' => 'integer',
        'is_featured' => 'boolean',
        'sort_order' => 'integer',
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

    public function scopePublished(Builder $query): Builder
    {
        return $query->where('status', self::STATUS_PUBLISHED);
    }

    public function scopeFeatured(Builder $query): Builder
    {
        return $query->where('is_featured', true);
    }

    public function scopeOrdered(Builder $query): Builder
    {
        return $query->orderBy('sort_order')->orderBy('title');
    }

    public function getFileSizeLabelAttribute(): string
    {
        if (! $this->file_size) {
            return 'No file';
        }

        if ($this->file_size >= 1048576) {
            return round($this->file_size / 1048576, 2) . ' MB';
        }

        return round($this->file_size / 1024, 2) . ' KB';
    }

    public static function categories(): array
    {
        return [
            self::CATEGORY_TRAVEL_GUIDE => 'Travel Guide',
            self::CATEGORY_PACKING_LIST => 'Packing List',
            self::CATEGORY_ITINERARY_GUIDE => 'Itinerary Guide',
            self::CATEGORY_DESTINATION_GUIDE => 'Destination Guide',
            self::CATEGORY_VISA_INFO => 'Visa Info',
            self::CATEGORY_CULTURE_GUIDE => 'Culture Guide',
            self::CATEGORY_SAFETY_TIPS => 'Safety Tips',
        ];
    }

    public static function statuses(): array
    {
        return [
            self::STATUS_DRAFT => 'Draft',
            self::STATUS_PUBLISHED => 'Published',
            self::STATUS_ARCHIVED => 'Archived',
        ];
    }
}
