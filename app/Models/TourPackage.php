<?php

namespace App\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class TourPackage extends Model
{
    use HasUuid;
    use SoftDeletes;
    use HasFactory;

    public const STATUS_ACTIVE = 'active';
    public const STATUS_INACTIVE = 'inactive';
    public const STATUS_DRAFT = 'draft';

    protected $fillable = [
        'uuid',
        'tour_category_id',
        'title',
        'slug',
        'short_description',
        'description',
        'duration_days',
        'duration_nights',
        'starting_price',
        'currency',
        'cover_image',
        'banner_image',
        'tour_type',
        'difficulty_level',
        'pickup_location',
        'dropoff_location',
        'latitude',
        'longitude',
        'is_featured',
        'is_popular',
        'status',
        'sort_order',
        'meta_title',
        'meta_description',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'duration_days' => 'integer',
        'duration_nights' => 'integer',
        'starting_price' => 'decimal:2',
        'latitude' => 'decimal:7',
        'longitude' => 'decimal:7',
        'is_featured' => 'boolean',
        'is_popular' => 'boolean',
        'sort_order' => 'integer',
    ];

    public function category(): BelongsTo
    {
        return $this->belongsTo(TourCategory::class, 'tour_category_id');
    }

    public function destinations(): BelongsToMany
    {
        return $this->belongsToMany(Destination::class, 'destination_tour_package')
            ->withPivot('sort_order')
            ->withTimestamps()
            ->orderByPivot('sort_order');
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
            self::STATUS_DRAFT => 'Draft',
        ];
    }

    public static function difficultyOptions(): array
    {
        return [
            'easy' => 'Easy',
            'moderate' => 'Moderate',
            'active' => 'Active',
            'challenging' => 'Challenging',
        ];
    }

    public static function tourTypeOptions(): array
    {
        return [
            'private' => 'Private Tour',
            'group' => 'Group Tour',
            'custom' => 'Custom Tour',
            'luxury' => 'Luxury Tour',
            'budget' => 'Budget Tour',
        ];
    }

    public function itineraries(): HasMany
    {
        return $this->hasMany(PackageItinerary::class, 'tour_package_id')
            ->orderBy('sort_order')
            ->orderBy('day_number');
    }

    public function galleries(): HasMany
    {
        return $this->hasMany(PackageGallery::class, 'tour_package_id')
            ->orderBy('sort_order');
    }

    public function inclusions(): HasMany
    {
        return $this->hasMany(PackageInclusion::class, 'tour_package_id')
            ->orderBy('type')
            ->orderBy('sort_order')
            ->orderBy('title');
    }

    public function themes(): BelongsToMany
    {
        return $this->belongsToMany(
            PackageTheme::class,
            'package_theme_tour_package',
            'tour_package_id',
            'package_theme_id'
        )
            ->withPivot('sort_order')
            ->withTimestamps()
            ->orderByPivot('sort_order');
    }

    public function quoteRequests(): HasMany
    {
        return $this->hasMany(QuoteRequest::class, 'tour_package_id');
    }

    public function reviews(): HasMany
    {
        return $this->hasMany(Review::class, 'tour_package_id')
            ->orderBy('sort_order')
            ->orderByDesc('created_at');
    }

    public function activeReviews(): HasMany
    {
        return $this->hasMany(Review::class, 'tour_package_id')
            ->where('status', Review::STATUS_ACTIVE)
            ->orderBy('sort_order')
            ->orderByDesc('created_at');
    }

    public function blogPosts(): HasMany
    {
        return $this->hasMany(BlogPost::class, 'tour_package_id')
            ->orderBy('sort_order')
            ->orderByDesc('published_at');
    }

    public function publishedBlogPosts(): HasMany
    {
        return $this->hasMany(BlogPost::class, 'tour_package_id')
            ->where('status', BlogPost::STATUS_PUBLISHED)
            ->orderBy('sort_order')
            ->orderByDesc('published_at');
    }

    public function offers(): HasMany
    {
        return $this->hasMany(Offer::class);
    }

    public function activeOffers(): HasMany
    {
        return $this->hasMany(Offer::class)
            ->where('status', Offer::STATUS_ACTIVE)
            ->orderBy('sort_order')
            ->orderBy('title');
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

    public function tourBookings(): HasMany
    {
        return $this->hasMany(TourBooking::class);
    }

    public function bookingOptions(): HasMany
    {
        return $this->hasMany(PackageBookingOption::class);
    }

    public function activeBookingOptions(): HasMany
    {
        return $this->hasMany(PackageBookingOption::class)
            ->where('status', PackageBookingOption::STATUS_ACTIVE)
            ->orderBy('type')
            ->orderByDesc('is_default')
            ->orderBy('sort_order')
            ->orderBy('title');
    }

    public function customerFeedback(): HasMany
    {
        return $this->hasMany(CustomerFeedback::class);
    }
}
