<?php

namespace Database\Seeders;

use App\Models\BookingPayment;
use App\Models\BookingPlan;
use App\Models\TourBooking;
use App\Models\User;
use Illuminate\Database\Seeder;

class BookingPaymentSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::query()->first();

        $bookings = TourBooking::query()
            ->with('bookingPlan')
            ->latest()
            ->take(5)
            ->get();

        foreach ($bookings as $index => $booking) {
            $plan = $booking->bookingPlan;

            $amount = $plan?->deposit_amount ?: 250 + ($index * 100);

            BookingPayment::query()->create([
                'tour_booking_id' => $booking->id,
                'booking_plan_id' => $plan?->id,

                'payment_type' => BookingPayment::TYPE_DEPOSIT,
                'status' => $index === 0
                    ? BookingPayment::STATUS_VERIFIED
                    : BookingPayment::STATUS_RECEIVED,

                'amount' => $amount,
                'currency' => $plan?->currency ?: 'USD',

                'payment_date' => now()->subDays($index)->toDateString(),
                'payment_method' => BookingPayment::METHOD_BANK_TRANSFER,
                'transaction_reference' => 'CEY-PAY-' . str_pad((string) ($index + 1), 5, '0', STR_PAD_LEFT),

                'payment_proof_path' => null,

                'admin_verification_note' => $index === 0
                    ? 'Sample payment verified by admin.'
                    : 'Sample payment received and awaiting final verification.',

                'internal_note' => 'Seeder generated payment record.',

                'verified_by' => $index === 0 ? $admin?->id : null,
                'verified_at' => $index === 0 ? now() : null,

                'created_by' => $admin?->id,
                'updated_by' => $admin?->id,
            ]);
        }
    }
}
