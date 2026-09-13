<?php

namespace Database\Seeders;

use App\Models\Destination;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class DestinationSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::query()->first();

        $destinations = [
            [
                'name' => 'Sigiriya',
                'short_description' => 'Ancient rock fortress and one of Sri Lanka’s most iconic landmarks.',
                'description' => 'Sigiriya is famous for its ancient rock fortress, frescoes, water gardens, and panoramic views over the Cultural Triangle.',
                'province' => 'Central Province',
                'district' => 'Matale',
                'best_time_to_visit' => 'January to April',
                'highlights' => 'Sigiriya Rock Fortress, Frescoes, Water Gardens, Pidurangala Rock, Village Safari',
                'latitude' => 7.9570,
                'longitude' => 80.7603,
                'is_featured' => true,
                'sort_order' => 1,
            ],
            [
                'name' => 'Kandy',
                'short_description' => 'Cultural capital of Sri Lanka and home to the Temple of the Tooth.',
                'description' => 'Kandy is a beautiful hill city known for the Temple of the Tooth Relic, Kandy Lake, traditional dance, and botanical gardens.',
                'province' => 'Central Province',
                'district' => 'Kandy',
                'best_time_to_visit' => 'December to April',
                'highlights' => 'Temple of the Tooth, Kandy Lake, Royal Botanical Gardens, Cultural Dance Show, Udawattakele Sanctuary',
                'latitude' => 7.2906,
                'longitude' => 80.6337,
                'is_featured' => true,
                'sort_order' => 2,
            ],
            [
                'name' => 'Nuwara Eliya',
                'short_description' => 'Cool hill country destination surrounded by tea plantations.',
                'description' => 'Nuwara Eliya offers misty mountains, colonial charm, tea estates, waterfalls, gardens, and cool climate.',
                'province' => 'Central Province',
                'district' => 'Nuwara Eliya',
                'best_time_to_visit' => 'February to April',
                'highlights' => 'Tea Plantations, Gregory Lake, Horton Plains, Hakgala Botanical Garden, Waterfalls',
                'latitude' => 6.9497,
                'longitude' => 80.7891,
                'is_featured' => true,
                'sort_order' => 3,
            ],
            [
                'name' => 'Ella',
                'short_description' => 'Scenic mountain village famous for hikes, waterfalls, and train views.',
                'description' => 'Ella is loved for Little Adam’s Peak, Nine Arch Bridge, tea estates, waterfalls, and relaxed mountain atmosphere.',
                'province' => 'Uva Province',
                'district' => 'Badulla',
                'best_time_to_visit' => 'January to May',
                'highlights' => 'Nine Arch Bridge, Little Adam’s Peak, Ella Rock, Ravana Falls, Tea Estates',
                'latitude' => 6.8667,
                'longitude' => 81.0466,
                'is_featured' => true,
                'sort_order' => 4,
            ],
            [
                'name' => 'Yala National Park',
                'short_description' => 'Sri Lanka’s most famous wildlife park, known for leopards and elephants.',
                'description' => 'Yala National Park is one of the best places in Sri Lanka for safari experiences, wildlife photography, and leopard sightings.',
                'province' => 'Southern Province',
                'district' => 'Hambantota',
                'best_time_to_visit' => 'February to July',
                'highlights' => 'Leopard Safari, Elephants, Bird Watching, Jeep Safari, Wildlife Photography',
                'latitude' => 6.3725,
                'longitude' => 81.5185,
                'is_featured' => true,
                'sort_order' => 5,
            ],
            [
                'name' => 'Galle',
                'short_description' => 'Historic coastal city with the famous Dutch Fort.',
                'description' => 'Galle is known for its UNESCO-listed Dutch Fort, colonial streets, boutique hotels, coastal views, and cafes.',
                'province' => 'Southern Province',
                'district' => 'Galle',
                'best_time_to_visit' => 'December to April',
                'highlights' => 'Galle Fort, Lighthouse, Dutch Architecture, Ramparts, Boutique Cafes',
                'latitude' => 6.0535,
                'longitude' => 80.2210,
                'is_featured' => true,
                'sort_order' => 6,
            ],
            [
                'name' => 'Mirissa',
                'short_description' => 'Popular beach destination for whale watching and tropical relaxation.',
                'description' => 'Mirissa offers beautiful beaches, whale watching, surfing, seafood, and relaxed coastal nightlife.',
                'province' => 'Southern Province',
                'district' => 'Matara',
                'best_time_to_visit' => 'December to April',
                'highlights' => 'Whale Watching, Mirissa Beach, Coconut Tree Hill, Surfing, Sunset Views',
                'latitude' => 5.9485,
                'longitude' => 80.4713,
                'is_featured' => false,
                'sort_order' => 7,
            ],
            [
                'name' => 'Anuradhapura',
                'short_description' => 'Ancient sacred city with ruins, stupas, and Buddhist heritage.',
                'description' => 'Anuradhapura is one of Sri Lanka’s ancient capitals, filled with sacred temples, giant stupas, and archaeological treasures.',
                'province' => 'North Central Province',
                'district' => 'Anuradhapura',
                'best_time_to_visit' => 'May to September',
                'highlights' => 'Ruwanwelisaya, Sri Maha Bodhi, Jetavanaramaya, Ancient Ruins, Sacred City',
                'latitude' => 8.3114,
                'longitude' => 80.4037,
                'is_featured' => false,
                'sort_order' => 8,
            ],
            [
                'name' => 'Polonnaruwa',
                'short_description' => 'Ancient royal city with impressive ruins and stone carvings.',
                'description' => 'Polonnaruwa is a historic city known for royal palaces, temples, statues, and ancient irrigation works.',
                'province' => 'North Central Province',
                'district' => 'Polonnaruwa',
                'best_time_to_visit' => 'May to September',
                'highlights' => 'Gal Vihara, Royal Palace, Parakrama Samudraya, Ancient Temples, Archaeological Museum',
                'latitude' => 7.9403,
                'longitude' => 81.0188,
                'is_featured' => false,
                'sort_order' => 9,
            ],
            [
                'name' => 'Trincomalee',
                'short_description' => 'East coast beach destination with blue waters and cultural sites.',
                'description' => 'Trincomalee is known for Nilaveli Beach, Pigeon Island, whale watching, hot springs, and the Koneswaram Temple.',
                'province' => 'Eastern Province',
                'district' => 'Trincomalee',
                'best_time_to_visit' => 'May to September',
                'highlights' => 'Nilaveli Beach, Pigeon Island, Koneswaram Temple, Hot Springs, Whale Watching',
                'latitude' => 8.5874,
                'longitude' => 81.2152,
                'is_featured' => false,
                'sort_order' => 10,
            ],
        ];

        foreach ($destinations as $destination) {
            $slug = Str::slug($destination['name']);

            $record = Destination::query()->firstOrNew([
                'slug' => $slug,
            ]);

            if (! $record->exists) {
                $record->uuid = (string) Str::uuid();
                $record->created_by = $admin?->id;
            }

            $record->fill([
                'name' => $destination['name'],
                'slug' => $slug,
                'short_description' => $destination['short_description'],
                'description' => $destination['description'],
                'province' => $destination['province'],
                'district' => $destination['district'],
                'best_time_to_visit' => $destination['best_time_to_visit'],
                'highlights' => $destination['highlights'],
                'latitude' => $destination['latitude'],
                'longitude' => $destination['longitude'],
                'is_featured' => $destination['is_featured'],
                'status' => Destination::STATUS_ACTIVE,
                'sort_order' => $destination['sort_order'],
                'meta_title' => "{$destination['name']} Travel Guide - Friendly Tours",
                'meta_description' => $destination['short_description'],
                'updated_by' => $admin?->id,
            ]);

            $record->save();
        }
    }
}
