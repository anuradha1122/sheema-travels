<?php

namespace Database\Seeders;

use App\Models\ContactMessage;
use Illuminate\Database\Seeder;

class ContactMessageSeeder extends Seeder
{
    public function run(): void
    {
        $samples = [
            [
                'name' => 'Emily Carter',
                'email' => 'emily.carter@example.com',
                'phone' => '+441234567890',
                'country' => 'United Kingdom',
                'subject' => 'Custom Sri Lanka tour inquiry',
                'message' => 'We are planning a two-week Sri Lanka trip and would like help creating a custom itinerary with wildlife, beaches and culture.',
                'status' => ContactMessage::STATUS_NEW,
                'admin_note' => null,
                'read_at' => null,
                'replied_at' => null,
                'archived_at' => null,
            ],
            [
                'name' => 'Rajesh Mehta',
                'email' => 'rajesh.mehta@example.com',
                'phone' => '+919876543210',
                'country' => 'India',
                'subject' => 'Family holiday package',
                'message' => 'We need a family-friendly package with comfortable hotels and short travel times. Please share options.',
                'status' => ContactMessage::STATUS_READ,
                'admin_note' => 'Need to send family package options.',
                'read_at' => now()->subDay(),
                'replied_at' => null,
                'archived_at' => null,
            ],
            [
                'name' => 'Sophie Martin',
                'email' => 'sophie.martin@example.com',
                'phone' => '+33123456789',
                'country' => 'France',
                'subject' => 'Honeymoon travel inquiry',
                'message' => 'We are looking for a honeymoon itinerary with luxury hotels, beaches and scenic train journey.',
                'status' => ContactMessage::STATUS_REPLIED,
                'admin_note' => 'Replied with honeymoon package options.',
                'read_at' => now()->subDays(3),
                'replied_at' => now()->subDays(2),
                'archived_at' => null,
            ],
            [
                'name' => 'Michael Brown',
                'email' => 'michael.brown@example.com',
                'phone' => '+61412345678',
                'country' => 'Australia',
                'subject' => 'Travel dates question',
                'message' => 'What is the best month to visit Sri Lanka for wildlife and beaches?',
                'status' => ContactMessage::STATUS_ARCHIVED,
                'admin_note' => 'Answered and archived.',
                'read_at' => now()->subDays(8),
                'replied_at' => now()->subDays(7),
                'archived_at' => now()->subDays(5),
            ],
        ];

        foreach ($samples as $sample) {
            ContactMessage::query()->firstOrCreate(
                [
                    'email' => $sample['email'],
                    'subject' => $sample['subject'],
                ],
                $sample
            );
        }
    }
}
