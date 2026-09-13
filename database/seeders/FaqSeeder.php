<?php

namespace Database\Seeders;

use App\Models\Faq;
use Illuminate\Database\Seeder;

class FaqSeeder extends Seeder
{
    public function run(): void
    {
        $samples = [
            [
                'question' => 'Do I need a visa to visit Sri Lanka?',
                'answer' => 'Most travelers need an Electronic Travel Authorization or visa before entering Sri Lanka. Requirements can change depending on your nationality, so we recommend checking the official immigration website before travel.',
                'category' => 'Travel Documents',
                'status' => Faq::STATUS_ACTIVE,
                'is_featured' => true,
                'sort_order' => 1,
            ],
            [
                'question' => 'Can you create a custom Sri Lanka itinerary?',
                'answer' => 'Yes. We can create custom itineraries based on your travel dates, interests, group size, hotel preference and budget. You can send us your requirements through the contact form or quote request form.',
                'category' => 'Tour Planning',
                'status' => Faq::STATUS_ACTIVE,
                'is_featured' => true,
                'sort_order' => 2,
            ],
            [
                'question' => 'What is the best time to visit Sri Lanka?',
                'answer' => 'Sri Lanka can be visited throughout the year, but the best region depends on the season. The south and west coasts are generally popular from December to April, while the east coast is often better from May to September.',
                'category' => 'Weather',
                'status' => Faq::STATUS_ACTIVE,
                'is_featured' => true,
                'sort_order' => 3,
            ],
            [
                'question' => 'Are your tours private or group tours?',
                'answer' => 'Most of our tours are private and can be customized. This gives you more flexibility with timing, hotels, sightseeing and travel pace.',
                'category' => 'Tour Planning',
                'status' => Faq::STATUS_ACTIVE,
                'is_featured' => true,
                'sort_order' => 4,
            ],
            [
                'question' => 'Can you arrange airport pickup?',
                'answer' => 'Yes. Airport pickup and drop-off can be arranged as part of your tour package or as a separate transfer service.',
                'category' => 'Transport',
                'status' => Faq::STATUS_ACTIVE,
                'is_featured' => false,
                'sort_order' => 5,
            ],
            [
                'question' => 'Can I change my itinerary after booking?',
                'answer' => 'Changes may be possible depending on hotel availability, transport arrangements and timing. Please contact us as early as possible if you need to make changes.',
                'category' => 'Booking',
                'status' => Faq::STATUS_ACTIVE,
                'is_featured' => false,
                'sort_order' => 6,
            ],
            [
                'question' => 'Do you provide hotel booking support?',
                'answer' => 'Yes. We can recommend and arrange hotels based on your preferred comfort level, location and budget.',
                'category' => 'Accommodation',
                'status' => Faq::STATUS_ACTIVE,
                'is_featured' => false,
                'sort_order' => 7,
            ],
            [
                'question' => 'Is Sri Lanka suitable for family holidays?',
                'answer' => 'Yes. Sri Lanka is a great destination for family travel, with wildlife parks, beaches, cultural sites and scenic hill country routes. We can design relaxed itineraries suitable for children and families.',
                'category' => 'Family Travel',
                'status' => Faq::STATUS_ACTIVE,
                'is_featured' => false,
                'sort_order' => 8,
            ],
            [
                'question' => 'Do you offer honeymoon packages?',
                'answer' => 'Yes. We can arrange honeymoon tours with romantic hotels, scenic routes, beach stays, private experiences and special celebrations.',
                'category' => 'Special Tours',
                'status' => Faq::STATUS_ACTIVE,
                'is_featured' => false,
                'sort_order' => 9,
            ],
            [
                'question' => 'Can inactive FAQs be hidden from the public page?',
                'answer' => 'Yes. FAQs with inactive status are hidden from the public FAQ page and remain available only in the admin panel.',
                'category' => 'Admin',
                'status' => Faq::STATUS_INACTIVE,
                'is_featured' => false,
                'sort_order' => 10,
            ],
        ];

        foreach ($samples as $sample) {
            Faq::query()->firstOrCreate(
                [
                    'question' => $sample['question'],
                ],
                $sample
            );
        }
    }
}
