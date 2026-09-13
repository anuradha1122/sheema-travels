<?php

namespace Database\Seeders;

use App\Models\PackageTheme;
use App\Models\TourPackage;
use Illuminate\Database\Seeder;

class PackageThemeSeeder extends Seeder
{
    public function run(): void
    {
        $themes = [
            [
                'name' => 'Honeymoon',
                'slug' => 'honeymoon',
                'icon' => 'Heart',
                'description' => 'Romantic packages designed for couples and honeymoon travelers.',
                'status' => PackageTheme::STATUS_ACTIVE,
                'sort_order' => 10,
            ],
            [
                'name' => 'Wildlife',
                'slug' => 'wildlife',
                'icon' => 'Binoculars',
                'description' => 'Tours focused on national parks, safaris, birds, elephants, leopards, and nature.',
                'status' => PackageTheme::STATUS_ACTIVE,
                'sort_order' => 20,
            ],
            [
                'name' => 'Cultural',
                'slug' => 'cultural',
                'icon' => 'Landmark',
                'description' => 'Heritage, ancient kingdoms, temples, historical cities, and cultural experiences.',
                'status' => PackageTheme::STATUS_ACTIVE,
                'sort_order' => 30,
            ],
            [
                'name' => 'Adventure',
                'slug' => 'adventure',
                'icon' => 'Mountain',
                'description' => 'Active travel packages with hiking, waterfalls, rafting, trekking, and outdoor experiences.',
                'status' => PackageTheme::STATUS_ACTIVE,
                'sort_order' => 40,
            ],
            [
                'name' => 'Beach',
                'slug' => 'beach',
                'icon' => 'Umbrella',
                'description' => 'Relaxing coastal stays, beach resorts, surfing areas, and tropical seaside holidays.',
                'status' => PackageTheme::STATUS_ACTIVE,
                'sort_order' => 50,
            ],
            [
                'name' => 'Family',
                'slug' => 'family',
                'icon' => 'Users',
                'description' => 'Comfortable and flexible packages suitable for family vacations.',
                'status' => PackageTheme::STATUS_ACTIVE,
                'sort_order' => 60,
            ],
            [
                'name' => 'Luxury',
                'slug' => 'luxury',
                'icon' => 'Gem',
                'description' => 'Premium travel packages with luxury hotels, private transport, and curated experiences.',
                'status' => PackageTheme::STATUS_ACTIVE,
                'sort_order' => 70,
            ],
        ];

        foreach ($themes as $theme) {
            PackageTheme::query()->firstOrCreate(
                ['slug' => $theme['slug']],
                $theme
            );
        }

        $tourPackages = TourPackage::query()->orderBy('id')->get();
        $packageThemes = PackageTheme::query()->orderBy('sort_order')->get();

        if ($tourPackages->isEmpty() || $packageThemes->isEmpty()) {
            return;
        }

        foreach ($tourPackages as $index => $tourPackage) {
            $themeIds = $packageThemes
                ->skip($index % max($packageThemes->count(), 1))
                ->take(2)
                ->pluck('id')
                ->values();

            if ($themeIds->isEmpty()) {
                $themeIds = $packageThemes->take(2)->pluck('id');
            }

            $syncData = [];

            foreach ($themeIds as $sortIndex => $themeId) {
                $syncData[$themeId] = [
                    'sort_order' => ($sortIndex + 1) * 10,
                ];
            }

            $tourPackage->themes()->syncWithoutDetaching($syncData);
        }
    }
}
