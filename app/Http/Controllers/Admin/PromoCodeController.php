<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StorePromoCodeRequest;
use App\Http\Requests\Admin\UpdatePromoCodeRequest;
use App\Models\PromoCode;
use App\Models\TourPackage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PromoCodeController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view promo codes'), 403);

        $filters = [
            'search' => $request->input('search'),
            'discount_type' => $request->input('discount_type'),
            'status' => $request->input('status'),
            'tour_package_id' => $request->input('tour_package_id'),
        ];

        $query = PromoCode::query()
            ->with([
                'tourPackage:id,title,slug',
                'creator:id,name',
            ])
            ->latest();

        $this->applyFilters($query, $filters);

        $summaryQuery = PromoCode::query();
        $this->applyFilters($summaryQuery, $filters);

        $summary = [
            'total' => (clone $summaryQuery)->count(),
            'active' => (clone $summaryQuery)->where('status', 'active')->count(),
            'inactive' => (clone $summaryQuery)->where('status', 'inactive')->count(),
            'expired' => (clone $summaryQuery)->where('status', 'expired')->count(),
            'total_used' => (clone $summaryQuery)->sum('used_count'),
        ];

        $promoCodes = $query
            ->paginate(15)
            ->withQueryString()
            ->through(fn (PromoCode $promoCode) => [
                'id' => $promoCode->id,
                'uuid' => $promoCode->uuid,
                'code' => $promoCode->code,
                'title' => $promoCode->title,
                'discount_type' => $promoCode->discount_type,
                'discount_value' => (float) $promoCode->discount_value,
                'minimum_booking_amount' => $promoCode->minimum_booking_amount !== null
                    ? (float) $promoCode->minimum_booking_amount
                    : null,
                'maximum_discount_amount' => $promoCode->maximum_discount_amount !== null
                    ? (float) $promoCode->maximum_discount_amount
                    : null,
                'usage_limit' => $promoCode->usage_limit,
                'used_count' => $promoCode->used_count,
                'valid_from' => optional($promoCode->valid_from)->format('Y-m-d'),
                'valid_until' => optional($promoCode->valid_until)->format('Y-m-d'),
                'status' => $promoCode->status,
                'restricted_customer_email' => $promoCode->restricted_customer_email,
                'package_title' => $promoCode->tourPackage?->title,
                'created_by' => $promoCode->creator?->name,
                'edit_url' => route('admin.promo-codes.edit', $promoCode),
            ]);

        return Inertia::render('Admin/PromoCodes/Index', [
            'promoCodes' => $promoCodes,
            'filters' => $filters,
            'summary' => $summary,
            'discountTypes' => $this->discountTypes(),
            'statuses' => $this->statuses(),
            'packages' => $this->packageOptions(),
            'can' => [
                'create' => $request->user()->can('create promo codes'),
                'edit' => $request->user()->can('edit promo codes'),
                'delete' => $request->user()->can('delete promo codes'),
            ],
        ]);
    }

    public function create(Request $request): Response
    {
        abort_unless($request->user()->can('create promo codes'), 403);

        return Inertia::render('Admin/PromoCodes/Create', [
            'discountTypes' => $this->discountTypes(),
            'statuses' => $this->statuses(),
            'packages' => $this->packageOptions(),
            'defaults' => [
                'discount_type' => 'percentage',
                'status' => 'active',
            ],
        ]);
    }

    public function store(StorePromoCodeRequest $request): RedirectResponse
    {
        abort_unless($request->user()->can('create promo codes'), 403);

        $validated = $request->validated();

        $validated['created_by'] = $request->user()->id;
        $validated['updated_by'] = $request->user()->id;

        PromoCode::create($validated);

        return redirect()
            ->route('admin.promo-codes.index')
            ->with('success', 'Promo code created successfully.');
    }

    public function edit(Request $request, PromoCode $promoCode): Response
    {
        abort_unless($request->user()->can('edit promo codes'), 403);

        $promoCode->load('tourPackage:id,title,slug');

        return Inertia::render('Admin/PromoCodes/Edit', [
            'promoCode' => [
                'id' => $promoCode->id,
                'uuid' => $promoCode->uuid,
                'tour_package_id' => $promoCode->tour_package_id,
                'code' => $promoCode->code,
                'title' => $promoCode->title,
                'description' => $promoCode->description,
                'discount_type' => $promoCode->discount_type,
                'discount_value' => $promoCode->discount_value,
                'minimum_booking_amount' => $promoCode->minimum_booking_amount,
                'maximum_discount_amount' => $promoCode->maximum_discount_amount,
                'usage_limit' => $promoCode->usage_limit,
                'used_count' => $promoCode->used_count,
                'valid_from' => optional($promoCode->valid_from)->format('Y-m-d'),
                'valid_until' => optional($promoCode->valid_until)->format('Y-m-d'),
                'restricted_customer_email' => $promoCode->restricted_customer_email,
                'status' => $promoCode->status,
                'admin_note' => $promoCode->admin_note,
                'update_url' => route('admin.promo-codes.update', $promoCode),
            ],
            'discountTypes' => $this->discountTypes(),
            'statuses' => $this->statuses(),
            'packages' => $this->packageOptions(),
        ]);
    }

    public function update(UpdatePromoCodeRequest $request, PromoCode $promoCode): RedirectResponse
    {
        abort_unless($request->user()->can('edit promo codes'), 403);

        $validated = $request->validated();

        $validated['updated_by'] = $request->user()->id;

        $promoCode->update($validated);

        return redirect()
            ->route('admin.promo-codes.index')
            ->with('success', 'Promo code updated successfully.');
    }

    public function destroy(Request $request, PromoCode $promoCode): RedirectResponse
    {
        abort_unless($request->user()->can('delete promo codes'), 403);

        $promoCode->delete();

        return back()->with('success', 'Promo code deleted successfully.');
    }

    private function applyFilters($query, array $filters): void
    {
        $query
            ->when($filters['search'] ?? null, function ($query, string $search) {
                $query->where(function ($query) use ($search) {
                    $query
                        ->where('code', 'like', "%{$search}%")
                        ->orWhere('title', 'like', "%{$search}%")
                        ->orWhere('description', 'like', "%{$search}%")
                        ->orWhere('restricted_customer_email', 'like', "%{$search}%");
                });
            })
            ->when($filters['discount_type'] ?? null, fn ($query, string $type) => $query->where('discount_type', $type))
            ->when($filters['status'] ?? null, fn ($query, string $status) => $query->where('status', $status))
            ->when($filters['tour_package_id'] ?? null, fn ($query, string $packageId) => $query->where('tour_package_id', $packageId));
    }

    private function packageOptions(): array
    {
        return TourPackage::query()
            ->select('id', 'title')
            ->orderBy('title')
            ->get()
            ->map(fn (TourPackage $package) => [
                'id' => $package->id,
                'title' => $package->title,
            ])
            ->all();
    }

    private function discountTypes(): array
    {
        return [
            'percentage' => 'Percentage',
            'fixed' => 'Fixed Amount',
        ];
    }

    private function statuses(): array
    {
        return [
            'active' => 'Active',
            'inactive' => 'Inactive',
            'expired' => 'Expired',
        ];
    }
}
