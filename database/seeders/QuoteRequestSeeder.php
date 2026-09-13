<?php

namespace Database\Seeders;

use App\Models\QuoteRequest;
use App\Models\TourPackage;
use Illuminate\Database\Seeder;

class QuoteRequestSeeder extends Seeder
{
    public function run(): void
    {
        $packages = TourPackage::query()
            ->where('status', TourPackage::STATUS_ACTIVE)
            ->orderBy('id')
            ->take(5)
            ->get();

        if ($packages->isEmpty()) {
            return;
        }

        $samples = [
            [
                'customer_name' => 'Emily Carter',
                'customer_email' => 'emily.carter@example.com',
                'customer_phone' => '+441234567890',
                'customer_country' => 'United Kingdom',
                'travel_date' => now()->addDays(45)->toDateString(),
                'adults' => 2,
                'children' => 0,
                'message' => 'We are interested in a private Sri Lanka tour with comfortable hotels and wildlife experiences.',
                'status' => QuoteRequest::STATUS_NEW,
                'admin_note' => null,
                'contacted_at' => null,
                'quoted_at' => null,
                'confirmed_at' => null,
                'cancelled_at' => null,
            ],
            [
                'customer_name' => 'Rajesh Mehta',
                'customer_email' => 'rajesh.mehta@example.com',
                'customer_phone' => '+919876543210',
                'customer_country' => 'India',
                'travel_date' => now()->addDays(60)->toDateString(),
                'adults' => 4,
                'children' => 2,
                'message' => 'Family trip request. Need child-friendly hotels and a relaxed itinerary.',
                'status' => QuoteRequest::STATUS_CONTACTED,
                'admin_note' => 'Contacted by WhatsApp. Waiting for exact arrival date.',
                'contacted_at' => now()->subDay(),
                'quoted_at' => null,
                'confirmed_at' => null,
                'cancelled_at' => null,
            ],
            [
                'customer_name' => 'Sophie Martin',
                'customer_email' => 'sophie.martin@example.com',
                'customer_phone' => '+33123456789',
                'customer_country' => 'France',
                'travel_date' => now()->addDays(90)->toDateString(),
                'adults' => 2,
                'children' => 0,
                'message' => 'Honeymoon tour request with beach stay and luxury hotel options.',
                'status' => QuoteRequest::STATUS_QUOTED,
                'admin_note' => 'Quotation sent with luxury and premium hotel options.',
                'contacted_at' => now()->subDays(3),
                'quoted_at' => now()->subDays(2),
                'confirmed_at' => null,
                'cancelled_at' => null,
            ],
            [
                'customer_name' => 'Michael Brown',
                'customer_email' => 'michael.brown@example.com',
                'customer_phone' => '+61412345678',
                'customer_country' => 'Australia',
                'travel_date' => now()->addDays(75)->toDateString(),
                'adults' => 3,
                'children' => 1,
                'message' => 'Interested in wildlife, culture and beaches. Need a 10-day package.',
                'status' => QuoteRequest::STATUS_CONFIRMED,
                'admin_note' => 'Confirmed package. Advance payment pending.',
                'contacted_at' => now()->subDays(8),
                'quoted_at' => now()->subDays(7),
                'confirmed_at' => now()->subDays(4),
                'cancelled_at' => null,
            ],
            [
                'customer_name' => 'Laura Wilson',
                'customer_email' => 'laura.wilson@example.com',
                'customer_phone' => '+12025550123',
                'customer_country' => 'United States',
                'travel_date' => now()->addDays(30)->toDateString(),
                'adults' => 1,
                'children' => 0,
                'message' => 'Solo traveler. Looking for a short cultural trip.',
                'status' => QuoteRequest::STATUS_CANCELLED,
                'admin_note' => 'Customer cancelled due to date conflict.',
                'contacted_at' => now()->subDays(5),
                'quoted_at' => null,
                'confirmed_at' => null,
                'cancelled_at' => now()->subDays(2),
            ],
        ];

        foreach ($samples as $index => $sample) {
            $package = $packages[$index % $packages->count()];

            QuoteRequest::query()->firstOrCreate(
                [
                    'customer_email' => $sample['customer_email'],
                    'tour_package_id' => $package->id,
                ],
                [
                    'tour_package_id' => $package->id,
                    'customer_name' => $sample['customer_name'],
                    'customer_phone' => $sample['customer_phone'],
                    'customer_country' => $sample['customer_country'],
                    'travel_date' => $sample['travel_date'],
                    'adults' => $sample['adults'],
                    'children' => $sample['children'],
                    'message' => $sample['message'],
                    'status' => $sample['status'],
                    'admin_note' => $sample['admin_note'],
                    'contacted_at' => $sample['contacted_at'],
                    'quoted_at' => $sample['quoted_at'],
                    'confirmed_at' => $sample['confirmed_at'],
                    'cancelled_at' => $sample['cancelled_at'],
                ]
            );
        }
    }
}
