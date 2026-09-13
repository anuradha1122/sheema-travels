<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateRentalQuoteRequest;
use App\Models\RentalQuoteRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class RentalQuoteRequestController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view rental quote requests'), 403);

        $filters = [
            'search' => $request->string('search')->toString(),
            'status' => $request->string('status')->toString(),
            'pickup_date_from' => $request->string('pickup_date_from')->toString(),
            'pickup_date_to' => $request->string('pickup_date_to')->toString(),
        ];

        $rentalQuoteRequests = RentalQuoteRequest::query()
            ->with('rentalVehicle:id,uuid,name,vehicle_type,image')
            ->when($filters['search'], function ($query, string $search) {
                $query->where(function ($subQuery) use ($search) {
                    $subQuery
                        ->where('quote_reference', 'like', "%{$search}%")
                        ->orWhere('customer_name', 'like', "%{$search}%")
                        ->orWhere('customer_email', 'like', "%{$search}%")
                        ->orWhere('customer_phone', 'like', "%{$search}%")
                        ->orWhere('pickup_location', 'like', "%{$search}%")
                        ->orWhere('dropoff_location', 'like', "%{$search}%");
                });
            })
            ->when($filters['status'], fn ($query, string $status) => $query->where('status', $status))
            ->when($filters['pickup_date_from'], fn ($query, string $date) => $query->whereDate('pickup_date', '>=', $date))
            ->when($filters['pickup_date_to'], fn ($query, string $date) => $query->whereDate('pickup_date', '<=', $date))
            ->latest()
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('Admin/RentalQuoteRequests/Index', [
            'rentalQuoteRequests' => $rentalQuoteRequests,
            'filters' => $filters,
            'statusOptions' => RentalQuoteRequest::statusOptions(),
        ]);
    }

    public function edit(Request $request, RentalQuoteRequest $rentalQuoteRequest): Response
    {
        abort_unless($request->user()->can('edit rental quote requests'), 403);

        $rentalQuoteRequest->load('rentalVehicle:id,uuid,name,vehicle_type,image,passenger_capacity,luggage_capacity');

        return Inertia::render('Admin/RentalQuoteRequests/Edit', [
            'rentalQuoteRequest' => $rentalQuoteRequest,
            'statusOptions' => RentalQuoteRequest::statusOptions(),
        ]);
    }

    public function update(UpdateRentalQuoteRequest $request, RentalQuoteRequest $rentalQuoteRequest): RedirectResponse
    {
        abort_unless($request->user()->can('edit rental quote requests'), 403);

        $validated = $request->validated();

        $oldStatus = $rentalQuoteRequest->status;
        $newStatus = $validated['status'];

        $validated['updated_by'] = $request->user()->id;

        if ($oldStatus !== $newStatus) {
            match ($newStatus) {
                RentalQuoteRequest::STATUS_CONTACTED => $validated['contacted_at'] = now(),
                RentalQuoteRequest::STATUS_QUOTED => $validated['quoted_at'] = now(),
                RentalQuoteRequest::STATUS_CONFIRMED => $validated['confirmed_at'] = now(),
                RentalQuoteRequest::STATUS_CANCELLED => $validated['cancelled_at'] = now(),
                default => null,
            };
        }

        $rentalQuoteRequest->update($validated);

        return redirect()
            ->route('admin.rental-quote-requests.index')
            ->with('success', 'Rental quote request updated successfully.');
    }

    public function destroy(Request $request, RentalQuoteRequest $rentalQuoteRequest): RedirectResponse
    {
        abort_unless($request->user()->can('delete rental quote requests'), 403);

        $rentalQuoteRequest->delete();

        return redirect()
            ->route('admin.rental-quote-requests.index')
            ->with('success', 'Rental quote request deleted successfully.');
    }
}
