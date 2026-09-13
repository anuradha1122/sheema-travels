<?php

namespace App\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

class RentalVehicle extends Model
{
    use HasFactory;
    use HasUuid;
    use SoftDeletes;

    public const STATUS_ACTIVE = 'active';
    public const STATUS_INACTIVE = 'inactive';

    protected $fillable = [
        'uuid',
        'name',
        'slug',
        'vehicle_type',
        'short_description',
        'description',
        'passenger_capacity',
        'luggage_capacity',
        'transmission',
        'fuel_type',
        'has_ac',
        'image',
        'gallery_images',
        'base_price',
        'currency',
        'status',
        'is_featured',
        'sort_order',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'gallery_images' => 'array',
        'has_ac' => 'boolean',
        'is_featured' => 'boolean',
        'base_price' => 'decimal:2',
        'passenger_capacity' => 'integer',
        'luggage_capacity' => 'integer',
        'sort_order' => 'integer',
    ];

    public function getRouteKeyName(): string
    {
        return 'uuid';
    }

    protected static function booted(): void
    {
        static::saving(function (RentalVehicle $vehicle) {
            if (! $vehicle->slug && $vehicle->name) {
                $vehicle->slug = static::uniqueSlug($vehicle->name, $vehicle->id);
            }
        });
    }

    public function quoteRequests(): HasMany
    {
        return $this->hasMany(RentalQuoteRequest::class);
    }

    public static function statusOptions(): array
    {
        return [
            self::STATUS_ACTIVE => 'Active',
            self::STATUS_INACTIVE => 'Inactive',
        ];
    }

    public static function vehicleTypeOptions(): array
    {
        return [
            'mini_car' => 'Mini Car',
            'sedan' => 'Sedan',
            'van' => 'Van / KDH',
            'suv' => 'SUV',
            'luxury_car' => 'Luxury Car',
            'bus' => 'Bus',
        ];
    }

    private static function uniqueSlug(string $name, ?int $ignoreId = null): string
    {
        $baseSlug = Str::slug($name);
        $slug = $baseSlug;
        $counter = 1;

        while (
            static::query()
                ->when($ignoreId, fn ($query) => $query->whereKeyNot($ignoreId))
                ->where('slug', $slug)
                ->exists()
        ) {
            $slug = "{$baseSlug}-{$counter}";
            $counter++;
        }

        return $slug;
    }
}
