<?php

namespace App\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class EmailTemplate extends Model
{
    use HasUuid;
    use SoftDeletes;

    public const TYPE_BOOKING_CONFIRMATION = 'booking_confirmation';
    public const TYPE_PAYMENT_RECEIVED = 'payment_received';
    public const TYPE_PAYMENT_REMINDER = 'payment_reminder';
    public const TYPE_TRAVEL_VOUCHER = 'travel_voucher';
    public const TYPE_FOLLOW_UP = 'follow_up';
    public const TYPE_CUSTOM_TRIP_REPLY = 'custom_trip_reply';
    public const TYPE_CONTACT_REPLY = 'contact_reply';
    public const TYPE_GENERAL = 'general';

    public const STATUS_ACTIVE = 'active';
    public const STATUS_INACTIVE = 'inactive';

    protected $fillable = [
        'uuid',
        'title',
        'slug',
        'template_type',
        'subject',
        'body',
        'status',
        'is_default',
        'sort_order',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'is_default' => 'boolean',
        'sort_order' => 'integer',
    ];

    public function getRouteKeyName(): string
    {
        return 'uuid';
    }

    public static function types(): array
    {
        return [
            self::TYPE_BOOKING_CONFIRMATION => 'Booking Confirmation',
            self::TYPE_PAYMENT_RECEIVED => 'Payment Received',
            self::TYPE_PAYMENT_REMINDER => 'Payment Reminder',
            self::TYPE_TRAVEL_VOUCHER => 'Travel Voucher',
            self::TYPE_FOLLOW_UP => 'Follow Up',
            self::TYPE_CUSTOM_TRIP_REPLY => 'Custom Trip Reply',
            self::TYPE_CONTACT_REPLY => 'Contact Reply',
            self::TYPE_GENERAL => 'General',
        ];
    }

    public static function statuses(): array
    {
        return [
            self::STATUS_ACTIVE => 'Active',
            self::STATUS_INACTIVE => 'Inactive',
        ];
    }

    public static function placeholders(): array
    {
        return [
            '{{customer_name}}',
            '{{customer_email}}',
            '{{package_title}}',
            '{{booking_number}}',
            '{{travel_date}}',
            '{{payment_amount}}',
            '{{balance_amount}}',
            '{{document_number}}',
            '{{company_name}}',
        ];
    }

    public function scopeSearch(Builder $query, ?string $search): Builder
    {
        return $query->when($search, function (Builder $query) use ($search) {
            $query->where(function (Builder $query) use ($search) {
                $query->where('title', 'like', "%{$search}%")
                    ->orWhere('slug', 'like', "%{$search}%")
                    ->orWhere('subject', 'like', "%{$search}%")
                    ->orWhere('template_type', 'like', "%{$search}%");
            });
        });
    }

    public function scopeType(Builder $query, ?string $type): Builder
    {
        return $query->when($type, fn (Builder $query) => $query->where('template_type', $type));
    }

    public function scopeStatus(Builder $query, ?string $status): Builder
    {
        return $query->when($status, fn (Builder $query) => $query->where('status', $status));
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
