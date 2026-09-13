<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreOfferRequest;
use App\Http\Requests\Admin\UpdateOfferRequest;
use App\Models\Offer;
use App\Models\TourPackage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class OfferController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view offers'), 403);

        $filters = [
            'search' => $request->input('search'),
            'status' => $request->input('status'),
            'discount_type' => $request->input('discount_type'),
            'tour_package_id' => $request->input('tour_package_id'),
            'featured' => $request->input('featured'),
        ];

        $offers = Offer::query()
            ->with('tourPackage:id,uuid,title,slug')
            ->when($filters['search'], function ($query, string $search) {
                $query->where(function ($searchQuery) use ($search) {
                    $searchQuery
                        ->where('title', 'like', "%{$search}%")
                        ->orWhere('slug', 'like', "%{$search}%")
                        ->orWhere('promo_code', 'like', "%{$search}%")
                        ->orWhere('short_description', 'like', "%{$search}%");
                });
            })
            ->when($filters['status'], fn ($query, string $status) => $query->where('status', $status))
            ->when($filters['discount_type'], fn ($query, string $discountType) => $query->where('discount_type', $discountType))
            ->when($filters['tour_package_id'], fn ($query, string $packageId) => $query->where('tour_package_id', $packageId))
            ->when($filters['featured'] !== null && $filters['featured'] !== '', function ($query) use ($filters) {
                $query->where('is_featured', (bool) $filters['featured']);
            })
            ->orderBy('sort_order')
            ->orderByDesc('created_at')
            ->paginate(15)
            ->withQueryString();

        $tourPackages = TourPackage::query()
            ->select('id', 'uuid', 'title', 'slug')
            ->orderBy('title')
            ->get();

        return Inertia::render('Admin/Offers/Index', [
            'offers' => $offers,
            'filters' => $filters,
            'statusOptions' => Offer::statuses(),
            'discountTypeOptions' => Offer::discountTypes(),
            'tourPackages' => $tourPackages,
        ]);
    }

    public function create(Request $request): Response
    {
        abort_unless($request->user()->can('create offers'), 403);

        $tourPackages = TourPackage::query()
            ->select('id', 'uuid', 'title', 'slug')
            ->orderBy('title')
            ->get();

        return Inertia::render('Admin/Offers/Create', [
            'tourPackages' => $tourPackages,
            'statusOptions' => Offer::statuses(),
            'discountTypeOptions' => Offer::discountTypes(),
            'defaults' => [
                'status' => Offer::STATUS_DRAFT,
                'discount_type' => Offer::DISCOUNT_TYPE_NONE,
                'is_featured' => false,
                'sort_order' => 0,
            ],
        ]);
    }

    public function store(StoreOfferRequest $request): RedirectResponse
    {
        abort_unless($request->user()->can('create offers'), 403);

        $validated = $request->validated();

        $validated['slug'] = $this->uniqueSlug(
            $validated['slug'] ?: $validated['title']
        );

        $validated['is_featured'] = $request->boolean('is_featured');
        $validated['sort_order'] = $validated['sort_order'] ?? 0;
        $validated['created_by'] = $request->user()->id;
        $validated['updated_by'] = $request->user()->id;

        if (($validated['discount_type'] ?? Offer::DISCOUNT_TYPE_NONE) === Offer::DISCOUNT_TYPE_NONE) {
            $validated['discount_value'] = null;
        }

        if ($request->hasFile('featured_image')) {
            $validated['featured_image'] = $request
                ->file('featured_image')
                ->store('offers/featured', 'public');
        }

        if ($request->hasFile('banner_image')) {
            $validated['banner_image'] = $request
                ->file('banner_image')
                ->store('offers/banners', 'public');
        }

        Offer::create($validated);

        return redirect()
            ->route('admin.offers.index')
            ->with('success', 'Offer created successfully.');
    }

    public function edit(Request $request, Offer $offer): Response
    {
        abort_unless($request->user()->can('edit offers'), 403);

        $offer->load('tourPackage:id,uuid,title,slug');

        $tourPackages = TourPackage::query()
            ->select('id', 'uuid', 'title', 'slug')
            ->orderBy('title')
            ->get();

        return Inertia::render('Admin/Offers/Edit', [
            'offer' => $offer,
            'tourPackages' => $tourPackages,
            'statusOptions' => Offer::statuses(),
            'discountTypeOptions' => Offer::discountTypes(),
        ]);
    }

    public function update(UpdateOfferRequest $request, Offer $offer): RedirectResponse
    {
        abort_unless($request->user()->can('edit offers'), 403);

        $validated = $request->validated();

        $validated['slug'] = $this->uniqueSlug(
            $validated['slug'] ?: $validated['title'],
            $offer->id
        );

        $validated['is_featured'] = $request->boolean('is_featured');
        $validated['sort_order'] = $validated['sort_order'] ?? 0;
        $validated['updated_by'] = $request->user()->id;

        if (($validated['discount_type'] ?? Offer::DISCOUNT_TYPE_NONE) === Offer::DISCOUNT_TYPE_NONE) {
            $validated['discount_value'] = null;
        }

        if ($request->boolean('remove_featured_image') && $offer->featured_image) {
            Storage::disk('public')->delete($offer->featured_image);
            $validated['featured_image'] = null;
        }

        if ($request->boolean('remove_banner_image') && $offer->banner_image) {
            Storage::disk('public')->delete($offer->banner_image);
            $validated['banner_image'] = null;
        }

        if ($request->hasFile('featured_image')) {
            if ($offer->featured_image) {
                Storage::disk('public')->delete($offer->featured_image);
            }

            $validated['featured_image'] = $request
                ->file('featured_image')
                ->store('offers/featured', 'public');
        }

        if ($request->hasFile('banner_image')) {
            if ($offer->banner_image) {
                Storage::disk('public')->delete($offer->banner_image);
            }

            $validated['banner_image'] = $request
                ->file('banner_image')
                ->store('offers/banners', 'public');
        }

        unset($validated['remove_featured_image'], $validated['remove_banner_image']);

        $offer->update($validated);

        return redirect()
            ->route('admin.offers.index')
            ->with('success', 'Offer updated successfully.');
    }

    public function destroy(Request $request, Offer $offer): RedirectResponse
    {
        abort_unless($request->user()->can('delete offers'), 403);

        $offer->delete();

        return redirect()
            ->route('admin.offers.index')
            ->with('success', 'Offer deleted successfully.');
    }

    private function uniqueSlug(string $value, ?int $ignoreId = null): string
    {
        $baseSlug = Str::slug($value);
        $slug = $baseSlug;
        $counter = 1;

        while (
            Offer::query()
                ->where('slug', $slug)
                ->when($ignoreId, fn ($query) => $query->where('id', '!=', $ignoreId))
                ->exists()
        ) {
            $slug = "{$baseSlug}-{$counter}";
            $counter++;
        }

        return $slug;
    }
}
