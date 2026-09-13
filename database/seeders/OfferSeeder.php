<?php

namespace Database\Seeders;

use App\Models\Offer;
use App\Models\TourPackage;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class OfferSeeder extends Seeder
{
    public function run(): void
    {
        $packages = TourPackage::query()
            ->select('id', 'title')
            ->orderBy('id')
            ->get();

        $samplePackage = fn (int $index) => $packages->get($index)?->id;

        $offers = [
            [
                'tour_package_id' => $samplePackage(0),
                'title' => 'Summer Escape Sri Lanka',
                'short_description' => 'Enjoy a limited-time seasonal discount on selected Sri Lanka tour packages.',
                'description' => "Plan your tropical getaway with our Summer Escape Sri Lanka offer.\n\nThis promotion is ideal for couples, families, and small groups looking for a curated island experience with cultural highlights, beaches, nature, and scenic landscapes.",
                'discount_type' => Offer::DISCOUNT_TYPE_PERCENTAGE,
                'discount_value' => 15,
                'start_date' => now()->toDateString(),
                'end_date' => now()->addMonths(2)->toDateString(),
                'promo_code' => 'SUMMER15',
                'status' => Offer::STATUS_ACTIVE,
                'is_featured' => true,
                'sort_order' => 1,
                'meta_title' => 'Summer Sri Lanka Travel Offer',
                'meta_description' => 'Book selected Sri Lanka travel packages with a seasonal summer discount.',
            ],
            [
                'tour_package_id' => $samplePackage(1),
                'title' => 'Honeymoon Special Offer',
                'short_description' => 'A romantic Sri Lankan escape with special savings for honeymoon travelers.',
                'description' => "Celebrate your honeymoon with a carefully planned Sri Lankan journey.\n\nThis offer is designed for romantic stays, scenic destinations, cultural visits, and relaxing beach experiences.",
                'discount_type' => Offer::DISCOUNT_TYPE_FIXED,
                'discount_value' => 100,
                'start_date' => now()->toDateString(),
                'end_date' => now()->addMonths(3)->toDateString(),
                'promo_code' => 'LOVE100',
                'status' => Offer::STATUS_ACTIVE,
                'is_featured' => true,
                'sort_order' => 2,
                'meta_title' => 'Sri Lanka Honeymoon Travel Deal',
                'meta_description' => 'Special honeymoon promotion for romantic Sri Lanka tour packages.',
            ],
            [
                'tour_package_id' => null,
                'title' => 'Early Bird Booking Deal',
                'short_description' => 'Book early and unlock special benefits for your Sri Lankan holiday.',
                'description' => "Secure your trip early and enjoy exclusive travel benefits.\n\nThis general offer applies to selected future departures and custom tour plans.",
                'discount_type' => Offer::DISCOUNT_TYPE_PERCENTAGE,
                'discount_value' => 10,
                'start_date' => now()->toDateString(),
                'end_date' => now()->addMonths(4)->toDateString(),
                'promo_code' => 'EARLY10',
                'status' => Offer::STATUS_ACTIVE,
                'is_featured' => false,
                'sort_order' => 3,
                'meta_title' => 'Early Bird Sri Lanka Tour Offer',
                'meta_description' => 'Book your Sri Lanka tour early and enjoy special travel benefits.',
            ],
            [
                'tour_package_id' => $samplePackage(2),
                'title' => 'Family Holiday Promotion',
                'short_description' => 'Special family travel promotion for school holidays and group adventures.',
                'description' => "Travel across Sri Lanka with your family and enjoy a comfortable, flexible, and memorable island holiday.\n\nThis offer is suitable for families looking for a balance of culture, wildlife, beaches, and soft adventure.",
                'discount_type' => Offer::DISCOUNT_TYPE_NONE,
                'discount_value' => null,
                'start_date' => now()->toDateString(),
                'end_date' => now()->addMonths(5)->toDateString(),
                'promo_code' => 'FAMILYFUN',
                'status' => Offer::STATUS_ACTIVE,
                'is_featured' => false,
                'sort_order' => 4,
                'meta_title' => 'Family Sri Lanka Holiday Promotion',
                'meta_description' => 'Family-friendly Sri Lanka holiday promotion for selected tour packages.',
            ],
        ];

        foreach ($offers as $offerData) {
            $slug = Str::slug($offerData['title']);

            $offer = Offer::firstOrNew([
                'slug' => $slug,
            ]);

            $offer->fill(array_merge($offerData, [
                'slug' => $slug,
            ]));

            if (! $offer->uuid) {
                $offer->uuid = (string) Str::uuid();
            }

            $offer->save();
        }
    }
}
