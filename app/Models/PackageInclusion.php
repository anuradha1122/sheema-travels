<?php

namespace App\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class PackageInclusion extends Model
{
    use HasFactory;
    use HasUuid;
    use SoftDeletes;

    public const TYPE_INCLUSION = 'inclusion';
    public const TYPE_EXCLUSION = 'exclusion';
    public const TYPE_CONDITION = 'condition';

    public const STATUS_ACTIVE = 'active';
    public const STATUS_INACTIVE = 'inactive';

    protected $fillable = [
        'uuid',
        'tour_package_id',
        'type',
        'title',
        'description',
        'status',
        'sort_order',
    ];

    protected $casts = [
        'tour_package_id' => 'integer',
        'sort_order' => 'integer',
    ];

    public static function typeOptions(): array
    {
        return [
            self::TYPE_INCLUSION => 'Inclusion',
            self::TYPE_EXCLUSION => 'Exclusion',
            self::TYPE_CONDITION => 'Condition',
        ];
    }

    public static function statusOptions(): array
    {
        return [
            self::STATUS_ACTIVE => 'Active',
            self::STATUS_INACTIVE => 'Inactive',
        ];
    }

    public function tourPackage(): BelongsTo
    {
        return $this->belongsTo(TourPackage::class, 'tour_package_id');
    }
}
