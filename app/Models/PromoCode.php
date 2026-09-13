<?php

namespace App\Models;

use App\Traits\HasUuid;
use Carbon\Carbon;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class PromoCode extends Model
{
    use HasUuid;
    use SoftDeletes;

    protected $fillable = [
        'tour_package_id',
        'code',
        'title',
        'description',
        'discount_type',
        'discount_value',
        'minimum_booking_amount',
        'maximum_discount_amount',
        'usage_limit',
        'used_count',
        'valid_from',
        'valid_until',
        'restricted_customer_email',
        'status',
        'admin_note',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'discount_value' => 'decimal:2',
        'minimum_booking_amount' => 'decimal:2',
        'maximum_discount_amount' => 'decimal:2',
        'usage_limit' => 'integer',
        'used_count' => 'integer',
        'valid_from' => 'date',
        'valid_until' => 'date',
    ];

    public function getRouteKeyName(): string
    {
        return 'uuid';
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

    public function isUsable(?float $bookingAmount = null, ?string $customerEmail = null, ?int $tourPackageId = null): bool
    {
        if ($this->status !== 'active') {
            return false;
        }

        $today = Carbon::today();

        if ($this->valid_from && $today->lt($this->valid_from)) {
            return false;
        }

        if ($this->valid_until && $today->gt($this->valid_until)) {
            return false;
        }

        if ($this->usage_limit !== null && $this->used_count >= $this->usage_limit) {
            return false;
        }

        if (
            $this->minimum_booking_amount !== null
            && $bookingAmount !== null
            && $bookingAmount < (float) $this->minimum_booking_amount
        ) {
            return false;
        }

        if (
            $this->restricted_customer_email
            && $customerEmail
            && strtolower($this->restricted_customer_email) !== strtolower($customerEmail)
        ) {
            return false;
        }

        if (
            $this->tour_package_id
            && $tourPackageId
            && (int) $this->tour_package_id !== (int) $tourPackageId
        ) {
            return false;
        }

        return true;
    }

    public function calculateDiscount(float $bookingAmount): float
    {
        if ($bookingAmount <= 0) {
            return 0;
        }

        if ($this->discount_type === 'percentage') {
            $discount = ($bookingAmount * (float) $this->discount_value) / 100;
        } else {
            $discount = (float) $this->discount_value;
        }

        if ($this->maximum_discount_amount !== null) {
            $discount = min($discount, (float) $this->maximum_discount_amount);
        }

        return round(min($discount, $bookingAmount), 2);
    }

    public function incrementUsage(): void
    {
        $this->increment('used_count');
    }
}
