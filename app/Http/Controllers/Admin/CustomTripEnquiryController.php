<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateCustomTripEnquiryRequest;
use App\Models\CustomTripEnquiry;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CustomTripEnquiryController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view custom trip enquiries'), 403);

        $filters = [
            'search' => $request->input('search'),
            'status' => $request->input('status'),
            'travel_style' => $request->input('travel_style'),
            'budget_range' => $request->input('budget_range'),
        ];

        $enquiries = CustomTripEnquiry::query()
            ->when($filters['search'], function ($query, string $search) {
                $query->where(function ($searchQuery) use ($search) {
                    $searchQuery
                        ->where('customer_name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%")
                        ->orWhere('phone', 'like', "%{$search}%")
                        ->orWhere('country', 'like', "%{$search}%");
                });
            })
            ->when($filters['status'], fn ($query, string $status) => $query->where('status', $status))
            ->when($filters['travel_style'], fn ($query, string $travelStyle) => $query->where('travel_style', $travelStyle))
            ->when($filters['budget_range'], fn ($query, string $budgetRange) => $query->where('budget_range', $budgetRange))
            ->latestFirst()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Admin/CustomTripEnquiries/Index', [
            'enquiries' => $enquiries,
            'filters' => $filters,
            'statusOptions' => CustomTripEnquiry::statuses(),
            'travelStyleOptions' => CustomTripEnquiry::travelStyles(),
            'budgetRangeOptions' => CustomTripEnquiry::budgetRanges(),
        ]);
    }

    public function edit(Request $request, CustomTripEnquiry $customTripEnquiry): Response
    {
        abort_unless($request->user()->can('edit custom trip enquiries'), 403);

        return Inertia::render('Admin/CustomTripEnquiries/Edit', [
            'enquiry' => $customTripEnquiry,
            'statusOptions' => CustomTripEnquiry::statuses(),
            'travelStyleOptions' => CustomTripEnquiry::travelStyles(),
            'accommodationTypeOptions' => CustomTripEnquiry::accommodationTypes(),
            'budgetRangeOptions' => CustomTripEnquiry::budgetRanges(),
        ]);
    }

    public function update(
        UpdateCustomTripEnquiryRequest $request,
        CustomTripEnquiry $customTripEnquiry
    ): RedirectResponse {
        abort_unless($request->user()->can('edit custom trip enquiries'), 403);

        $validated = $request->validated();

        $validated['children'] = $validated['children'] ?? 0;
        $validated['updated_by'] = $request->user()->id;

        $this->setStatusTimestamps($customTripEnquiry, $validated);

        $customTripEnquiry->update($validated);

        return redirect()
            ->route('admin.custom-trip-enquiries.index')
            ->with('success', 'Custom trip enquiry updated successfully.');
    }

    public function destroy(Request $request, CustomTripEnquiry $customTripEnquiry): RedirectResponse
    {
        abort_unless($request->user()->can('delete custom trip enquiries'), 403);

        $customTripEnquiry->delete();

        return redirect()
            ->route('admin.custom-trip-enquiries.index')
            ->with('success', 'Custom trip enquiry deleted successfully.');
    }

    private function setStatusTimestamps(CustomTripEnquiry $enquiry, array &$validated): void
    {
        $newStatus = $validated['status'] ?? $enquiry->status;

        if ($newStatus === CustomTripEnquiry::STATUS_CONTACTED && ! $enquiry->contacted_at) {
            $validated['contacted_at'] = now();
        }

        if ($newStatus === CustomTripEnquiry::STATUS_QUOTED && ! $enquiry->quoted_at) {
            $validated['quoted_at'] = now();
        }

        if ($newStatus === CustomTripEnquiry::STATUS_CONFIRMED && ! $enquiry->confirmed_at) {
            $validated['confirmed_at'] = now();
        }

        if ($newStatus === CustomTripEnquiry::STATUS_CANCELLED && ! $enquiry->cancelled_at) {
            $validated['cancelled_at'] = now();
        }
    }
}
