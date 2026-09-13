<?php

namespace Database\Seeders;

use App\Models\PackageBookingOption;
use App\Models\TourPackage;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class PackageBookingOptionSeeder extends Seeder
{
    public function run(): void
    {
        $packages = TourPackage::query()
            ->where('status', TourPackage::STATUS_ACTIVE)
            ->get();

        foreach ($packages as $package) {
            $options = [
                [
                    'type' => PackageBookingOption::TYPE_HOTEL_LEVEL,
                    'title' => '3-Star Standard',
                    'subtitle' => 'Selected mid-range hotels across all locations',
                    'description' => 'Standard comfort hotels included in the base package price.',
                    'star_rating' => 3,
                    'capacity' => null,
                    'price_type' => PackageBookingOption::PRICE_INCLUDED,
                    'extra_price' => 0,
                    'currency' => 'USD',
                    'is_default' => true,
                    'sort_order' => 1,
                ],
                [
                    'type' => PackageBookingOption::TYPE_HOTEL_LEVEL,
                    'title' => '4-Star Superior',
                    'subtitle' => 'Premium hotels in every location',
                    'description' => 'Upgrade to superior 4-star accommodation throughout the tour.',
                    'star_rating' => 4,
                    'capacity' => null,
                    'price_type' => PackageBookingOption::PRICE_PER_PERSON,
                    'extra_price' => 400,
                    'currency' => 'USD',
                    'is_default' => false,
                    'sort_order' => 2,
                ],
                [
                    'type' => PackageBookingOption::TYPE_HOTEL_LEVEL,
                    'title' => '5-Star Luxury',
                    'subtitle' => 'Heritage and luxury resorts across all destinations',
                    'description' => 'Upgrade to luxury 5-star accommodation and heritage resort stays.',
                    'star_rating' => 5,
                    'capacity' => null,
                    'price_type' => PackageBookingOption::PRICE_PER_PERSON,
                    'extra_price' => 850,
                    'currency' => 'USD',
                    'is_default' => false,
                    'sort_order' => 3,
                ],
                [
                    'type' => PackageBookingOption::TYPE_VEHICLE_PREFERENCE,
                    'title' => 'Mini Car',
                    'subtitle' => 'Up to 2 pax',
                    'description' => 'Compact vehicle option suitable for two travelers.',
                    'star_rating' => null,
                    'capacity' => 2,
                    'price_type' => PackageBookingOption::PRICE_INCLUDED,
                    'extra_price' => 0,
                    'currency' => 'USD',
                    'is_default' => true,
                    'sort_order' => 1,
                ],
                [
                    'type' => PackageBookingOption::TYPE_VEHICLE_PREFERENCE,
                    'title' => 'Sedan Car',
                    'subtitle' => 'Up to 3 pax',
                    'description' => 'Comfortable sedan vehicle for small groups.',
                    'star_rating' => null,
                    'capacity' => 3,
                    'price_type' => PackageBookingOption::PRICE_PER_PERSON,
                    'extra_price' => 95,
                    'currency' => 'USD',
                    'is_default' => false,
                    'sort_order' => 2,
                ],
                [
                    'type' => PackageBookingOption::TYPE_VEHICLE_PREFERENCE,
                    'title' => 'Van (KDH)',
                    'subtitle' => 'Up to 8 pax',
                    'description' => 'Spacious van suitable for family and group tours.',
                    'star_rating' => null,
                    'capacity' => 8,
                    'price_type' => PackageBookingOption::PRICE_PER_PERSON,
                    'extra_price' => 190,
                    'currency' => 'USD',
                    'is_default' => false,
                    'sort_order' => 3,
                ],
                [
                    'type' => PackageBookingOption::TYPE_VEHICLE_PREFERENCE,
                    'title' => 'SUV',
                    'subtitle' => 'Up to 6 pax',
                    'description' => 'SUV vehicle option for additional comfort.',
                    'star_rating' => null,
                    'capacity' => 6,
                    'price_type' => PackageBookingOption::PRICE_PER_PERSON,
                    'extra_price' => 420,
                    'currency' => 'USD',
                    'is_default' => false,
                    'sort_order' => 4,
                ],
                [
                    'type' => PackageBookingOption::TYPE_VEHICLE_PREFERENCE,
                    'title' => 'Luxury Car',
                    'subtitle' => 'Up to 3 pax',
                    'description' => 'Luxury car option for premium private travel.',
                    'star_rating' => null,
                    'capacity' => 3,
                    'price_type' => PackageBookingOption::PRICE_PER_PERSON,
                    'extra_price' => 950,
                    'currency' => 'USD',
                    'is_default' => false,
                    'sort_order' => 5,
                ],
                [
                    'type' => PackageBookingOption::TYPE_VEHICLE_PREFERENCE,
                    'title' => 'Luxury Bus',
                    'subtitle' => 'Up to 32 pax',
                    'description' => 'Luxury bus option for larger groups.',
                    'star_rating' => null,
                    'capacity' => 32,
                    'price_type' => PackageBookingOption::PRICE_PER_PERSON,
                    'extra_price' => 1900,
                    'currency' => 'USD',
                    'is_default' => false,
                    'sort_order' => 6,
                ],
            ];

            foreach ($options as $option) {
                PackageBookingOption::query()->updateOrCreate(
                    [
                        'tour_package_id' => $package->id,
                        'type' => $option['type'],
                        'title' => $option['title'],
                    ],
                    array_merge($option, [
                        'uuid' => (string) Str::uuid(),
                        'status' => PackageBookingOption::STATUS_ACTIVE,
                    ])
                );
            }
        }
    }
}
