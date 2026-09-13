<?php

namespace App\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class BookingPayment extends Model
{
    use HasFactory;
    use HasUuid;
    use SoftDeletes;

    public const TYPE_DEPOSIT = 'deposit';
    public const TYPE_BALANCE = 'balance';
    public const TYPE_FULL_PAYMENT = 'full_payment';
    public const TYPE_REFUND = 'refund';
    public const TYPE_ADJUSTMENT = 'adjustment';

    public const STATUS_PENDING = 'pending';
    public const STATUS_RECEIVED = 'received';
    public const STATUS_VERIFIED = 'verified';
    public const STATUS_REJECTED = 'rejected';
    public const STATUS_REFUNDED = 'refunded';

    public const METHOD_CASH = 'cash';
    public const METHOD_BANK_TRANSFER = 'bank_transfer';
    public const METHOD_CARD = 'card';
    public const METHOD_ONLINE_GATEWAY = 'online_gateway';
    public const METHOD_OTHER = 'other';

    protected $fillable = [
        'uuid',
        'tour_booking_id',
        'booking_plan_id',
        'payment_type',
        'status',
        'amount',
        'currency',
        'payment_date',
        'payment_method',
        'transaction_reference',
        'payment_proof_path',
        'admin_verification_note',
        'internal_note',
        'verified_by',
        'verified_at',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'payment_date' => 'date',
        'verified_at' => 'datetime',
    ];

    public static function paymentTypes(): array
    {
        return [
            self::TYPE_DEPOSIT => 'Deposit',
            self::TYPE_BALANCE => 'Balance',
            self::TYPE_FULL_PAYMENT => 'Full Payment',
            self::TYPE_REFUND => 'Refund',
            self::TYPE_ADJUSTMENT => 'Adjustment',
        ];
    }

    public static function statuses(): array
    {
        return [
            self::STATUS_PENDING => 'Pending',
            self::STATUS_RECEIVED => 'Received',
            self::STATUS_VERIFIED => 'Verified',
            self::STATUS_REJECTED => 'Rejected',
            self::STATUS_REFUNDED => 'Refunded',
        ];
    }

    public static function paymentMethods(): array
    {
        return [
            self::METHOD_CASH => 'Cash',
            self::METHOD_BANK_TRANSFER => 'Bank Transfer',
            self::METHOD_CARD => 'Card',
            self::METHOD_ONLINE_GATEWAY => 'Online Gateway',
            self::METHOD_OTHER => 'Other',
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

    public function verifiedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'verified_by');
    }

    public function createdBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function updatedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'updated_by');
    }

    public function bookingDocuments(): HasMany
    {
        return $this->hasMany(BookingDocument::class);
    }

    public function bookingCommunications(): HasMany
    {
        return $this->hasMany(BookingCommunication::class);
    }

    public function financialDocuments(): HasMany
    {
        return $this->hasMany(BookingFinancialDocument::class);
    }
}
