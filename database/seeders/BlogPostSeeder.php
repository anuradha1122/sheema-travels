<?php

namespace Database\Seeders;

use App\Models\BlogPost;
use App\Models\TourPackage;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class BlogPostSeeder extends Seeder
{
    public function run(): void
    {
        $packages = TourPackage::query()
            ->where('status', TourPackage::STATUS_ACTIVE)
            ->orderBy('id')
            ->take(5)
            ->get();

        $samples = [
            [
                'title' => 'Best Places to Visit in Sri Lanka for First-Time Travelers',
                'excerpt' => 'A practical guide to Sri Lanka’s most iconic destinations, from ancient cities to tea country and golden beaches.',
                'content' => "Sri Lanka is a compact island with an incredible variety of travel experiences. First-time travelers can explore ancient kingdoms, wildlife parks, tea plantations, beaches and cultural sites within one well-planned itinerary.\n\nPopular highlights include Sigiriya, Kandy, Ella, Yala, Galle and the southern coast. A balanced trip usually combines culture, nature, wildlife and relaxation.\n\nFor the best experience, plan your route carefully instead of trying to visit every destination in a few days. Sri Lanka rewards slow travel, scenic drives and time to enjoy local food, landscapes and warm hospitality.",
                'category' => 'Travel Guide',
                'tags' => 'Sri Lanka, First Time Travel, Destinations',
                'author_name' => 'Friendly Tours Team',
                'status' => BlogPost::STATUS_PUBLISHED,
                'is_featured' => true,
                'published_at' => now()->subDays(12),
                'sort_order' => 1,
                'meta_title' => 'Best Places to Visit in Sri Lanka',
                'meta_description' => 'Discover the best places to visit in Sri Lanka for first-time travelers.',
            ],
            [
                'title' => 'How to Plan a 10-Day Sri Lanka Itinerary',
                'excerpt' => 'Learn how to plan a 10-day Sri Lanka holiday with culture, wildlife, mountains and beaches.',
                'content' => "A 10-day Sri Lanka itinerary gives enough time to experience the island without rushing too much. A good route may include Negombo, Sigiriya, Kandy, Ella, Yala and the southern beaches.\n\nStart with cultural sites, then move into the hill country for tea plantations and scenic train journeys. Finish with wildlife or beach relaxation depending on your travel style.\n\nThe key is to avoid long backtracking routes. Private transport and careful hotel selection can make the trip smoother, especially for families and honeymoon travelers.",
                'category' => 'Itinerary Planning',
                'tags' => 'Sri Lanka Itinerary, 10 Days, Travel Planning',
                'author_name' => 'Friendly Tours Team',
                'status' => BlogPost::STATUS_PUBLISHED,
                'is_featured' => true,
                'published_at' => now()->subDays(9),
                'sort_order' => 2,
                'meta_title' => '10-Day Sri Lanka Itinerary Guide',
                'meta_description' => 'Plan a 10-day Sri Lanka itinerary with culture, wildlife, hills and beaches.',
            ],
            [
                'title' => 'Sri Lanka Wildlife Tours: What to Expect',
                'excerpt' => 'A guide to wildlife experiences in Sri Lanka, including national parks, safari timing and responsible travel tips.',
                'content' => "Sri Lanka is one of Asia’s best wildlife destinations. Travelers can experience elephants, leopards, birds, crocodiles and rich biodiversity across several national parks.\n\nYala, Udawalawe, Wilpattu and Minneriya are among the most popular parks. Each park offers a different experience depending on the season and wildlife movement.\n\nResponsible wildlife tourism is important. Choose experienced guides, respect park rules and avoid disturbing animals for photographs.",
                'category' => 'Wildlife',
                'tags' => 'Wildlife, Safari, Yala, Udawalawe',
                'author_name' => 'Friendly Tours Team',
                'status' => BlogPost::STATUS_PUBLISHED,
                'is_featured' => true,
                'published_at' => now()->subDays(7),
                'sort_order' => 3,
                'meta_title' => 'Sri Lanka Wildlife Tours Guide',
                'meta_description' => 'What to expect from Sri Lanka wildlife tours and safaris.',
            ],
            [
                'title' => 'Best Time to Visit Sri Lanka',
                'excerpt' => 'Understand Sri Lanka’s weather patterns and choose the best season for your tour.',
                'content' => "Sri Lanka can be visited throughout the year, but the best region depends on the season. The island has two main monsoon patterns, so weather varies between the southwest, east coast and hill country.\n\nThe south and west coasts are popular from December to April, while the east coast is often better from May to September.\n\nA good travel consultant can help match your itinerary with the right season and destinations.",
                'category' => 'Travel Tips',
                'tags' => 'Weather, Best Time, Sri Lanka Travel',
                'author_name' => 'Friendly Tours Team',
                'status' => BlogPost::STATUS_PUBLISHED,
                'is_featured' => false,
                'published_at' => now()->subDays(5),
                'sort_order' => 4,
                'meta_title' => 'Best Time to Visit Sri Lanka',
                'meta_description' => 'Learn the best time to visit Sri Lanka based on weather and regions.',
            ],
            [
                'title' => 'Family Travel in Sri Lanka: Tips for a Comfortable Holiday',
                'excerpt' => 'Helpful tips for planning a family-friendly Sri Lanka holiday with children.',
                'content' => "Sri Lanka is a great destination for families because it offers short travel distances, wildlife, beaches, cultural sites and friendly hospitality.\n\nWhen traveling with children, choose a relaxed route, family-friendly hotels and avoid packing too many activities into one day.\n\nPrivate transport, flexible meal stops and carefully selected experiences can make the holiday comfortable for both parents and children.",
                'category' => 'Family Travel',
                'tags' => 'Family Travel, Sri Lanka With Kids, Holidays',
                'author_name' => 'Friendly Tours Team',
                'status' => BlogPost::STATUS_DRAFT,
                'is_featured' => false,
                'published_at' => null,
                'sort_order' => 5,
                'meta_title' => 'Family Travel in Sri Lanka',
                'meta_description' => 'Tips for planning a family-friendly Sri Lanka holiday.',
            ],
        ];

        foreach ($samples as $index => $sample) {
            $package = $packages->isNotEmpty()
                ? $packages[$index % $packages->count()]
                : null;

            BlogPost::query()->firstOrCreate(
                [
                    'slug' => Str::slug($sample['title']),
                ],
                [
                    ...$sample,
                    'slug' => Str::slug($sample['title']),
                    'tour_package_id' => $package?->id,
                    'featured_image' => null,
                ]
            );
        }
    }
}
