<?php

namespace App\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;

class BookingPlan extends Model
{
    use HasFactory;
    use HasUuid;
    use SoftDeletes;

    public const STATUS_DRAFT = 'draft';
    public const STATUS_PLANNING = 'planning';
    public const STATUS_QUOTED = 'quoted';
    public const STATUS_CONFIRMED = 'confirmed';
    public const STATUS_CANCELLED = 'cancelled';
    public const STATUS_COMPLETED = 'completed';

    protected $fillable = [
        'uuid',
        'tour_booking_id',
        'status',
        'pickup_date',
        'pickup_time',
        'pickup_location',
        'dropoff_location',
        'final_price',
        'deposit_amount',
        'balance_amount',
        'currency',
        'internal_itinerary_notes',
        'hotel_notes',
        'vehicle_notes',
        'meal_notes',
        'special_arrangement_notes',
        'admin_checklist',
        'customer_visible_note',
        'internal_admin_note',
        'assigned_user_id',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'pickup_date' => 'date',
        'pickup_time' => 'datetime:H:i',
        'final_price' => 'decimal:2',
        'deposit_amount' => 'decimal:2',
        'balance_amount' => 'decimal:2',
        'admin_checklist' => 'array',
    ];

    public static function statuses(): array
    {
        return [
            self::STATUS_DRAFT => 'Draft',
            self::STATUS_PLANNING => 'Planning',
            self::STATUS_QUOTED => 'Quoted',
            self::STATUS_CONFIRMED => 'Confirmed',
            self::STATUS_CANCELLED => 'Cancelled',
            self::STATUS_COMPLETED => 'Completed',
        ];
    }

    public function tourBooking(): BelongsTo
    {
        return $this->belongsTo(TourBooking::class);
    }

    public function assignedUser(): BelongsTo
    {
        return $this->belongsTo(User::class, 'assigned_user_id');
    }

    public function createdBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function updatedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'updated_by');
    }

    public function bookingPayments(): HasMany
    {
        return $this->hasMany(BookingPayment::class);
    }

    public function bookingDocuments(): HasMany
    {
        return $this->hasMany(BookingDocument::class);
    }

    public function bookingCommunications(): HasMany
    {
        return $this->hasMany(BookingCommunication::class);
    }
}
