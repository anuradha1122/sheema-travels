<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StorePackageBookingOptionRequest;
use App\Http\Requests\Admin\UpdatePackageBookingOptionRequest;
use App\Models\PackageBookingOption;
use App\Models\TourPackage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PackageBookingOptionController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view package booking options'), 403);

        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:255'],
            'tour_package_id' => ['nullable', 'integer', 'exists:tour_packages,id'],
            'type' => ['nullable', 'string', 'max:100'],
            'status' => ['nullable', 'string', 'max:100'],
        ]);

        $options = PackageBookingOption::query()
            ->with('tourPackage:id,uuid,title,slug')
            ->when($filters['search'] ?? null, function ($query, string $search) {
                $query->where(function ($searchQuery) use ($search) {
                    $searchQuery
                        ->where('title', 'like', "%{$search}%")
                        ->orWhere('subtitle', 'like', "%{$search}%")
                        ->orWhere('description', 'like', "%{$search}%");
                });
            })
            ->when($filters['tour_package_id'] ?? null, fn ($query, int $packageId) => $query->where('tour_package_id', $packageId))
            ->when($filters['type'] ?? null, fn ($query, string $type) => $query->where('type', $type))
            ->when($filters['status'] ?? null, fn ($query, string $status) => $query->where('status', $status))
            ->orderBy('tour_package_id')
            ->orderBy('type')
            ->orderByDesc('is_default')
            ->orderBy('sort_order')
            ->orderBy('title')
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Admin/PackageBookingOptions/Index', [
            'options' => $options,
            'filters' => $filters,
            'tourPackages' => $this->tourPackageOptions(),
            'types' => PackageBookingOption::types(),
            'priceTypes' => PackageBookingOption::priceTypes(),
            'statuses' => PackageBookingOption::statuses(),
        ]);
    }

    public function create(Request $request): Response
    {
        abort_unless($request->user()->can('create package booking options'), 403);

        return Inertia::render('Admin/PackageBookingOptions/Create', [
            'tourPackages' => $this->tourPackageOptions(),
            'types' => PackageBookingOption::types(),
            'priceTypes' => PackageBookingOption::priceTypes(),
            'statuses' => PackageBookingOption::statuses(),
            'defaults' => [
                'type' => PackageBookingOption::TYPE_HOTEL_LEVEL,
                'price_type' => PackageBookingOption::PRICE_INCLUDED,
                'currency' => 'USD',
                'status' => PackageBookingOption::STATUS_ACTIVE,
                'is_default' => false,
                'sort_order' => 0,
            ],
        ]);
    }

    public function store(StorePackageBookingOptionRequest $request): RedirectResponse
    {
        abort_unless($request->user()->can('create package booking options'), 403);

        $validated = $request->validated();

        $validated['extra_price'] = $validated['extra_price'] ?? 0;
        $validated['is_default'] = $request->boolean('is_default');
        $validated['sort_order'] = $validated['sort_order'] ?? 0;
        $validated['created_by'] = $request->user()->id;
        $validated['updated_by'] = $request->user()->id;

        if ($validated['is_default']) {
            $this->clearDefaultOptions(
                (int) $validated['tour_package_id'],
                $validated['type']
            );
        }

        PackageBookingOption::create($validated);

        return redirect()
            ->route('admin.package-booking-options.index')
            ->with('success', 'Package booking option created successfully.');
    }

    public function edit(Request $request, PackageBookingOption $packageBookingOption): Response
    {
        abort_unless($request->user()->can('edit package booking options'), 403);

        $packageBookingOption->load('tourPackage:id,uuid,title,slug');

        return Inertia::render('Admin/PackageBookingOptions/Edit', [
            'option' => $packageBookingOption,
            'tourPackages' => $this->tourPackageOptions(),
            'types' => PackageBookingOption::types(),
            'priceTypes' => PackageBookingOption::priceTypes(),
            'statuses' => PackageBookingOption::statuses(),
        ]);
    }

    public function update(
        UpdatePackageBookingOptionRequest $request,
        PackageBookingOption $packageBookingOption
    ): RedirectResponse {
        abort_unless($request->user()->can('edit package booking options'), 403);

        $validated = $request->validated();

        $validated['extra_price'] = $validated['extra_price'] ?? 0;
        $validated['is_default'] = $request->boolean('is_default');
        $validated['sort_order'] = $validated['sort_order'] ?? 0;
        $validated['updated_by'] = $request->user()->id;

        if ($validated['is_default']) {
            $this->clearDefaultOptions(
                (int) $validated['tour_package_id'],
                $validated['type'],
                $packageBookingOption->id
            );
        }

        $packageBookingOption->update($validated);

        return redirect()
            ->route('admin.package-booking-options.index')
            ->with('success', 'Package booking option updated successfully.');
    }

    public function destroy(Request $request, PackageBookingOption $packageBookingOption): RedirectResponse
    {
        abort_unless($request->user()->can('delete package booking options'), 403);

        $packageBookingOption->delete();

        return redirect()
            ->route('admin.package-booking-options.index')
            ->with('success', 'Package booking option deleted successfully.');
    }

    private function tourPackageOptions()
    {
        return TourPackage::query()
            ->where('status', TourPackage::STATUS_ACTIVE)
            ->orderBy('sort_order')
            ->orderBy('title')
            ->get(['id', 'uuid', 'title', 'slug']);
    }

    private function clearDefaultOptions(int $tourPackageId, string $type, ?int $ignoreId = null): void
    {
        PackageBookingOption::query()
            ->where('tour_package_id', $tourPackageId)
            ->where('type', $type)
            ->when($ignoreId, fn ($query) => $query->where('id', '!=', $ignoreId))
            ->update(['is_default' => false]);
    }
}
