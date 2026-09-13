<?php

namespace Database\Seeders;

use App\Models\Destination;
use App\Models\MediaGallery;
use App\Models\TourPackage;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class MediaGallerySeeder extends Seeder
{
    public function run(): void
    {
        $destination = Destination::query()->first();
        $tourPackage = TourPackage::query()->first();

        $items = [
            [
                'title' => 'Golden Beach Escape',
                'caption' => 'A peaceful beach scene from Sri Lanka’s southern coast.',
                'description' => 'A warm coastal travel moment featuring soft sand, tropical sea breeze, and golden light.',
                'category' => MediaGallery::CATEGORY_BEACH,
                'image_path' => 'media-galleries/sample-beach.jpg',
                'alt_text' => 'Golden beach in Sri Lanka',
                'is_featured' => true,
                'sort_order' => 1,
            ],
            [
                'title' => 'Wildlife Safari Moment',
                'caption' => 'A scenic wildlife experience from a Sri Lankan national park.',
                'description' => 'A photo representing wildlife safari experiences available through Friendly Tours.',
                'category' => MediaGallery::CATEGORY_WILDLIFE,
                'image_path' => 'media-galleries/sample-wildlife.jpg',
                'alt_text' => 'Wildlife safari in Sri Lanka',
                'is_featured' => true,
                'sort_order' => 2,
            ],
            [
                'title' => 'Cultural Heritage Trail',
                'caption' => 'Traditional culture and heritage captured during a guided tour.',
                'description' => 'A gallery image showcasing Sri Lanka’s cultural depth and heritage experiences.',
                'category' => MediaGallery::CATEGORY_CULTURE,
                'image_path' => 'media-galleries/sample-culture.jpg',
                'alt_text' => 'Sri Lankan cultural heritage',
                'is_featured' => false,
                'sort_order' => 3,
            ],
            [
                'title' => 'Hill Country Adventure',
                'caption' => 'Misty mountains and green landscapes from Sri Lanka’s hill country.',
                'description' => 'A scenic mountain landscape suited for adventure and nature travel promotions.',
                'category' => MediaGallery::CATEGORY_ADVENTURE,
                'image_path' => 'media-galleries/sample-adventure.jpg',
                'alt_text' => 'Hill country adventure in Sri Lanka',
                'is_featured' => true,
                'sort_order' => 4,
            ],
        ];

        foreach ($items as $item) {
            MediaGallery::query()->updateOrCreate(
                ['slug' => Str::slug($item['title'])],
                [
                    'uuid' => (string) Str::uuid(),
                    'destination_id' => $destination?->id,
                    'tour_package_id' => $tourPackage?->id,
                    'title' => $item['title'],
                    'caption' => $item['caption'],
                    'description' => $item['description'],
                    'category' => $item['category'],
                    'image_path' => $item['image_path'],
                    'alt_text' => $item['alt_text'],
                    'status' => MediaGallery::STATUS_PUBLISHED,
                    'is_featured' => $item['is_featured'],
                    'sort_order' => $item['sort_order'],
                    'meta_title' => $item['title'] . ' | Friendly Tours Gallery',
                    'meta_description' => $item['caption'],
                ]
            );
        }
    }
}
