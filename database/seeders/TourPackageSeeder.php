<?php

namespace Database\Seeders;

use App\Models\Destination;
use App\Models\TourCategory;
use App\Models\TourPackage;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class TourPackageSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::query()->first();

        $packages = [
            [
                'title' => 'Sri Lanka Highlights Tour',
                'category' => 'Cultural Tours',
                'destinations' => ['Sigiriya', 'Kandy', 'Nuwara Eliya', 'Ella', 'Yala National Park', 'Galle'],
                'short_description' => 'A complete Sri Lanka journey covering culture, hill country, wildlife and beaches.',
                'description' => 'This package is designed for first-time visitors who want to experience the best of Sri Lanka in one balanced itinerary. Explore ancient landmarks, scenic tea country, wildlife safari routes and southern coastal charm.',
                'duration_days' => 10,
                'duration_nights' => 9,
                'starting_price' => 1299,
                'tour_type' => 'private',
                'difficulty_level' => 'easy',
                'pickup_location' => 'Bandaranaike International Airport',
                'dropoff_location' => 'Colombo',
                'is_featured' => true,
                'is_popular' => true,
                'sort_order' => 1,
            ],
            [
                'title' => 'Wildlife and Nature Adventure',
                'category' => 'Wildlife Safari',
                'destinations' => ['Sigiriya', 'Ella', 'Yala National Park', 'Mirissa'],
                'short_description' => 'A nature-focused journey with safaris, mountain scenery, beaches and wildlife encounters.',
                'description' => 'This tour is ideal for travelers who love nature, wildlife and outdoor experiences. Visit scenic landscapes, enjoy a safari in Yala, explore Ella and relax by the coast.',
                'duration_days' => 8,
                'duration_nights' => 7,
                'starting_price' => 1099,
                'tour_type' => 'private',
                'difficulty_level' => 'moderate',
                'pickup_location' => 'Bandaranaike International Airport',
                'dropoff_location' => 'Colombo',
                'is_featured' => true,
                'is_popular' => false,
                'sort_order' => 2,
            ],
            [
                'title' => 'Romantic Sri Lanka Honeymoon',
                'category' => 'Honeymoon Tours',
                'destinations' => ['Kandy', 'Nuwara Eliya', 'Ella', 'Galle', 'Mirissa'],
                'short_description' => 'A romantic private holiday with hill country views, boutique stays and beaches.',
                'description' => 'A honeymoon-style itinerary combining romantic scenery, relaxed travel pace, charming hotels, coastal sunsets and handpicked experiences across Sri Lanka.',
                'duration_days' => 9,
                'duration_nights' => 8,
                'starting_price' => 1499,
                'tour_type' => 'luxury',
                'difficulty_level' => 'easy',
                'pickup_location' => 'Bandaranaike International Airport',
                'dropoff_location' => 'Colombo',
                'is_featured' => false,
                'is_popular' => true,
                'sort_order' => 3,
            ],
            [
                'title' => 'Cultural Triangle Discovery',
                'category' => 'Cultural Tours',
                'destinations' => ['Anuradhapura', 'Polonnaruwa', 'Sigiriya', 'Kandy'],
                'short_description' => 'A heritage-focused route through ancient capitals, temples and cultural landmarks.',
                'description' => 'Explore Sri Lanka’s ancient civilization through sacred cities, royal ruins, Buddhist heritage sites and the iconic Sigiriya rock fortress.',
                'duration_days' => 6,
                'duration_nights' => 5,
                'starting_price' => 799,
                'tour_type' => 'private',
                'difficulty_level' => 'easy',
                'pickup_location' => 'Bandaranaike International Airport',
                'dropoff_location' => 'Colombo',
                'is_featured' => false,
                'is_popular' => false,
                'sort_order' => 4,
            ],
        ];

        foreach ($packages as $packageData) {
            $category = TourCategory::query()
                ->where('name', $packageData['category'])
                ->first();

            $tourPackage = TourPackage::query()->updateOrCreate(
                ['slug' => Str::slug($packageData['title'])],
                [
                    'uuid' => (string) Str::uuid(),
                    'tour_category_id' => $category?->id,
                    'title' => $packageData['title'],
                    'short_description' => $packageData['short_description'],
                    'description' => $packageData['description'],
                    'duration_days' => $packageData['duration_days'],
                    'duration_nights' => $packageData['duration_nights'],
                    'starting_price' => $packageData['starting_price'],
                    'currency' => 'USD',
                    'tour_type' => $packageData['tour_type'],
                    'difficulty_level' => $packageData['difficulty_level'],
                    'pickup_location' => $packageData['pickup_location'],
                    'dropoff_location' => $packageData['dropoff_location'],
                    'is_featured' => $packageData['is_featured'],
                    'is_popular' => $packageData['is_popular'],
                    'status' => TourPackage::STATUS_ACTIVE,
                    'sort_order' => $packageData['sort_order'],
                    'meta_title' => $packageData['title'] . ' - Sri Lanka Tour Package',
                    'meta_description' => $packageData['short_description'],
                    'created_by' => $admin?->id,
                    'updated_by' => $admin?->id,
                ]
            );

            $syncData = [];

            foreach ($packageData['destinations'] as $index => $destinationName) {
                $destination = Destination::query()
                    ->where('name', $destinationName)
                    ->first();

                if ($destination) {
                    $syncData[$destination->id] = [
                        'sort_order' => $index + 1,
                    ];
                }
            }

            $tourPackage->destinations()->sync($syncData);
        }
    }
}
