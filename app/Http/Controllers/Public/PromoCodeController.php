<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\PromoCode;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PromoCodeController extends Controller
{
    public function validateCode(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'code' => ['required', 'string', 'max:50'],
            'booking_amount' => ['required', 'numeric', 'min:0'],
            'customer_email' => ['nullable', 'email', 'max:255'],
            'tour_package_id' => ['nullable', 'integer', 'exists:tour_packages,id'],
        ]);

        $code = strtoupper(trim($validated['code']));
        $bookingAmount = (float) $validated['booking_amount'];
        $customerEmail = $validated['customer_email'] ?? null;
        $tourPackageId = $validated['tour_package_id'] ?? null;

        $promoCode = PromoCode::query()
            ->where('code', $code)
            ->first();

        if (! $promoCode) {
            return response()->json([
                'valid' => false,
                'message' => 'Invalid promo code.',
            ], 422);
        }

        if (! $promoCode->isUsable($bookingAmount, $customerEmail, $tourPackageId)) {
            return response()->json([
                'valid' => false,
                'message' => 'This promo code cannot be used for this booking.',
            ], 422);
        }

        $discountAmount = $promoCode->calculateDiscount($bookingAmount);
        $finalAmount = max($bookingAmount - $discountAmount, 0);

        return response()->json([
            'valid' => true,
            'message' => 'Promo code applied successfully.',
            'promo_code' => [
                'id' => $promoCode->id,
                'code' => $promoCode->code,
                'title' => $promoCode->title,
                'discount_type' => $promoCode->discount_type,
                'discount_value' => (float) $promoCode->discount_value,
            ],
            'booking_amount' => $bookingAmount,
            'discount_amount' => $discountAmount,
            'final_amount' => $finalAmount,
        ]);
    }
}
