<?php

namespace Database\Seeders;

use App\Models\BookingFinancialDocument;
use App\Models\TourBooking;
use App\Models\User;
use Illuminate\Database\Seeder;

class BookingFinancialDocumentSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::query()->first();

        $bookings = TourBooking::query()
            ->orderBy('id')
            ->take(2)
            ->get();

        if ($bookings->isEmpty()) {
            return;
        }

        $samples = [
            [
                'document_type' => 'invoice',
                'document_number' => 'CEY-INV-2026-000001',
                'status' => 'draft',
                'issue_date' => now()->toDateString(),
                'due_date' => now()->addDays(7)->toDateString(),
                'customer_name' => 'Daniel Lee',
                'customer_email' => 'daniel.lee@example.com',
                'customer_phone' => '+821012345678',
                'currency' => 'USD',
                'original_amount' => 980.00,
                'discount_amount' => 0.00,
                'final_amount' => 980.00,
                'paid_amount' => 0.00,
                'balance_amount' => 980.00,
                'promo_code' => null,
                'customer_visible' => true,
                'customer_visible_note' => 'Sample invoice record.',
            ],
            [
                'document_type' => 'receipt',
                'document_number' => 'CEY-RCP-2026-000001',
                'status' => 'draft',
                'issue_date' => now()->toDateString(),
                'due_date' => null,
                'customer_name' => 'Emma Wilson',
                'customer_email' => 'emma.wilson@example.com',
                'customer_phone' => '+61412345678',
                'currency' => 'USD',
                'original_amount' => 450.00,
                'discount_amount' => 0.00,
                'final_amount' => 450.00,
                'paid_amount' => 450.00,
                'balance_amount' => 0.00,
                'promo_code' => null,
                'customer_visible' => true,
                'customer_visible_note' => 'Sample receipt record.',
            ],
        ];

        foreach ($samples as $index => $sample) {
            $booking = $bookings[$index] ?? $bookings->first();

            BookingFinancialDocument::updateOrCreate(
                [
                    'document_number' => $sample['document_number'],
                ],
                [
                    'tour_booking_id' => $booking->id,
                    'document_type' => $sample['document_type'],
                    'status' => $sample['status'],

                    'issue_date' => $sample['issue_date'],
                    'due_date' => $sample['due_date'],

                    'customer_name' => $sample['customer_name'],
                    'customer_email' => $sample['customer_email'],
                    'customer_phone' => $sample['customer_phone'],

                    'currency' => $sample['currency'],
                    'original_amount' => $sample['original_amount'],
                    'discount_amount' => $sample['discount_amount'],
                    'final_amount' => $sample['final_amount'],
                    'paid_amount' => $sample['paid_amount'],
                    'balance_amount' => $sample['balance_amount'],
                    'promo_code' => $sample['promo_code'],

                    'customer_visible' => $sample['customer_visible'],
                    'customer_visible_note' => $sample['customer_visible_note'],

                    'created_by' => $admin?->id,
                    'updated_by' => $admin?->id,
                ]
            );
        }
    }
}
