<?php

namespace App\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Support\Facades\Storage;

class BookingDocument extends Model
{
    use HasFactory;
    use HasUuid;
    use SoftDeletes;

    public const TYPE_BOOKING_CONFIRMATION = 'booking_confirmation';
    public const TYPE_PAYMENT_RECEIPT = 'payment_receipt';
    public const TYPE_TRAVEL_VOUCHER = 'travel_voucher';
    public const TYPE_HOTEL_VOUCHER = 'hotel_voucher';
    public const TYPE_VEHICLE_VOUCHER = 'vehicle_voucher';
    public const TYPE_INTERNAL_TRIP_SUMMARY = 'internal_trip_summary';
    public const TYPE_OTHER = 'other';

    public const STATUS_DRAFT = 'draft';
    public const STATUS_ISSUED = 'issued';
    public const STATUS_SENT = 'sent';
    public const STATUS_CANCELLED = 'cancelled';

    protected $fillable = [
        'uuid',
        'tour_booking_id',
        'booking_plan_id',
        'booking_payment_id',
        'document_type',
        'status',
        'title',
        'document_number',
        'issue_date',
        'valid_from',
        'valid_until',
        'document_content',
        'customer_visible_note',
        'internal_admin_note',
        'generated_file_path',
        'sent_at',
        'issued_by',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'issue_date' => 'date',
        'valid_from' => 'date',
        'valid_until' => 'date',
        'sent_at' => 'datetime',
    ];

    public static function documentTypes(): array
    {
        return [
            self::TYPE_BOOKING_CONFIRMATION => 'Booking Confirmation',
            self::TYPE_PAYMENT_RECEIPT => 'Payment Receipt',
            self::TYPE_TRAVEL_VOUCHER => 'Travel Voucher',
            self::TYPE_HOTEL_VOUCHER => 'Hotel Voucher',
            self::TYPE_VEHICLE_VOUCHER => 'Vehicle Voucher',
            self::TYPE_INTERNAL_TRIP_SUMMARY => 'Internal Trip Summary',
            self::TYPE_OTHER => 'Other',
        ];
    }

    public static function statuses(): array
    {
        return [
            self::STATUS_DRAFT => 'Draft',
            self::STATUS_ISSUED => 'Issued',
            self::STATUS_SENT => 'Sent',
            self::STATUS_CANCELLED => 'Cancelled',
        ];
    }

    public function tourBooking(): BelongsTo
    {
        return $this->belongsTo(TourBooking::class);
    }

    public function bookingPlan(): BelongsTo
    {
        return $this->belongsTo(BookingPlan::class);
    }

    public function bookingPayment(): BelongsTo
    {
        return $this->belongsTo(BookingPayment::class);
    }

    public function issuedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'issued_by');
    }

    public function createdBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function updatedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'updated_by');
    }

    public function bookingCommunications(): HasMany
    {
        return $this->hasMany(BookingCommunication::class);
    }

    protected function generatedFileUrl(): Attribute
    {
        return Attribute::make(
            get: function () {
                if (! $this->generated_file_path) {
                    return null;
                }

                return Storage::disk('public')->url($this->generated_file_path);
            }
        );
    }
}
