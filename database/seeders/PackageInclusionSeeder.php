<?php

namespace Database\Seeders;

use App\Models\PackageInclusion;
use App\Models\TourPackage;
use Illuminate\Database\Seeder;

class PackageInclusionSeeder extends Seeder
{
    public function run(): void
    {
        $packages = TourPackage::query()
            ->select('id', 'title')
            ->orderBy('id')
            ->get();

        if ($packages->isEmpty()) {
            return;
        }

        foreach ($packages as $tourPackage) {
            $records = [
                [
                    'type' => PackageInclusion::TYPE_INCLUSION,
                    'title' => 'Accommodation during the tour',
                    'description' => 'Comfortable hotel accommodation based on the selected package category.',
                    'status' => PackageInclusion::STATUS_ACTIVE,
                    'sort_order' => 10,
                ],
                [
                    'type' => PackageInclusion::TYPE_INCLUSION,
                    'title' => 'Private air-conditioned vehicle',
                    'description' => 'Transport in a private air-conditioned vehicle throughout the tour.',
                    'status' => PackageInclusion::STATUS_ACTIVE,
                    'sort_order' => 20,
                ],
                [
                    'type' => PackageInclusion::TYPE_INCLUSION,
                    'title' => 'English-speaking chauffeur guide',
                    'description' => 'Service of a friendly and experienced chauffeur guide during the journey.',
                    'status' => PackageInclusion::STATUS_ACTIVE,
                    'sort_order' => 30,
                ],
                [
                    'type' => PackageInclusion::TYPE_EXCLUSION,
                    'title' => 'International air tickets',
                    'description' => 'International flight tickets are not included in the package price.',
                    'status' => PackageInclusion::STATUS_ACTIVE,
                    'sort_order' => 10,
                ],
                [
                    'type' => PackageInclusion::TYPE_EXCLUSION,
                    'title' => 'Entrance fees',
                    'description' => 'Entrance tickets for attractions, monuments, parks, and activity sites are not included unless specifically mentioned.',
                    'status' => PackageInclusion::STATUS_ACTIVE,
                    'sort_order' => 20,
                ],
                [
                    'type' => PackageInclusion::TYPE_EXCLUSION,
                    'title' => 'Personal expenses',
                    'description' => 'Laundry, telephone calls, beverages, tips, and other personal expenses are excluded.',
                    'status' => PackageInclusion::STATUS_ACTIVE,
                    'sort_order' => 30,
                ],
                [
                    'type' => PackageInclusion::TYPE_CONDITION,
                    'title' => 'Booking confirmation',
                    'description' => 'Package confirmation is subject to availability at the time of booking.',
                    'status' => PackageInclusion::STATUS_ACTIVE,
                    'sort_order' => 10,
                ],
                [
                    'type' => PackageInclusion::TYPE_CONDITION,
                    'title' => 'Price changes',
                    'description' => 'Prices may change depending on hotel availability, seasonal rates, and government taxes.',
                    'status' => PackageInclusion::STATUS_ACTIVE,
                    'sort_order' => 20,
                ],
                [
                    'type' => PackageInclusion::TYPE_CONDITION,
                    'title' => 'Cancellation policy',
                    'description' => 'Cancellation charges may apply based on the cancellation date and supplier policies.',
                    'status' => PackageInclusion::STATUS_ACTIVE,
                    'sort_order' => 30,
                ],
            ];

            foreach ($records as $record) {
                PackageInclusion::query()->firstOrCreate(
                    [
                        'tour_package_id' => $tourPackage->id,
                        'type' => $record['type'],
                        'title' => $record['title'],
                    ],
                    [
                        'description' => $record['description'],
                        'status' => $record['status'],
                        'sort_order' => $record['sort_order'],
                    ]
                );
            }
        }
    }
}
