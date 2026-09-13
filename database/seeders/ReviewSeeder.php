<?php

namespace Database\Seeders;

use App\Models\Review;
use App\Models\TourPackage;
use Illuminate\Database\Seeder;

class ReviewSeeder extends Seeder
{
    public function run(): void
    {
        $packages = TourPackage::query()
            ->where('status', TourPackage::STATUS_ACTIVE)
            ->orderBy('id')
            ->take(6)
            ->get();

        $samples = [
            [
                'customer_name' => 'Emily Carter',
                'country' => 'United Kingdom',
                'rating' => 5,
                'review_text' => 'Our Sri Lanka trip was beautifully organized. The itinerary had the perfect mix of wildlife, culture, beaches and time to relax.',
                'status' => Review::STATUS_ACTIVE,
                'is_featured' => true,
                'sort_order' => 1,
            ],
            [
                'customer_name' => 'Rajesh Mehta',
                'country' => 'India',
                'rating' => 5,
                'review_text' => 'A very comfortable family holiday. The team understood our requirements and planned everything carefully for our children.',
                'status' => Review::STATUS_ACTIVE,
                'is_featured' => true,
                'sort_order' => 2,
            ],
            [
                'customer_name' => 'Sophie Martin',
                'country' => 'France',
                'rating' => 5,
                'review_text' => 'The honeymoon package was unforgettable. Hotels, transport and sightseeing were handled smoothly from start to finish.',
                'status' => Review::STATUS_ACTIVE,
                'is_featured' => true,
                'sort_order' => 3,
            ],
            [
                'customer_name' => 'Michael Brown',
                'country' => 'Australia',
                'rating' => 4,
                'review_text' => 'Great wildlife and cultural experiences. The guide was friendly and the tour was flexible when we wanted small changes.',
                'status' => Review::STATUS_ACTIVE,
                'is_featured' => false,
                'sort_order' => 4,
            ],
            [
                'customer_name' => 'Laura Wilson',
                'country' => 'United States',
                'rating' => 5,
                'review_text' => 'As a solo traveler, I felt safe and well looked after. The cultural sites and local food experiences were excellent.',
                'status' => Review::STATUS_ACTIVE,
                'is_featured' => false,
                'sort_order' => 5,
            ],
            [
                'customer_name' => 'Daniel Weber',
                'country' => 'Germany',
                'rating' => 4,
                'review_text' => 'Well organized and professional service. The itinerary covered many highlights without feeling too rushed.',
                'status' => Review::STATUS_INACTIVE,
                'is_featured' => false,
                'sort_order' => 6,
            ],
        ];

        foreach ($samples as $index => $sample) {
            $package = $packages->isNotEmpty()
                ? $packages[$index % $packages->count()]
                : null;

            Review::query()->firstOrCreate(
                [
                    'customer_name' => $sample['customer_name'],
                    'country' => $sample['country'],
                ],
                [
                    ...$sample,
                    'tour_package_id' => $package?->id,
                    'image' => null,
                ]
            );
        }
    }
}
