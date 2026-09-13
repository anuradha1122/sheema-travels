<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateCustomerFeedbackRequest;
use App\Models\CustomerFeedback;
use App\Models\Review;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Inertia\Inertia;
use Inertia\Response;

class CustomerFeedbackController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view customer feedback'), 403);

        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:255'],
            'status' => ['nullable', 'string', 'max:50'],
            'rating' => ['nullable', 'integer', 'min:1', 'max:5'],
        ]);

        $feedback = CustomerFeedback::query()
            ->with([
                'tourPackage:id,uuid,title,slug',
                'tourBooking:id,uuid,tour_package_id',
                'convertedReview:id,uuid,customer_name,rating,status',
                'reviewedBy:id,name,email',
            ])
            ->when($filters['search'] ?? null, function ($query, string $search) {
                $query->where(function ($query) use ($search) {
                    $query
                        ->where('customer_name', 'like', "%{$search}%")
                        ->orWhere('customer_email', 'like', "%{$search}%")
                        ->orWhere('customer_phone', 'like', "%{$search}%")
                        ->orWhereHas('tourPackage', function ($packageQuery) use ($search) {
                            $packageQuery->where('title', 'like', "%{$search}%");
                        })
                        ->orWhereHas('tourBooking', function ($bookingQuery) use ($search) {
                            $bookingQuery->where('uuid', $search);
                        });
                });
            })
            ->when($filters['status'] ?? null, fn ($query, string $status) => $query->where('status', $status))
            ->when($filters['rating'] ?? null, fn ($query, int $rating) => $query->where('overall_rating', $rating))
            ->latest()
            ->paginate(15)
            ->withQueryString()
            ->through(fn (CustomerFeedback $feedback) => $this->formatFeedback($feedback));

        return Inertia::render('Admin/CustomerFeedback/Index', [
            'feedback' => $feedback,
            'filters' => $filters,
            'statuses' => CustomerFeedback::statuses(),
            'ratingLabels' => CustomerFeedback::ratingLabels(),
            'can' => [
                'view' => $request->user()->can('view customer feedback'),
                'edit' => $request->user()->can('edit customer feedback'),
                'delete' => $request->user()->can('delete customer feedback'),
                'convert' => $request->user()->can('convert customer feedback'),
            ],
        ]);
    }

    public function edit(Request $request, CustomerFeedback $customerFeedback): Response
    {
        abort_unless($request->user()->can('edit customer feedback'), 403);

        $customerFeedback->load([
            'tourPackage:id,uuid,title,slug',
            'tourBooking:id,uuid,tour_package_id',
            'convertedReview:id,uuid,customer_name,rating,status',
            'reviewedBy:id,name,email',
        ]);

        return Inertia::render('Admin/CustomerFeedback/Edit', [
            'feedback' => $this->formatFeedback($customerFeedback),
            'statuses' => CustomerFeedback::statuses(),
            'ratingLabels' => CustomerFeedback::ratingLabels(),
            'can' => [
                'convert' => $request->user()->can('convert customer feedback'),
                'delete' => $request->user()->can('delete customer feedback'),
            ],
        ]);
    }

    public function update(
        UpdateCustomerFeedbackRequest $request,
        CustomerFeedback $customerFeedback
    ): RedirectResponse {
        $validated = $request->validated();

        $validated['is_public'] = $request->boolean('is_public');

        if (
            $customerFeedback->status !== $validated['status']
            && in_array($validated['status'], [
                CustomerFeedback::STATUS_REVIEWED,
                CustomerFeedback::STATUS_APPROVED,
                CustomerFeedback::STATUS_REJECTED,
            ], true)
        ) {
            $validated['reviewed_by'] = $request->user()->id;
            $validated['reviewed_at'] = now();
        }

        $customerFeedback->update($validated);

        return redirect()
            ->route('admin.customer-feedback.edit', $customerFeedback->uuid)
            ->with('success', 'Customer feedback updated successfully.');
    }

    public function convertToReview(Request $request, CustomerFeedback $customerFeedback): RedirectResponse
    {
        abort_unless($request->user()->can('convert customer feedback'), 403);

        abort_if(
            $customerFeedback->converted_review_id,
            422,
            'This feedback has already been converted.'
        );

        abort_if(
            ! in_array($customerFeedback->status, [
                CustomerFeedback::STATUS_APPROVED,
                CustomerFeedback::STATUS_REVIEWED,
            ], true),
            422,
            'Only reviewed or approved feedback can be converted.'
        );

        abort_if(
            empty($customerFeedback->public_review_text),
            422,
            'Public review text is required before converting.'
        );

        $review = Review::query()->create($this->reviewPayload($customerFeedback));

        $customerFeedback->update([
            'status' => CustomerFeedback::STATUS_CONVERTED,
            'is_public' => true,
            'converted_review_id' => $review->id,
            'converted_at' => now(),
            'reviewed_by' => $request->user()->id,
            'reviewed_at' => now(),
        ]);

        return redirect()
            ->route('admin.customer-feedback.edit', $customerFeedback->uuid)
            ->with('success', 'Feedback converted to public review successfully.');
    }

    public function destroy(Request $request, CustomerFeedback $customerFeedback): RedirectResponse
    {
        abort_unless($request->user()->can('delete customer feedback'), 403);

        $customerFeedback->delete();

        return redirect()
            ->route('admin.customer-feedback.index')
            ->with('success', 'Customer feedback deleted successfully.');
    }

    private function reviewPayload(CustomerFeedback $feedback): array
    {
        $data = [
            'tour_package_id' => $feedback->tour_package_id,
            'customer_name' => $feedback->customer_name,
            'country' => $feedback->customer_country,
            'rating' => $feedback->overall_rating,
            'review_text' => $feedback->public_review_text,
            'status' => 'active',
            'featured' => false,
            'sort_order' => 0,
        ];

        return collect($data)
        ->filter(fn ($value, string $column) => Schema::hasColumn('reviews', $column))
        ->all();
    }

    private function formatFeedback(CustomerFeedback $feedback): array
    {
        return [
            'id' => $feedback->id,
            'uuid' => $feedback->uuid,

            'tour_booking_id' => $feedback->tour_booking_id,
            'tour_package_id' => $feedback->tour_package_id,

            'booking_uuid' => $feedback->tourBooking?->uuid,
            'tour_package_title' => $feedback->tourPackage?->title,

            'customer_name' => $feedback->customer_name,
            'customer_email' => $feedback->customer_email,
            'customer_phone' => $feedback->customer_phone,
            'customer_country' => $feedback->customer_country,

            'overall_rating' => $feedback->overall_rating,
            'booking_process_rating' => $feedback->booking_process_rating,
            'transport_rating' => $feedback->transport_rating,
            'hotel_rating' => $feedback->hotel_rating,
            'itinerary_rating' => $feedback->itinerary_rating,
            'communication_rating' => $feedback->communication_rating,
            'value_for_money_rating' => $feedback->value_for_money_rating,

            'what_went_well' => $feedback->what_went_well,
            'what_can_improve' => $feedback->what_can_improve,
            'public_review_text' => $feedback->public_review_text,
            'private_feedback' => $feedback->private_feedback,

            'status' => $feedback->status,
            'status_label' => CustomerFeedback::statuses()[$feedback->status] ?? $feedback->status,
            'is_public' => $feedback->is_public,

            'converted_review_id' => $feedback->converted_review_id,
            'converted_review' => $feedback->convertedReview,
            'converted_at' => $this->formatDateTime($feedback->converted_at),

            'reviewed_by' => $feedback->reviewed_by,
            'reviewed_by_name' => $feedback->reviewedBy?->name,
            'reviewed_at' => $this->formatDateTime($feedback->reviewed_at),

            'admin_note' => $feedback->admin_note,

            'created_at' => $this->formatDateTime($feedback->created_at),
            'updated_at' => $this->formatDateTime($feedback->updated_at),

            'edit_url' => route('admin.customer-feedback.edit', $feedback->uuid),
        ];
    }

    private function formatDateTime(mixed $value): ?string
    {
        if (empty($value)) {
            return null;
        }

        try {
            return \Carbon\Carbon::parse($value)->format('Y-m-d H:i');
        } catch (\Throwable) {
            return null;
        }
    }
}
