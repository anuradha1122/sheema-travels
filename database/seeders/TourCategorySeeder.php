<?php

namespace Database\Seeders;

use App\Models\TourCategory;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class TourCategorySeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::query()->first();

        $categories = [
            [
                'name' => 'Cultural Tours',
                'description' => 'Explore ancient kingdoms, temples, UNESCO sites, heritage cities, and Sri Lankan traditions.',
                'sort_order' => 1,
            ],
            [
                'name' => 'Wildlife Safari',
                'description' => 'Discover Sri Lanka’s national parks, elephants, leopards, birds, and unforgettable safari experiences.',
                'sort_order' => 2,
            ],
            [
                'name' => 'Honeymoon Tours',
                'description' => 'Romantic private journeys with beaches, boutique stays, hill country, sunsets, and luxury experiences.',
                'sort_order' => 3,
            ],
            [
                'name' => 'Beach Holidays',
                'description' => 'Relax on Sri Lanka’s tropical beaches with coastal stays, water sports, whale watching, and seafood.',
                'sort_order' => 4,
            ],
            [
                'name' => 'Family Tours',
                'description' => 'Comfortable and flexible tours designed for families with children, elders, and mixed interests.',
                'sort_order' => 5,
            ],
            [
                'name' => 'Adventure Tours',
                'description' => 'Hiking, waterfalls, cycling, rafting, surfing, mountain views, and active outdoor travel experiences.',
                'sort_order' => 6,
            ],
            [
                'name' => 'Luxury Tours',
                'description' => 'Premium Sri Lanka holidays with luxury hotels, private guides, exclusive experiences, and comfort.',
                'sort_order' => 7,
            ],
            [
                'name' => 'Budget Tours',
                'description' => 'Affordable Sri Lanka travel packages with practical routing, comfortable stays, and essential experiences.',
                'sort_order' => 8,
            ],
        ];

        foreach ($categories as $category) {
            TourCategory::query()->updateOrCreate(
                ['slug' => Str::slug($category['name'])],
                [
                    'uuid' => (string) Str::uuid(),
                    'name' => $category['name'],
                    'description' => $category['description'],
                    'status' => TourCategory::STATUS_ACTIVE,
                    'sort_order' => $category['sort_order'],
                    'created_by' => $admin?->id,
                    'updated_by' => $admin?->id,
                ]
            );
        }
    }
}
