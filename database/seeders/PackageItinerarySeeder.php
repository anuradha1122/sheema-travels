<?php

namespace Database\Seeders;

use App\Models\PackageItinerary;
use App\Models\TourPackage;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class PackageItinerarySeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::query()->first();

        $package = TourPackage::query()
            ->where('slug', 'sri-lanka-highlights-tour')
            ->first();

        if (! $package) {
            return;
        }

        $days = [
            [
                'day_number' => 1,
                'title' => 'Arrival and Negombo Stay',
                'location_name' => 'Negombo',
                'latitude' => 7.2083,
                'longitude' => 79.8358,
                'description' => 'Arrive at Bandaranaike International Airport and meet your private driver-guide. Transfer to Negombo for a relaxed first day by the coast.',
                'activities' => [
                    'Airport pickup',
                    'Transfer to Negombo hotel',
                    'Relax by the beach',
                    'Optional evening walk near Negombo lagoon',
                ],
                'highlights' => [
                    'Private airport assistance',
                    'Short first-day transfer',
                    'Coastal relaxation',
                ],
                'accommodation' => 'Negombo hotel or similar',
                'meal_plan' => 'Bed and Breakfast',
                'travel_time' => 'Airport to Negombo - 20 minutes',
                'transport_mode' => 'Private Car',
                'sort_order' => 1,
            ],
            [
                'day_number' => 2,
                'title' => 'Negombo to Sigiriya',
                'location_name' => 'Sigiriya',
                'latitude' => 7.9570,
                'longitude' => 80.7603,
                'description' => 'Travel inland to the Cultural Triangle and visit the iconic Sigiriya region, surrounded by history, lakes, and rural landscapes.',
                'activities' => [
                    'Breakfast at hotel',
                    'Drive to Sigiriya',
                    'Visit local village area',
                    'Evening leisure at hotel',
                ],
                'highlights' => [
                    'Cultural Triangle route',
                    'Village landscapes',
                    'Sigiriya region stay',
                ],
                'accommodation' => 'Sigiriya hotel or similar',
                'meal_plan' => 'Half Board',
                'travel_time' => 'Negombo to Sigiriya - 4 hours',
                'transport_mode' => 'Private Car',
                'sort_order' => 2,
            ],
            [
                'day_number' => 3,
                'title' => 'Sigiriya Rock Fortress and Kandy',
                'location_name' => 'Kandy',
                'latitude' => 7.2906,
                'longitude' => 80.6337,
                'description' => 'Climb Sigiriya Rock Fortress in the morning before continuing to Kandy, the cultural capital of Sri Lanka.',
                'activities' => [
                    'Climb Sigiriya Rock Fortress',
                    'Visit spice garden en route',
                    'Drive to Kandy',
                    'Evening walk near Kandy Lake',
                ],
                'highlights' => [
                    'UNESCO World Heritage site',
                    'Ancient frescoes and water gardens',
                    'Kandy hill capital',
                ],
                'accommodation' => 'Kandy hotel or similar',
                'meal_plan' => 'Half Board',
                'travel_time' => 'Sigiriya to Kandy - 3.5 hours',
                'transport_mode' => 'Private Car',
                'sort_order' => 3,
            ],
            [
                'day_number' => 4,
                'title' => 'Kandy to Nuwara Eliya',
                'location_name' => 'Nuwara Eliya',
                'latitude' => 6.9497,
                'longitude' => 80.7891,
                'description' => 'Visit Kandy highlights and continue through tea country to Nuwara Eliya, known for its cool climate and colonial charm.',
                'activities' => [
                    'Visit Temple of the Tooth',
                    'Explore Royal Botanical Gardens',
                    'Drive through tea plantations',
                    'Visit tea factory',
                ],
                'highlights' => [
                    'Temple of the Tooth',
                    'Tea country scenery',
                    'Cool hill climate',
                ],
                'accommodation' => 'Nuwara Eliya hotel or similar',
                'meal_plan' => 'Half Board',
                'travel_time' => 'Kandy to Nuwara Eliya - 3 hours',
                'transport_mode' => 'Private Car',
                'sort_order' => 4,
            ],
            [
                'day_number' => 5,
                'title' => 'Nuwara Eliya to Ella',
                'location_name' => 'Ella',
                'latitude' => 6.8667,
                'longitude' => 81.0466,
                'description' => 'Enjoy one of Sri Lanka’s most scenic hill country routes and continue to Ella, a relaxed mountain village.',
                'activities' => [
                    'Morning visit around Nuwara Eliya',
                    'Scenic hill country travel',
                    'Visit Nine Arch Bridge',
                    'Leisure in Ella town',
                ],
                'highlights' => [
                    'Mountain scenery',
                    'Nine Arch Bridge',
                    'Ella village atmosphere',
                ],
                'accommodation' => 'Ella hotel or similar',
                'meal_plan' => 'Half Board',
                'travel_time' => 'Nuwara Eliya to Ella - 3 hours',
                'transport_mode' => 'Private Car',
                'sort_order' => 5,
            ],
            [
                'day_number' => 6,
                'title' => 'Ella to Yala',
                'location_name' => 'Yala National Park',
                'latitude' => 6.3725,
                'longitude' => 81.5185,
                'description' => 'Leave the hill country and travel towards Yala National Park, one of Sri Lanka’s best-known wildlife regions.',
                'activities' => [
                    'Optional Little Adam’s Peak hike',
                    'Drive to Yala',
                    'Evening leisure near national park',
                ],
                'highlights' => [
                    'Hill country to dry zone route',
                    'Yala wildlife region',
                    'Nature-focused stay',
                ],
                'accommodation' => 'Yala hotel or safari lodge',
                'meal_plan' => 'Half Board',
                'travel_time' => 'Ella to Yala - 3 hours',
                'transport_mode' => 'Private Car',
                'sort_order' => 6,
            ],
            [
                'day_number' => 7,
                'title' => 'Yala Safari and Galle',
                'location_name' => 'Galle',
                'latitude' => 6.0535,
                'longitude' => 80.2210,
                'description' => 'Start early with a Yala safari experience and later continue to the southern coast and historic Galle.',
                'activities' => [
                    'Morning jeep safari in Yala',
                    'Wildlife photography',
                    'Drive to Galle',
                    'Evening at leisure',
                ],
                'highlights' => [
                    'Yala jeep safari',
                    'Chance to see elephants and leopards',
                    'Southern coastal route',
                ],
                'accommodation' => 'Galle hotel or similar',
                'meal_plan' => 'Bed and Breakfast',
                'travel_time' => 'Yala to Galle - 4 hours',
                'transport_mode' => 'Private Car and Safari Jeep',
                'sort_order' => 7,
            ],
        ];

        foreach ($days as $day) {
            PackageItinerary::query()->updateOrCreate(
                [
                    'tour_package_id' => $package->id,
                    'day_number' => $day['day_number'],
                ],
                [
                    'uuid' => (string) Str::uuid(),
                    'title' => $day['title'],
                    'location_name' => $day['location_name'],
                    'latitude' => $day['latitude'],
                    'longitude' => $day['longitude'],
                    'description' => $day['description'],
                    'activities' => $day['activities'],
                    'highlights' => $day['highlights'],
                    'accommodation' => $day['accommodation'],
                    'meal_plan' => $day['meal_plan'],
                    'travel_time' => $day['travel_time'],
                    'transport_mode' => $day['transport_mode'],
                    'status' => PackageItinerary::STATUS_ACTIVE,
                    'sort_order' => $day['sort_order'],
                    'created_by' => $admin?->id,
                    'updated_by' => $admin?->id,
                ]
            );
        }
    }
}
