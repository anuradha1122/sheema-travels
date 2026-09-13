<?php

namespace Database\Seeders;

use App\Models\Offer;
use App\Models\TourBooking;
use App\Models\TourPackage;
use Illuminate\Database\Seeder;

class TourBookingSeeder extends Seeder
{
    public function run(): void
    {
        $tourPackage = TourPackage::query()->first();
        $offer = Offer::query()->where('status', Offer::STATUS_ACTIVE)->first();

        if (! $tourPackage) {
            return;
        }

        $bookings = [
            [
                'customer_name' => 'Michael Anderson',
                'email' => 'michael.anderson@example.com',
                'phone' => '+441234567890',
                'country' => 'United Kingdom',
                'travel_start_date' => now()->addDays(35)->toDateString(),
                'travel_end_date' => now()->addDays(42)->toDateString(),
                'adults' => 2,
                'children' => 0,
                'room_preference' => TourBooking::ROOM_DOUBLE,
                'pickup_location' => 'Bandaranaike International Airport',
                'special_requirements' => 'Interested in cultural sites and wildlife safari.',
                'estimated_total' => 1850.00,
                'payment_status' => TourBooking::PAYMENT_UNPAID,
                'booking_status' => TourBooking::STATUS_PENDING,
            ],
            [
                'customer_name' => 'Emma Williams',
                'email' => 'emma.williams@example.com',
                'phone' => '+61412345678',
                'country' => 'Australia',
                'travel_start_date' => now()->addDays(60)->toDateString(),
                'travel_end_date' => now()->addDays(68)->toDateString(),
                'adults' => 2,
                'children' => 2,
                'room_preference' => TourBooking::ROOM_FAMILY,
                'pickup_location' => 'Colombo hotel',
                'special_requirements' => 'Family friendly hotels preferred.',
                'estimated_total' => 2450.00,
                'payment_status' => TourBooking::PAYMENT_DEPOSIT_PAID,
                'booking_status' => TourBooking::STATUS_CONFIRMED,
                'confirmed_at' => now(),
            ],
            [
                'customer_name' => 'Daniel Lee',
                'email' => 'daniel.lee@example.com',
                'phone' => '+821012345678',
                'country' => 'South Korea',
                'travel_start_date' => now()->addDays(20)->toDateString(),
                'travel_end_date' => now()->addDays(25)->toDateString(),
                'adults' => 1,
                'children' => 0,
                'room_preference' => TourBooking::ROOM_SINGLE,
                'pickup_location' => 'Negombo',
                'special_requirements' => 'Photography focused itinerary.',
                'estimated_total' => 980.00,
                'payment_status' => TourBooking::PAYMENT_PAID,
                'booking_status' => TourBooking::STATUS_COMPLETED,
                'confirmed_at' => now()->subDays(5),
            ],
        ];

        foreach ($bookings as $booking) {
            TourBooking::query()->updateOrCreate(
                [
                    'email' => $booking['email'],
                    'tour_package_id' => $tourPackage->id,
                    'travel_start_date' => $booking['travel_start_date'],
                ],
                array_merge($booking, [
                    'tour_package_id' => $tourPackage->id,
                    'offer_id' => $offer?->id,
                ])
            );
        }
    }
}
