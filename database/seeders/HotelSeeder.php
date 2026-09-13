<?php

namespace Database\Seeders;

use App\Models\Destination;
use App\Models\Hotel;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class HotelSeeder extends Seeder
{
    public function run(): void
    {
        $destination = Destination::query()->first();

        $hotels = [
            [
                'name' => 'Ceylon Heritage Boutique Hotel',
                'short_description' => 'A boutique hotel close to cultural attractions with comfortable rooms and local hospitality.',
                'description' => 'Ceylon Heritage Boutique Hotel is a comfortable accommodation partner suitable for cultural tours, family holidays and private Sri Lanka itineraries.',
                'city' => 'Kandy',
                'district' => 'Kandy',
                'province' => 'Central Province',
                'star_rating' => 4,
                'accommodation_type' => Hotel::TYPE_BOUTIQUE_HOTEL,
                'price_range' => Hotel::PRICE_MID_RANGE,
                'amenities' => ['WiFi', 'Restaurant', 'Airport pickup', 'Family rooms'],
                'is_featured' => true,
                'is_preferred_partner' => true,
                'sort_order' => 1,
            ],
            [
                'name' => 'Southern Ocean Resort',
                'short_description' => 'A beach resort for relaxed coastal stays and honeymoon travel experiences.',
                'description' => 'Southern Ocean Resort is ideal for travelers looking for beach relaxation, ocean views and easy access to southern coastal attractions.',
                'city' => 'Mirissa',
                'district' => 'Matara',
                'province' => 'Southern Province',
                'star_rating' => 5,
                'accommodation_type' => Hotel::TYPE_RESORT,
                'price_range' => Hotel::PRICE_LUXURY,
                'amenities' => ['Pool', 'Beach access', 'Spa', 'Restaurant', 'Ocean view'],
                'is_featured' => true,
                'is_preferred_partner' => true,
                'sort_order' => 2,
            ],
            [
                'name' => 'Hill Country Eco Lodge',
                'short_description' => 'A quiet eco lodge surrounded by tea country and mountain scenery.',
                'description' => 'Hill Country Eco Lodge is suitable for nature lovers, hikers and travelers exploring Sri Lanka’s central highlands.',
                'city' => 'Ella',
                'district' => 'Badulla',
                'province' => 'Uva Province',
                'star_rating' => 3,
                'accommodation_type' => Hotel::TYPE_ECO_LODGE,
                'price_range' => Hotel::PRICE_BUDGET,
                'amenities' => ['WiFi', 'Mountain view', 'Breakfast', 'Nature trails'],
                'is_featured' => false,
                'is_preferred_partner' => false,
                'sort_order' => 3,
            ],
        ];

        foreach ($hotels as $hotel) {
            Hotel::query()->updateOrCreate(
                ['slug' => Str::slug($hotel['name'])],
                array_merge($hotel, [
                    'uuid' => (string) Str::uuid(),
                    'destination_id' => $destination?->id,
                    'featured_image' => null,
                    'gallery_images' => [],
                    'address' => $hotel['city'] . ', Sri Lanka',
                    'contact_email' => 'info@example.com',
                    'contact_phone' => '+94112223344',
                    'website_url' => null,
                    'latitude' => null,
                    'longitude' => null,
                    'check_in_time' => '14:00',
                    'check_out_time' => '11:00',
                    'status' => Hotel::STATUS_ACTIVE,
                    'meta_title' => $hotel['name'] . ' | Friendly Tours',
                    'meta_description' => $hotel['short_description'],
                ])
            );
        }
    }
}
