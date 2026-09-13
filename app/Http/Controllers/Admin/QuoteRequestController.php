<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateQuoteRequestRequest;
use App\Models\QuoteRequest;
use App\Models\TourPackage;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class QuoteRequestController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view quote requests'), 403);

        $filters = [
            'search' => $request->string('search')->toString(),
            'status' => $request->string('status')->toString(),
            'tour_package_id' => $request->input('tour_package_id'),
            'travel_date_from' => $request->input('travel_date_from'),
            'travel_date_to' => $request->input('travel_date_to'),
        ];

        $quoteRequests = QuoteRequest::query()
            ->with([
                'tourPackage:id,uuid,title,slug',
            ])
            ->when($filters['search'], function ($query, string $search) {
                $query->where(function ($searchQuery) use ($search) {
                    $searchQuery
                        ->where('customer_name', 'like', "%{$search}%")
                        ->orWhere('customer_email', 'like', "%{$search}%")
                        ->orWhere('customer_phone', 'like', "%{$search}%")
                        ->orWhere('customer_country', 'like', "%{$search}%")
                        ->orWhere('message', 'like', "%{$search}%");
                });
            })
            ->when($filters['status'], function ($query, string $status) {
                $query->where('status', $status);
            })
            ->when($filters['tour_package_id'], function ($query, $tourPackageId) {
                $query->where('tour_package_id', $tourPackageId);
            })
            ->when($filters['travel_date_from'], function ($query, string $date) {
                $query->whereDate('travel_date', '>=', $date);
            })
            ->when($filters['travel_date_to'], function ($query, string $date) {
                $query->whereDate('travel_date', '<=', $date);
            })
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Admin/QuoteRequests/Index', [
            'quoteRequests' => $quoteRequests,
            'filters' => $filters,
            'statusOptions' => QuoteRequest::statusOptions(),
            'packages' => $this->packageOptions(),
        ]);
    }

    public function show(Request $request, QuoteRequest $quoteRequest): RedirectResponse
    {
        abort_unless($request->user()->can('view quote requests'), 403);

        return redirect()->route('admin.quote-requests.edit', $quoteRequest);
    }

    public function edit(Request $request, QuoteRequest $quoteRequest): Response
    {
        abort_unless($request->user()->can('edit quote requests'), 403);

        $quoteRequest->load([
            'tourPackage:id,uuid,title,slug',
            'createdBy:id,name,email',
            'updatedBy:id,name,email',
        ]);

        return Inertia::render('Admin/QuoteRequests/Edit', [
            'quoteRequest' => $quoteRequest,
            'statusOptions' => QuoteRequest::statusOptions(),
            'packages' => $this->packageOptions(),
        ]);
    }

    public function update(
        UpdateQuoteRequestRequest $request,
        QuoteRequest $quoteRequest
    ): RedirectResponse {
        abort_unless($request->user()->can('edit quote requests'), 403);

        $validated = $request->validated();

        $oldStatus = $quoteRequest->status;
        $newStatus = $validated['status'];

        $timestampUpdates = $this->statusTimestampUpdates($oldStatus, $newStatus);

        $quoteRequest->update([
            'tour_package_id' => $validated['tour_package_id'] ?? null,
            'customer_name' => $validated['customer_name'],
            'customer_email' => $validated['customer_email'] ?? null,
            'customer_phone' => $validated['customer_phone'],
            'customer_country' => $validated['customer_country'] ?? null,
            'travel_date' => $validated['travel_date'] ?? null,
            'adults' => $validated['adults'],
            'children' => $validated['children'] ?? 0,
            'message' => $validated['message'] ?? null,
            'status' => $newStatus,
            'admin_note' => $validated['admin_note'] ?? null,
            'updated_by' => $request->user()->id,
            ...$timestampUpdates,
        ]);

        return redirect()
            ->route('admin.quote-requests.index')
            ->with('success', 'Quote request updated successfully.');
    }

    public function destroy(Request $request, QuoteRequest $quoteRequest): RedirectResponse
    {
        abort_unless($request->user()->can('delete quote requests'), 403);

        $quoteRequest->delete();

        return redirect()
            ->route('admin.quote-requests.index')
            ->with('success', 'Quote request deleted successfully.');
    }

    private function packageOptions(): Collection
    {
        return TourPackage::query()
            ->orderBy('title')
            ->get(['id', 'uuid', 'title', 'slug']);
    }

    private function statusTimestampUpdates(string $oldStatus, string $newStatus): array
    {
        if ($oldStatus === $newStatus) {
            return [];
        }

        return match ($newStatus) {
            QuoteRequest::STATUS_CONTACTED => ['contacted_at' => now()],
            QuoteRequest::STATUS_QUOTED => ['quoted_at' => now()],
            QuoteRequest::STATUS_CONFIRMED => ['confirmed_at' => now()],
            QuoteRequest::STATUS_CANCELLED => ['cancelled_at' => now()],
            default => [],
        };
    }
}
