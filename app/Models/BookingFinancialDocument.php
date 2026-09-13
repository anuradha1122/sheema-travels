<?php

namespace App\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class BookingFinancialDocument extends Model
{
    use HasUuid;
    use SoftDeletes;

    public const TYPE_INVOICE = 'invoice';
    public const TYPE_RECEIPT = 'receipt';

    public const STATUS_DRAFT = 'draft';
    public const STATUS_GENERATED = 'generated';
    public const STATUS_SENT = 'sent';
    public const STATUS_CANCELLED = 'cancelled';

    protected $fillable = [
        'tour_booking_id',
        'booking_payment_id',
        'document_type',
        'status',
        'document_number',
        'issue_date',
        'due_date',
        'customer_name',
        'customer_email',
        'customer_phone',
        'currency',
        'original_amount',
        'discount_amount',
        'final_amount',
        'paid_amount',
        'balance_amount',
        'promo_code',
        'generated_file_path',
        'customer_visible',
        'customer_visible_note',
        'admin_note',
        'generated_at',
        'sent_at',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'issue_date' => 'date',
        'due_date' => 'date',
        'original_amount' => 'decimal:2',
        'discount_amount' => 'decimal:2',
        'final_amount' => 'decimal:2',
        'paid_amount' => 'decimal:2',
        'balance_amount' => 'decimal:2',
        'customer_visible' => 'boolean',
        'generated_at' => 'datetime',
        'sent_at' => 'datetime',
    ];

    public function getRouteKeyName(): string
    {
        return 'uuid';
    }

    public function tourBooking(): BelongsTo
    {
        return $this->belongsTo(TourBooking::class);
    }

    public function bookingPayment(): BelongsTo
    {
        return $this->belongsTo(BookingPayment::class);
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function updater(): BelongsTo
    {
        return $this->belongsTo(User::class, 'updated_by');
    }

    public function isInvoice(): bool
    {
        return $this->document_type === self::TYPE_INVOICE;
    }

    public function isReceipt(): bool
    {
        return $this->document_type === self::TYPE_RECEIPT;
    }
}
