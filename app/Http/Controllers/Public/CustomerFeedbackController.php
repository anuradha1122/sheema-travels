<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Http\Requests\Public\StoreCustomerFeedbackRequest;
use App\Models\CustomerFeedback;
use App\Models\TourBooking;
use App\Services\Notifications\AdminNotificationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Schema;
use Inertia\Inertia;
use Inertia\Response;

class CustomerFeedbackController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('Public/CustomerFeedback/Create', [
            'ratingLabels' => CustomerFeedback::ratingLabels(),
        ]);
    }

    public function store(StoreCustomerFeedbackRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        $booking = TourBooking::query()
            ->with('tourPackage:id,uuid,title,slug')
            ->where('uuid', $validated['booking_uuid'])
            ->first();

        if (! $booking || ! $this->contactMatchesBooking($booking, $validated['contact'])) {
            return back()
                ->withErrors([
                    'booking_uuid' => 'We could not verify your booking. Please check your booking reference and contact details.',
                ])
                ->withInput();
        }

        $feedback = CustomerFeedback::query()->create([
            'tour_booking_id' => $booking->id,
            'tour_package_id' => $booking->tour_package_id,

            'customer_name' => $validated['customer_name'],
            'customer_email' => $validated['customer_email'] ?? $this->bookingValue($booking, [
                'customer_email',
                'email',
                'guest_email',
                'contact_email',
            ]),
            'customer_phone' => $validated['customer_phone'] ?? $this->bookingValue($booking, [
                'customer_phone',
                'phone',
                'mobile',
                'phone_number',
                'contact_number',
                'contact_phone',
            ]),
            'customer_country' => $validated['customer_country'] ?? $this->bookingValue($booking, [
                'customer_country',
                'country',
                'guest_country',
                'nationality',
            ]),

            'overall_rating' => $validated['overall_rating'],
            'booking_process_rating' => $validated['booking_process_rating'] ?? null,
            'transport_rating' => $validated['transport_rating'] ?? null,
            'hotel_rating' => $validated['hotel_rating'] ?? null,
            'itinerary_rating' => $validated['itinerary_rating'] ?? null,
            'communication_rating' => $validated['communication_rating'] ?? null,
            'value_for_money_rating' => $validated['value_for_money_rating'] ?? null,

            'what_went_well' => $validated['what_went_well'] ?? null,
            'what_can_improve' => $validated['what_can_improve'] ?? null,
            'public_review_text' => $validated['public_review_text'] ?? null,
            'private_feedback' => $validated['private_feedback'] ?? null,

            'status' => CustomerFeedback::STATUS_NEW,
            'is_public' => false,
        ]);

        app(AdminNotificationService::class)->notifyPermission(
            permission: 'view customer feedback',
            category: AdminNotificationService::CATEGORY_SYSTEM,
            priority: AdminNotificationService::PRIORITY_NORMAL,
            title: 'New customer feedback received',
            message: $this->feedbackNotificationMessage($feedback),
            actionUrl: route('admin.customer-feedback.edit', $feedback->uuid),
            actionLabel: 'View Feedback',
            relatedType: CustomerFeedback::class,
            relatedId: $feedback->id,
            relatedUuid: $feedback->uuid,
        );

        return redirect()
            ->route('public.customer-feedback.create')
            ->with('success', 'Thank you. Your feedback has been submitted successfully.');
    }

    private function feedbackNotificationMessage(CustomerFeedback $feedback): string
    {
        $packageTitle = $feedback->tourPackage?->title;

        return "Feedback received from {$feedback->customer_name}"
            . ($packageTitle ? " for {$packageTitle}" : '')
            . " with {$feedback->overall_rating}/5 overall rating.";
    }

    private function contactMatchesBooking(TourBooking $booking, string $contact): bool
    {
        $contact = trim($contact);
        $normalizedContact = $this->normalizeContact($contact);

        $possibleValues = [
            $this->bookingValue($booking, [
                'customer_email',
                'email',
                'guest_email',
                'contact_email',
            ]),

            $this->bookingValue($booking, [
                'customer_phone',
                'phone',
                'mobile',
                'phone_number',
                'contact_number',
                'contact_phone',
            ]),
        ];

        foreach ($possibleValues as $value) {
            if (empty($value)) {
                continue;
            }

            if (strtolower(trim((string) $value)) === strtolower($contact)) {
                return true;
            }

            if ($this->normalizeContact((string) $value) === $normalizedContact) {
                return true;
            }
        }

        return false;
    }

    private function bookingValue(TourBooking $booking, array $columns, mixed $default = null): mixed
    {
        foreach ($columns as $column) {
            if (
                Schema::hasColumn('tour_bookings', $column)
                && array_key_exists($column, $booking->getAttributes())
            ) {
                return $booking->{$column};
            }
        }

        return $default;
    }

    private function normalizeContact(string $value): string
    {
        return preg_replace('/[^0-9a-zA-Z@.]/', '', strtolower($value));
    }
}
