<?php

namespace Database\Seeders;

use App\Models\TeamMember;
use Illuminate\Database\Seeder;

class TeamMemberSeeder extends Seeder
{
    public function run(): void
    {
        $samples = [
            [
                'name' => 'Kasun Perera',
                'designation' => 'Senior Travel Consultant',
                'bio' => 'Kasun helps travelers design custom Sri Lanka itineraries with culture, wildlife, beaches and hill country experiences.',
                'photo' => null,
                'email' => 'kasun@example.com',
                'phone' => '+94771234567',
                'facebook_url' => null,
                'instagram_url' => null,
                'linkedin_url' => null,
                'status' => TeamMember::STATUS_ACTIVE,
                'is_featured' => true,
                'sort_order' => 1,
            ],
            [
                'name' => 'Nimali Fernando',
                'designation' => 'Tour Operations Manager',
                'bio' => 'Nimali coordinates hotels, transport and daily operations to make sure every tour runs smoothly.',
                'photo' => null,
                'email' => 'nimali@example.com',
                'phone' => '+94772345678',
                'facebook_url' => null,
                'instagram_url' => null,
                'linkedin_url' => null,
                'status' => TeamMember::STATUS_ACTIVE,
                'is_featured' => true,
                'sort_order' => 2,
            ],
            [
                'name' => 'Dilan Jayasuriya',
                'designation' => 'Destination Specialist',
                'bio' => 'Dilan specializes in wildlife parks, cultural routes and scenic hill country experiences across Sri Lanka.',
                'photo' => null,
                'email' => 'dilan@example.com',
                'phone' => '+94773456789',
                'facebook_url' => null,
                'instagram_url' => null,
                'linkedin_url' => null,
                'status' => TeamMember::STATUS_ACTIVE,
                'is_featured' => true,
                'sort_order' => 3,
            ],
            [
                'name' => 'Ayesha Silva',
                'designation' => 'Customer Support Executive',
                'bio' => 'Ayesha assists guests with inquiries, travel updates and support before and during their holiday.',
                'photo' => null,
                'email' => 'ayesha@example.com',
                'phone' => '+94774567890',
                'facebook_url' => null,
                'instagram_url' => null,
                'linkedin_url' => null,
                'status' => TeamMember::STATUS_ACTIVE,
                'is_featured' => false,
                'sort_order' => 4,
            ],
            [
                'name' => 'Ruwan Bandara',
                'designation' => 'Local Tour Guide',
                'bio' => 'Ruwan brings local knowledge, cultural stories and destination insights to private tours around the island.',
                'photo' => null,
                'email' => 'ruwan@example.com',
                'phone' => '+94775678901',
                'facebook_url' => null,
                'instagram_url' => null,
                'linkedin_url' => null,
                'status' => TeamMember::STATUS_ACTIVE,
                'is_featured' => false,
                'sort_order' => 5,
            ],
        ];

        foreach ($samples as $sample) {
            TeamMember::query()->firstOrCreate(
                [
                    'email' => $sample['email'],
                ],
                $sample
            );
        }
    }
}
