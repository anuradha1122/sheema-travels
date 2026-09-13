<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreRentalVehicleRequest;
use App\Http\Requests\Admin\UpdateRentalVehicleRequest;
use App\Models\RentalVehicle;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class RentalVehicleController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view rental vehicles'), 403);

        $filters = [
            'search' => $request->string('search')->toString(),
            'status' => $request->string('status')->toString(),
            'vehicle_type' => $request->string('vehicle_type')->toString(),
        ];

        $rentalVehicles = RentalVehicle::query()
            ->when($filters['search'], function ($query, string $search) {
                $query->where(function ($subQuery) use ($search) {
                    $subQuery
                        ->where('name', 'like', "%{$search}%")
                        ->orWhere('vehicle_type', 'like', "%{$search}%")
                        ->orWhere('short_description', 'like', "%{$search}%");
                });
            })
            ->when($filters['status'], fn ($query, string $status) => $query->where('status', $status))
            ->when($filters['vehicle_type'], fn ($query, string $type) => $query->where('vehicle_type', $type))
            ->withCount('quoteRequests')
            ->orderBy('sort_order')
            ->orderBy('name')
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('Admin/RentalVehicles/Index', [
            'rentalVehicles' => $rentalVehicles,
            'filters' => $filters,
            'statusOptions' => RentalVehicle::statusOptions(),
            'vehicleTypeOptions' => RentalVehicle::vehicleTypeOptions(),
        ]);
    }

    public function create(Request $request): Response
    {
        abort_unless($request->user()->can('create rental vehicles'), 403);

        return Inertia::render('Admin/RentalVehicles/Create', [
            'statusOptions' => RentalVehicle::statusOptions(),
            'vehicleTypeOptions' => RentalVehicle::vehicleTypeOptions(),
            'defaults' => [
                'status' => RentalVehicle::STATUS_ACTIVE,
                'currency' => 'USD',
                'has_ac' => true,
                'is_featured' => false,
                'sort_order' => 0,
            ],
        ]);
    }

    public function store(StoreRentalVehicleRequest $request): RedirectResponse
    {
        abort_unless($request->user()->can('create rental vehicles'), 403);

        $validated = $request->validated();

        $validated['slug'] = $validated['slug'] ?: Str::slug($validated['name']);
        $validated['currency'] = $validated['currency'] ?: 'USD';
        $validated['has_ac'] = $request->boolean('has_ac');
        $validated['is_featured'] = $request->boolean('is_featured');
        $validated['sort_order'] = $validated['sort_order'] ?? 0;
        $validated['created_by'] = $request->user()->id;
        $validated['updated_by'] = $request->user()->id;

        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('rental-vehicles', 'public');
        }

        RentalVehicle::create($validated);

        return redirect()
            ->route('admin.rental-vehicles.index')
            ->with('success', 'Rental vehicle created successfully.');
    }

    public function edit(Request $request, RentalVehicle $rentalVehicle): Response
    {
        abort_unless($request->user()->can('edit rental vehicles'), 403);

        return Inertia::render('Admin/RentalVehicles/Edit', [
            'rentalVehicle' => [
                ...$rentalVehicle->toArray(),
                'image_url' => $rentalVehicle->image ? asset('storage/' . $rentalVehicle->image) : null,
            ],
            'statusOptions' => RentalVehicle::statusOptions(),
            'vehicleTypeOptions' => RentalVehicle::vehicleTypeOptions(),
        ]);
    }

    public function update(UpdateRentalVehicleRequest $request, RentalVehicle $rentalVehicle): RedirectResponse
    {
        abort_unless($request->user()->can('edit rental vehicles'), 403);

        $validated = $request->validated();

        $validated['slug'] = $validated['slug'] ?: Str::slug($validated['name']);
        $validated['currency'] = $validated['currency'] ?: 'USD';
        $validated['has_ac'] = $request->boolean('has_ac');
        $validated['is_featured'] = $request->boolean('is_featured');
        $validated['sort_order'] = $validated['sort_order'] ?? 0;
        $validated['updated_by'] = $request->user()->id;

        unset($validated['remove_image']);

        if ($request->boolean('remove_image')) {
            $this->deleteImage($rentalVehicle);
            $validated['image'] = null;
        }

        if ($request->hasFile('image')) {
            $this->deleteImage($rentalVehicle);
            $validated['image'] = $request->file('image')->store('rental-vehicles', 'public');
        }

        $rentalVehicle->update($validated);

        return redirect()
            ->route('admin.rental-vehicles.index')
            ->with('success', 'Rental vehicle updated successfully.');
    }

    public function destroy(Request $request, RentalVehicle $rentalVehicle): RedirectResponse
    {
        abort_unless($request->user()->can('delete rental vehicles'), 403);

        $this->deleteImage($rentalVehicle);
        $rentalVehicle->delete();

        return redirect()
            ->route('admin.rental-vehicles.index')
            ->with('success', 'Rental vehicle deleted successfully.');
    }

    private function deleteImage(RentalVehicle $rentalVehicle): void
    {
        if ($rentalVehicle->image && Storage::disk('public')->exists($rentalVehicle->image)) {
            Storage::disk('public')->delete($rentalVehicle->image);
        }
    }
}
