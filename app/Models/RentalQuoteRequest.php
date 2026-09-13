<?php

namespace App\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class RentalQuoteRequest extends Model
{
    use HasFactory;
    use HasUuid;
    use SoftDeletes;

    public const STATUS_NEW = 'new';
    public const STATUS_CONTACTED = 'contacted';
    public const STATUS_QUOTED = 'quoted';
    public const STATUS_CONFIRMED = 'confirmed';
    public const STATUS_CANCELLED = 'cancelled';

    protected $fillable = [
        'uuid',
        'quote_reference',
        'rental_vehicle_id',
        'service_type',
        'pickup_location',
        'dropoff_location',
        'pickup_date',
        'pickup_time',
        'dropoff_date',
        'dropoff_time',
        'customer_name',
        'customer_email',
        'country_code',
        'customer_phone',
        'special_request',
        'status',
        'admin_note',
        'contacted_at',
        'quoted_at',
        'confirmed_at',
        'cancelled_at',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'pickup_date' => 'date',
        'dropoff_date' => 'date',
        'contacted_at' => 'datetime',
        'quoted_at' => 'datetime',
        'confirmed_at' => 'datetime',
        'cancelled_at' => 'datetime',
    ];

    public function getRouteKeyName(): string
    {
        return 'uuid';
    }

    protected static function booted(): void
    {
        static::creating(function (RentalQuoteRequest $quoteRequest) {
            if (! $quoteRequest->quote_reference) {
                $quoteRequest->quote_reference = static::generateReference();
            }

            if (! $quoteRequest->status) {
                $quoteRequest->status = self::STATUS_NEW;
            }
        });
    }

    public function rentalVehicle(): BelongsTo
    {
        return $this->belongsTo(RentalVehicle::class);
    }

    public static function statusOptions(): array
    {
        return [
            self::STATUS_NEW => 'New',
            self::STATUS_CONTACTED => 'Contacted',
            self::STATUS_QUOTED => 'Quoted',
            self::STATUS_CONFIRMED => 'Confirmed',
            self::STATUS_CANCELLED => 'Cancelled',
        ];
    }

    public static function generateReference(): string
    {
        $prefix = 'RENT-' . now()->format('Ymd');

        $latestNumber = static::query()
            ->whereDate('created_at', today())
            ->count() + 1;

        return $prefix . '-' . str_pad((string) $latestNumber, 4, '0', STR_PAD_LEFT);
    }
}
