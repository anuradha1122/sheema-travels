<?php

namespace Database\Seeders;

use App\Models\RentalVehicle;
use Illuminate\Database\Seeder;

class RentalVehicleSeeder extends Seeder
{
    public function run(): void
    {
        $vehicles = [
            [
                'name' => 'Mini Car',
                'vehicle_type' => 'mini_car',
                'short_description' => 'Budget friendly private car for solo travelers and couples.',
                'passenger_capacity' => 2,
                'luggage_capacity' => 2,
                'transmission' => 'Automatic',
                'fuel_type' => 'Petrol',
                'has_ac' => true,
                'base_price' => 45,
                'currency' => 'USD',
                'is_featured' => true,
                'sort_order' => 1,
            ],
            [
                'name' => 'Sedan',
                'vehicle_type' => 'sedan',
                'short_description' => 'Comfortable sedan for couples, business travelers and small families.',
                'passenger_capacity' => 3,
                'luggage_capacity' => 3,
                'transmission' => 'Automatic',
                'fuel_type' => 'Petrol',
                'has_ac' => true,
                'base_price' => 60,
                'currency' => 'USD',
                'is_featured' => true,
                'sort_order' => 2,
            ],
            [
                'name' => 'Van / KDH',
                'vehicle_type' => 'van',
                'short_description' => 'Spacious private van for families and groups.',
                'passenger_capacity' => 7,
                'luggage_capacity' => 7,
                'transmission' => 'Automatic',
                'fuel_type' => 'Diesel',
                'has_ac' => true,
                'base_price' => 90,
                'currency' => 'USD',
                'is_featured' => true,
                'sort_order' => 3,
            ],
            [
                'name' => 'SUV',
                'vehicle_type' => 'suv',
                'short_description' => 'Comfortable SUV for hill country tours and premium travel.',
                'passenger_capacity' => 4,
                'luggage_capacity' => 4,
                'transmission' => 'Automatic',
                'fuel_type' => 'Petrol',
                'has_ac' => true,
                'base_price' => 120,
                'currency' => 'USD',
                'is_featured' => false,
                'sort_order' => 4,
            ],
            [
                'name' => 'Luxury Car',
                'vehicle_type' => 'luxury_car',
                'short_description' => 'Premium private vehicle for luxury travel and VIP guests.',
                'passenger_capacity' => 3,
                'luggage_capacity' => 3,
                'transmission' => 'Automatic',
                'fuel_type' => 'Petrol',
                'has_ac' => true,
                'base_price' => 180,
                'currency' => 'USD',
                'is_featured' => false,
                'sort_order' => 5,
            ],
        ];

        foreach ($vehicles as $vehicle) {
            RentalVehicle::updateOrCreate(
                ['name' => $vehicle['name']],
                [
                    ...$vehicle,
                    'status' => RentalVehicle::STATUS_ACTIVE,
                ]
            );
        }
    }
}
