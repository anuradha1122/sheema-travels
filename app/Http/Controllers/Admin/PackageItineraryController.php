<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StorePackageItineraryRequest;
use App\Http\Requests\Admin\UpdatePackageItineraryRequest;
use App\Models\PackageItinerary;
use App\Models\PackageItineraryGallery;
use App\Models\TourPackage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class PackageItineraryController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view package itineraries'), 403);

        $filters = $request->only([
            'search',
            'status',
            'tour_package_id',
        ]);

        $packageItineraries = PackageItinerary::query()
            ->with('tourPackage:id,uuid,title')
            ->when($filters['search'] ?? null, function ($query, string $search) {
                $query->where(function ($subQuery) use ($search) {
                    $subQuery
                        ->where('title', 'like', "%{$search}%")
                        ->orWhere('location_name', 'like', "%{$search}%")
                        ->orWhere('description', 'like', "%{$search}%");
                });
            })
            ->when($filters['status'] ?? null, function ($query, string $status) {
                $query->where('status', $status);
            })
            ->when($filters['tour_package_id'] ?? null, function ($query, string $packageId) {
                $query->where('tour_package_id', $packageId);
            })
            ->orderBy('tour_package_id')
            ->orderBy('sort_order')
            ->orderBy('day_number')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Admin/PackageItineraries/Index', [
            'packageItineraries' => $packageItineraries,
            'filters' => $filters,
            'statusOptions' => PackageItinerary::statusOptions(),
            'tourPackages' => $this->tourPackageOptions(),
        ]);
    }

    public function create(Request $request): Response
    {
        abort_unless($request->user()->can('create package itineraries'), 403);

        return Inertia::render('Admin/PackageItineraries/Create', [
            'statusOptions' => PackageItinerary::statusOptions(),
            'tourPackages' => $this->tourPackageOptions(),
            'defaults' => [
                'status' => PackageItinerary::STATUS_ACTIVE,
                'sort_order' => 0,
                'tour_package_id' => $request->integer('tour_package_id') ?: '',
            ],
        ]);
    }

    public function store(StorePackageItineraryRequest $request): RedirectResponse
    {
        abort_unless($request->user()->can('create package itineraries'), 403);

        $validated = $request->validated();

        $validated['activities'] = $this->textToArray($validated['activities_text'] ?? null);
        $validated['highlights'] = $this->textToArray($validated['highlights_text'] ?? null);

        unset(
            $validated['activities_text'],
            $validated['highlights_text'],
            $validated['image'],
            $validated['gallery_images'],
            $validated['gallery_captions'],
            $validated['gallery_existing_captions'],
            $validated['replace_gallery']
        );

        $validated['sort_order'] = $validated['sort_order'] ?? $validated['day_number'];
        $validated['created_by'] = $request->user()->id;
        $validated['updated_by'] = $request->user()->id;

        if ($request->hasFile('image')) {
            $validated['image'] = $request
                ->file('image')
                ->store('package-itineraries', 'public');
        }

        $packageItinerary = PackageItinerary::create($validated);

        $this->storeGalleryImages($request, $packageItinerary);

        return redirect()
            ->route('admin.package-itineraries.index', [
                'tour_package_id' => $validated['tour_package_id'],
            ])
            ->with('success', 'Package itinerary day created successfully.');
    }

    public function edit(Request $request, PackageItinerary $packageItinerary): Response
    {
        abort_unless($request->user()->can('edit package itineraries'), 403);

        $packageItinerary->load([
            'tourPackage:id,uuid,title',
            'galleries' => function ($query) {
                $query
                    ->where('status', PackageItineraryGallery::STATUS_ACTIVE)
                    ->orderBy('sort_order')
                    ->orderBy('id');
            },
        ]);

        return Inertia::render('Admin/PackageItineraries/Edit', [
            'packageItinerary' => [
                ...$packageItinerary->toArray(),
                'image_url' => $packageItinerary->image
                    ? asset('storage/' . $packageItinerary->image)
                    : null,
                'activities_text' => $this->arrayToText($packageItinerary->activities),
                'highlights_text' => $this->arrayToText($packageItinerary->highlights),
            ],
            'statusOptions' => PackageItinerary::statusOptions(),
            'tourPackages' => $this->tourPackageOptions(),
        ]);
    }

    public function update(UpdatePackageItineraryRequest $request, PackageItinerary $packageItinerary): RedirectResponse
    {
        abort_unless($request->user()->can('edit package itineraries'), 403);

        $validated = $request->validated();

        $validated['activities'] = $this->textToArray($validated['activities_text'] ?? null);
        $validated['highlights'] = $this->textToArray($validated['highlights_text'] ?? null);

        unset(
            $validated['activities_text'],
            $validated['highlights_text'],
            $validated['image'],
            $validated['gallery_images'],
            $validated['gallery_captions'],
            $validated['gallery_existing_captions'],
            $validated['replace_gallery']
        );

        $validated['sort_order'] = $validated['sort_order'] ?? $validated['day_number'];
        $validated['updated_by'] = $request->user()->id;

        if ($request->hasFile('image')) {
            if (
                $packageItinerary->image
                && Storage::disk('public')->exists($packageItinerary->image)
            ) {
                Storage::disk('public')->delete($packageItinerary->image);
            }

            $validated['image'] = $request
                ->file('image')
                ->store('package-itineraries', 'public');
        }

        $packageItinerary->update($validated);

        if (! $request->boolean('replace_gallery')) {
            $this->updateExistingGalleryCaptions($request, $packageItinerary);
        }

        if ($request->boolean('replace_gallery')) {
            $this->deleteExistingGalleryImages($packageItinerary);
        }

        $this->storeGalleryImages($request, $packageItinerary);

        return redirect()
            ->route('admin.package-itineraries.index', [
                'tour_package_id' => $validated['tour_package_id'],
            ])
            ->with('success', 'Package itinerary day updated successfully.');
    }

    public function destroy(Request $request, PackageItinerary $packageItinerary): RedirectResponse
    {
        abort_unless($request->user()->can('delete package itineraries'), 403);

        $tourPackageId = $packageItinerary->tour_package_id;

        if (
            $packageItinerary->image
            && Storage::disk('public')->exists($packageItinerary->image)
        ) {
            Storage::disk('public')->delete($packageItinerary->image);
        }

        $this->deleteExistingGalleryImages($packageItinerary);

        $packageItinerary->delete();

        return redirect()
            ->route('admin.package-itineraries.index', [
                'tour_package_id' => $tourPackageId,
            ])
            ->with('success', 'Package itinerary day deleted successfully.');
    }

    private function tourPackageOptions()
    {
        return TourPackage::query()
            ->orderBy('sort_order')
            ->orderBy('title')
            ->get(['id', 'uuid', 'title', 'duration_days', 'duration_nights']);
    }

    private function textToArray(?string $value): ?array
    {
        if (! $value) {
            return null;
        }

        $items = collect(preg_split('/\r\n|\r|\n/', $value))
            ->map(fn ($item) => trim($item))
            ->filter()
            ->values()
            ->all();

        return count($items) ? $items : null;
    }

    private function arrayToText(?array $items): string
    {
        if (! $items) {
            return '';
        }

        return implode("\n", $items);
    }

    private function storeGalleryImages(Request $request, PackageItinerary $packageItinerary): void
    {
        if (! $request->hasFile('gallery_images')) {
            return;
        }

        $captions = $request->input('gallery_captions', []);

        $existingCount = $packageItinerary
            ->galleries()
            ->where('status', PackageItineraryGallery::STATUS_ACTIVE)
            ->count();

        $remainingSlots = max(0, 6 - $existingCount);

        if ($remainingSlots <= 0) {
            return;
        }

        $files = collect($request->file('gallery_images'))
            ->filter()
            ->take($remainingSlots)
            ->values();

        foreach ($files as $index => $file) {
            PackageItineraryGallery::create([
                'package_itinerary_id' => $packageItinerary->id,
                'image' => $file->store('package-itinerary-galleries', 'public'),
                'caption' => $captions[$index] ?? null,
                'status' => PackageItineraryGallery::STATUS_ACTIVE,
                'sort_order' => $existingCount + $index + 1,
                'created_by' => $request->user()?->id,
                'updated_by' => $request->user()?->id,
            ]);
        }
    }

    private function updateExistingGalleryCaptions(Request $request, PackageItinerary $packageItinerary): void
    {
        $captions = $request->input('gallery_existing_captions', []);

        if (! is_array($captions) || empty($captions)) {
            return;
        }

        foreach ($captions as $galleryId => $caption) {
            $packageItinerary
                ->galleries()
                ->whereKey($galleryId)
                ->update([
                    'caption' => $caption ?: null,
                    'updated_by' => $request->user()?->id,
                ]);
        }
    }

    private function deleteExistingGalleryImages(PackageItinerary $packageItinerary): void
    {
        $packageItinerary
            ->galleries()
            ->get()
            ->each(function (PackageItineraryGallery $gallery) {
                if (
                    $gallery->image
                    && Storage::disk('public')->exists($gallery->image)
                ) {
                    Storage::disk('public')->delete($gallery->image);
                }

                $gallery->delete();
            });
    }
}
