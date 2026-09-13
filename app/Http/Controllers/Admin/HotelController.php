<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreHotelRequest;
use App\Http\Requests\Admin\UpdateHotelRequest;
use App\Models\Destination;
use App\Models\Hotel;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class HotelController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view hotels'), 403);

        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:255'],
            'destination_id' => ['nullable', 'integer', 'exists:destinations,id'],
            'status' => ['nullable', 'string', 'max:100'],
            'accommodation_type' => ['nullable', 'string', 'max:100'],
            'price_range' => ['nullable', 'string', 'max:100'],
            'star_rating' => ['nullable', 'integer', 'in:1,2,3,4,5'],
        ]);

        $hotels = Hotel::query()
            ->with('destination:id,uuid,name,slug')
            ->when($filters['search'] ?? null, function ($query, string $search) {
                $query->where(function ($searchQuery) use ($search) {
                    $searchQuery
                        ->where('name', 'like', "%{$search}%")
                        ->orWhere('city', 'like', "%{$search}%")
                        ->orWhere('district', 'like', "%{$search}%")
                        ->orWhere('province', 'like', "%{$search}%")
                        ->orWhere('short_description', 'like', "%{$search}%");
                });
            })
            ->when($filters['destination_id'] ?? null, fn ($query, int $destinationId) => $query->where('destination_id', $destinationId))
            ->when($filters['status'] ?? null, fn ($query, string $status) => $query->where('status', $status))
            ->when($filters['accommodation_type'] ?? null, fn ($query, string $type) => $query->where('accommodation_type', $type))
            ->when($filters['price_range'] ?? null, fn ($query, string $range) => $query->where('price_range', $range))
            ->when($filters['star_rating'] ?? null, fn ($query, int $rating) => $query->where('star_rating', $rating))
            ->orderByDesc('is_preferred_partner')
            ->orderByDesc('is_featured')
            ->orderBy('sort_order')
            ->orderBy('name')
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Admin/Hotels/Index', [
            'hotels' => $hotels,
            'filters' => $filters,
            'destinations' => $this->destinationOptions(),
            'statuses' => Hotel::statuses(),
            'accommodationTypes' => Hotel::accommodationTypes(),
            'priceRanges' => Hotel::priceRanges(),
            'starRatings' => Hotel::starRatings(),
        ]);
    }

    public function create(Request $request): Response
    {
        abort_unless($request->user()->can('create hotels'), 403);

        return Inertia::render('Admin/Hotels/Create', [
            'destinations' => $this->destinationOptions(),
            'statuses' => Hotel::statuses(),
            'accommodationTypes' => Hotel::accommodationTypes(),
            'priceRanges' => Hotel::priceRanges(),
            'starRatings' => Hotel::starRatings(),
            'defaults' => [
                'status' => Hotel::STATUS_DRAFT,
                'accommodation_type' => Hotel::TYPE_HOTEL,
                'price_range' => Hotel::PRICE_MID_RANGE,
                'is_featured' => false,
                'is_preferred_partner' => false,
                'sort_order' => 0,
            ],
        ]);
    }

    public function store(StoreHotelRequest $request): RedirectResponse
    {
        abort_unless($request->user()->can('create hotels'), 403);

        $validated = $request->validated();

        $validated['slug'] = $this->uniqueSlug($validated['slug'] ?? $validated['name']);

        if ($request->hasFile('featured_image')) {
            $validated['featured_image'] = $request
                ->file('featured_image')
                ->store('hotels/featured', 'public');
        }

        $validated['gallery_images'] = $this->storeGalleryImages($request);
        $validated['amenities'] = $this->parseAmenities($validated['amenities'] ?? null);

        $validated['is_featured'] = $request->boolean('is_featured');
        $validated['is_preferred_partner'] = $request->boolean('is_preferred_partner');
        $validated['sort_order'] = $validated['sort_order'] ?? 0;
        $validated['created_by'] = $request->user()->id;
        $validated['updated_by'] = $request->user()->id;

        $hotel = Hotel::create($validated);

        return redirect()
            ->route('admin.hotels.index')
            ->with('success', "Hotel {$hotel->name} created successfully.");
    }

    public function edit(Request $request, Hotel $hotel): Response
    {
        abort_unless($request->user()->can('edit hotels'), 403);

        $hotel->load('destination:id,uuid,name,slug');

        return Inertia::render('Admin/Hotels/Edit', [
            'hotel' => $hotel,
            'destinations' => $this->destinationOptions(),
            'statuses' => Hotel::statuses(),
            'accommodationTypes' => Hotel::accommodationTypes(),
            'priceRanges' => Hotel::priceRanges(),
            'starRatings' => Hotel::starRatings(),
        ]);
    }

    public function update(UpdateHotelRequest $request, Hotel $hotel): RedirectResponse
    {
        abort_unless($request->user()->can('edit hotels'), 403);

        $validated = $request->validated();

        $validated['slug'] = $this->uniqueSlug($validated['slug'] ?? $validated['name'], $hotel->id);

        if ($request->hasFile('featured_image')) {
            if ($hotel->featured_image) {
                Storage::disk('public')->delete($hotel->featured_image);
            }

            $validated['featured_image'] = $request
                ->file('featured_image')
                ->store('hotels/featured', 'public');
        }

        if ($request->hasFile('gallery_images')) {
            $validated['gallery_images'] = array_values(array_merge(
                $hotel->gallery_images ?? [],
                $this->storeGalleryImages($request)
            ));
        }

        $validated['amenities'] = $this->parseAmenities($validated['amenities'] ?? null);

        $validated['is_featured'] = $request->boolean('is_featured');
        $validated['is_preferred_partner'] = $request->boolean('is_preferred_partner');
        $validated['sort_order'] = $validated['sort_order'] ?? 0;
        $validated['updated_by'] = $request->user()->id;

        $hotel->update($validated);

        return redirect()
            ->route('admin.hotels.index')
            ->with('success', "Hotel {$hotel->name} updated successfully.");
    }

    public function destroy(Request $request, Hotel $hotel): RedirectResponse
    {
        abort_unless($request->user()->can('delete hotels'), 403);

        if ($hotel->featured_image) {
            Storage::disk('public')->delete($hotel->featured_image);
        }

        foreach ($hotel->gallery_images ?? [] as $image) {
            Storage::disk('public')->delete($image);
        }

        $hotel->delete();

        return redirect()
            ->route('admin.hotels.index')
            ->with('success', 'Hotel deleted successfully.');
    }

    private function destinationOptions()
    {
        return Destination::query()
            ->select('id', 'uuid', 'name', 'slug', 'district', 'province')
            ->where('status', Destination::STATUS_ACTIVE)
            ->orderBy('name')
            ->get();
    }

    private function uniqueSlug(string $value, ?int $ignoreId = null): string
    {
        $baseSlug = Str::slug($value);
        $slug = $baseSlug;
        $counter = 1;

        while (
            Hotel::query()
                ->when($ignoreId, fn ($query) => $query->where('id', '!=', $ignoreId))
                ->where('slug', $slug)
                ->exists()
        ) {
            $slug = "{$baseSlug}-{$counter}";
            $counter++;
        }

        return $slug;
    }

    private function parseAmenities(?string $amenities): array
    {
        if (! $amenities) {
            return [];
        }

        return collect(explode(',', $amenities))
            ->map(fn ($item) => trim($item))
            ->filter()
            ->values()
            ->all();
    }

    private function storeGalleryImages(Request $request): array
    {
        if (! $request->hasFile('gallery_images')) {
            return [];
        }

        return collect($request->file('gallery_images'))
            ->map(fn ($file) => $file->store('hotels/gallery', 'public'))
            ->values()
            ->all();
    }
}
