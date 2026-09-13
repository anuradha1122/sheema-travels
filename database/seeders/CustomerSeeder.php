<?php

namespace Database\Seeders;

use App\Models\Customer;
use Illuminate\Database\Seeder;

class CustomerSeeder extends Seeder
{
    public function run(): void
    {
        $customers = [
            [
                'name' => 'John Miller',
                'email' => 'john.miller@example.com',
                'phone' => '+1 555 100 200',
                'country' => 'United States',
                'source' => 'tour_booking',
                'total_touchpoints' => 3,
                'is_repeat_customer' => true,
                'last_activity_at' => now()->subDays(2),
            ],
            [
                'name' => 'Emily Watson',
                'email' => 'emily.watson@example.com',
                'phone' => '+44 7700 900123',
                'country' => 'United Kingdom',
                'source' => 'custom_trip_enquiry',
                'total_touchpoints' => 1,
                'is_repeat_customer' => false,
                'last_activity_at' => now()->subDays(5),
            ],
            [
                'name' => 'Hiro Tanaka',
                'email' => 'hiro.tanaka@example.com',
                'phone' => '+81 90 1234 5678',
                'country' => 'Japan',
                'source' => 'contact_message',
                'total_touchpoints' => 2,
                'is_repeat_customer' => true,
                'last_activity_at' => now()->subDays(10),
            ],
        ];

        foreach ($customers as $customer) {
            Customer::query()->updateOrCreate(
                [
                    'email' => $customer['email'],
                ],
                array_merge($customer, [
                    'uuid' => (string) str()->uuid(),
                    'status' => Customer::STATUS_ACTIVE,
                ])
            );
        }
    }
}
