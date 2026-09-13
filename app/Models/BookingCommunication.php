<?php

namespace App\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class BookingCommunication extends Model
{
    use HasFactory;
    use HasUuid;
    use SoftDeletes;

    public const TYPE_EMAIL = 'email';
    public const TYPE_PHONE_CALL = 'phone_call';
    public const TYPE_WHATSAPP = 'whatsapp';
    public const TYPE_SMS = 'sms';
    public const TYPE_MEETING = 'meeting';
    public const TYPE_NOTE = 'note';
    public const TYPE_OTHER = 'other';

    public const DIRECTION_INCOMING = 'incoming';
    public const DIRECTION_OUTGOING = 'outgoing';
    public const DIRECTION_INTERNAL = 'internal';

    public const STATUS_DRAFT = 'draft';
    public const STATUS_SENT = 'sent';
    public const STATUS_RECEIVED = 'received';
    public const STATUS_FAILED = 'failed';
    public const STATUS_COMPLETED = 'completed';
    public const STATUS_ARCHIVED = 'archived';

    protected $fillable = [
        'uuid',
        'tour_booking_id',
        'booking_plan_id',
        'booking_payment_id',
        'booking_document_id',
        'communication_type',
        'direction',
        'status',
        'subject',
        'message',
        'communication_date',
        'next_follow_up_date',
        'attachment_path',
        'customer_response_summary',
        'internal_admin_note',
        'handled_by',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'communication_date' => 'datetime',
        'next_follow_up_date' => 'date',
    ];

    public static function communicationTypes(): array
    {
        return [
            self::TYPE_EMAIL => 'Email',
            self::TYPE_PHONE_CALL => 'Phone Call',
            self::TYPE_WHATSAPP => 'WhatsApp',
            self::TYPE_SMS => 'SMS',
            self::TYPE_MEETING => 'Meeting',
            self::TYPE_NOTE => 'Note',
            self::TYPE_OTHER => 'Other',
        ];
    }

    public static function directions(): array
    {
        return [
            self::DIRECTION_INCOMING => 'Incoming',
            self::DIRECTION_OUTGOING => 'Outgoing',
            self::DIRECTION_INTERNAL => 'Internal',
        ];
    }

    public static function statuses(): array
    {
        return [
            self::STATUS_DRAFT => 'Draft',
            self::STATUS_SENT => 'Sent',
            self::STATUS_RECEIVED => 'Received',
            self::STATUS_FAILED => 'Failed',
            self::STATUS_COMPLETED => 'Completed',
            self::STATUS_ARCHIVED => 'Archived',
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

    public function bookingDocument(): BelongsTo
    {
        return $this->belongsTo(BookingDocument::class);
    }

    public function handledBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'handled_by');
    }

    public function createdBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function updatedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'updated_by');
    }
}
