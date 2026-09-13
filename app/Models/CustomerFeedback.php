<?php

namespace App\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class CustomerFeedback extends Model
{
    use HasUuid;
    use SoftDeletes;

    public const STATUS_NEW = 'new';
    public const STATUS_REVIEWED = 'reviewed';
    public const STATUS_APPROVED = 'approved';
    public const STATUS_REJECTED = 'rejected';
    public const STATUS_CONVERTED = 'converted';

    protected $table = 'customer_feedback';

    protected $fillable = [
        'uuid',
        'tour_booking_id',
        'tour_package_id',

        'customer_name',
        'customer_email',
        'customer_phone',
        'customer_country',

        'overall_rating',
        'booking_process_rating',
        'transport_rating',
        'hotel_rating',
        'itinerary_rating',
        'communication_rating',
        'value_for_money_rating',

        'what_went_well',
        'what_can_improve',
        'public_review_text',
        'private_feedback',

        'status',
        'is_public',

        'converted_review_id',
        'converted_at',

        'reviewed_by',
        'reviewed_at',
        'admin_note',
    ];

    protected $casts = [
        'overall_rating' => 'integer',
        'booking_process_rating' => 'integer',
        'transport_rating' => 'integer',
        'hotel_rating' => 'integer',
        'itinerary_rating' => 'integer',
        'communication_rating' => 'integer',
        'value_for_money_rating' => 'integer',
        'is_public' => 'boolean',
        'converted_at' => 'datetime',
        'reviewed_at' => 'datetime',
    ];

    public static function statuses(): array
    {
        return [
            self::STATUS_NEW => 'New',
            self::STATUS_REVIEWED => 'Reviewed',
            self::STATUS_APPROVED => 'Approved',
            self::STATUS_REJECTED => 'Rejected',
            self::STATUS_CONVERTED => 'Converted',
        ];
    }

    public static function ratingLabels(): array
    {
        return [
            1 => 'Poor',
            2 => 'Fair',
            3 => 'Good',
            4 => 'Very Good',
            5 => 'Excellent',
        ];
    }

    public function tourBooking(): BelongsTo
    {
        return $this->belongsTo(TourBooking::class);
    }

    public function tourPackage(): BelongsTo
    {
        return $this->belongsTo(TourPackage::class);
    }

    public function convertedReview(): BelongsTo
    {
        return $this->belongsTo(Review::class, 'converted_review_id');
    }

    public function reviewedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'reviewed_by');
    }
}
