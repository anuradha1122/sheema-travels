<?php

namespace Database\Seeders;

use App\Models\CustomTripEnquiry;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class CustomTripEnquirySeeder extends Seeder
{
    public function run(): void
    {
        $enquiries = [
            [
                'customer_name' => 'Emily Carter',
                'email' => 'emily.carter@example.com',
                'phone' => '+61412345678',
                'country' => 'Australia',
                'preferred_destinations' => ['Sigiriya', 'Kandy', 'Ella', 'Mirissa'],
                'travel_start_date' => now()->addMonth()->toDateString(),
                'travel_end_date' => now()->addMonth()->addDays(10)->toDateString(),
                'adults' => 2,
                'children' => 0,
                'budget_range' => '2500_5000',
                'accommodation_type' => 'boutique_hotel',
                'travel_style' => 'honeymoon',
                'message' => 'We want a romantic trip with culture, nature, and beach time.',
                'status' => CustomTripEnquiry::STATUS_NEW,
                'admin_note' => null,
            ],
            [
                'customer_name' => 'Michael Brown',
                'email' => 'michael.brown@example.com',
                'phone' => '+442012345678',
                'country' => 'United Kingdom',
                'preferred_destinations' => ['Yala National Park', 'Ella', 'Galle'],
                'travel_start_date' => now()->addMonths(2)->toDateString(),
                'travel_end_date' => now()->addMonths(2)->addDays(12)->toDateString(),
                'adults' => 4,
                'children' => 2,
                'budget_range' => '5000_10000',
                'accommodation_type' => 'resort',
                'travel_style' => 'family',
                'message' => 'Family-friendly itinerary with wildlife, easy travel times, and good hotels.',
                'status' => CustomTripEnquiry::STATUS_CONTACTED,
                'admin_note' => 'Asked for child-friendly hotels and private vehicle.',
                'contacted_at' => now(),
            ],
            [
                'customer_name' => 'Sophie Martin',
                'email' => 'sophie.martin@example.com',
                'phone' => '+33123456789',
                'country' => 'France',
                'preferred_destinations' => ['Anuradhapura', 'Polonnaruwa', 'Kandy'],
                'travel_start_date' => now()->addMonths(3)->toDateString(),
                'travel_end_date' => now()->addMonths(3)->addDays(8)->toDateString(),
                'adults' => 1,
                'children' => 0,
                'budget_range' => '1000_2500',
                'accommodation_type' => 'mixed',
                'travel_style' => 'cultural',
                'message' => 'Interested in ancient cities, temples, history, and local food.',
                'status' => CustomTripEnquiry::STATUS_PLANNING,
                'admin_note' => 'Prepare cultural triangle route.',
            ],
        ];

        foreach ($enquiries as $data) {
            $enquiry = CustomTripEnquiry::firstOrNew([
                'email' => $data['email'],
                'travel_start_date' => $data['travel_start_date'],
            ]);

            $enquiry->fill($data);

            if (! $enquiry->uuid) {
                $enquiry->uuid = (string) Str::uuid();
            }

            $enquiry->save();
        }
    }
}
