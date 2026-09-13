<?php

namespace Database\Seeders;

use App\Models\PromoCode;
use App\Models\TourPackage;
use App\Models\User;
use Illuminate\Database\Seeder;

class PromoCodeSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::query()->first();
        $package = TourPackage::query()->first();

        $promoCodes = [
            [
                'tour_package_id' => null,
                'code' => 'CEYLON10',
                'title' => 'Friendly Tours 10% Discount',
                'description' => 'General promotional discount for all packages.',
                'discount_type' => 'percentage',
                'discount_value' => 10,
                'minimum_booking_amount' => 500,
                'maximum_discount_amount' => 150,
                'usage_limit' => 100,
                'used_count' => 0,
                'valid_from' => now()->toDateString(),
                'valid_until' => now()->addMonths(6)->toDateString(),
                'restricted_customer_email' => null,
                'status' => 'active',
                'admin_note' => 'Sample promo code.',
                'created_by' => $admin?->id,
                'updated_by' => $admin?->id,
            ],
            [
                'tour_package_id' => $package?->id,
                'code' => 'HONEYMOON25',
                'title' => 'Honeymoon Package Discount',
                'description' => 'Fixed discount for selected package.',
                'discount_type' => 'fixed',
                'discount_value' => 25,
                'minimum_booking_amount' => 300,
                'maximum_discount_amount' => null,
                'usage_limit' => 50,
                'used_count' => 0,
                'valid_from' => now()->toDateString(),
                'valid_until' => now()->addMonths(3)->toDateString(),
                'restricted_customer_email' => null,
                'status' => 'active',
                'admin_note' => 'Sample package-specific promo code.',
                'created_by' => $admin?->id,
                'updated_by' => $admin?->id,
            ],
        ];

        foreach ($promoCodes as $promoCode) {
            PromoCode::updateOrCreate(
                ['code' => $promoCode['code']],
                $promoCode
            );
        }
    }
}
