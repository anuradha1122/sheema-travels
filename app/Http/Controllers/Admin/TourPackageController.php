<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreTourPackageRequest;
use App\Http\Requests\Admin\UpdateTourPackageRequest;
use App\Models\Destination;
use App\Models\PackageTheme;
use App\Models\TourCategory;
use App\Models\TourPackage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class TourPackageController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view tour packages'), 403);

        $filters = $request->only([
            'search',
            'status',
            'tour_category_id',
            'is_featured',
            'is_popular',
        ]);

        $tourPackages = TourPackage::query()
            ->with([
                'category:id,uuid,name',
                'destinations:id,uuid,name',
                'themes:id,uuid,name,slug,icon',
            ])
            ->when($filters['search'] ?? null, function ($query, string $search) {
                $query->where(function ($subQuery) use ($search) {
                    $subQuery
                        ->where('title', 'like', "%{$search}%")
                        ->orWhere('slug', 'like', "%{$search}%")
                        ->orWhere('short_description', 'like', "%{$search}%");
                });
            })
            ->when($filters['status'] ?? null, function ($query, string $status) {
                $query->where('status', $status);
            })
            ->when($filters['tour_category_id'] ?? null, function ($query, string $categoryId) {
                $query->where('tour_category_id', $categoryId);
            })
            ->when(isset($filters['is_featured']) && $filters['is_featured'] !== '', function ($query) use ($filters) {
                $query->where('is_featured', (bool) $filters['is_featured']);
            })
            ->when(isset($filters['is_popular']) && $filters['is_popular'] !== '', function ($query) use ($filters) {
                $query->where('is_popular', (bool) $filters['is_popular']);
            })
            ->orderBy('sort_order')
            ->orderBy('title')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Admin/TourPackages/Index', [
            'tourPackages' => $tourPackages,
            'filters' => $filters,
            'statusOptions' => TourPackage::statusOptions(),
            'categories' => $this->categoryOptions(),
        ]);
    }

    public function create(Request $request): Response
    {
        abort_unless($request->user()->can('create tour packages'), 403);

        return Inertia::render('Admin/TourPackages/Create', [
            'categories' => $this->categoryOptions(),
            'destinations' => $this->destinationOptions(),
            'themes' => $this->themeOptions(),
            'statusOptions' => TourPackage::statusOptions(),
            'tourTypeOptions' => TourPackage::tourTypeOptions(),
            'difficultyOptions' => TourPackage::difficultyOptions(),
            'defaults' => [
                'status' => TourPackage::STATUS_ACTIVE,
                'currency' => 'USD',
                'duration_days' => 7,
                'duration_nights' => 6,
                'is_featured' => false,
                'is_popular' => false,
                'sort_order' => 0,
                'destination_ids' => [],
                'theme_ids' => [],
            ],
        ]);
    }

    public function store(StoreTourPackageRequest $request): RedirectResponse
    {
        abort_unless($request->user()->can('create tour packages'), 403);

        $validated = $request->validated();

        $destinationIds = $validated['destination_ids'] ?? [];
        $themeIds = $validated['theme_ids'] ?? [];

        unset(
            $validated['destination_ids'],
            $validated['theme_ids'],
            $validated['cover_image'],
            $validated['banner_image']
        );

        $validated['slug'] = $this->uniqueSlug($validated['slug'] ?: $validated['title']);
        $validated['duration_nights'] = $validated['duration_nights'] ?? 0;
        $validated['starting_price'] = $validated['starting_price'] ?: null;
        $validated['is_featured'] = $request->boolean('is_featured');
        $validated['is_popular'] = $request->boolean('is_popular');
        $validated['sort_order'] = $validated['sort_order'] ?? 0;
        $validated['created_by'] = $request->user()->id;
        $validated['updated_by'] = $request->user()->id;

        if ($request->hasFile('cover_image')) {
            $validated['cover_image'] = $request
                ->file('cover_image')
                ->store('tour-packages/covers', 'public');
        }

        if ($request->hasFile('banner_image')) {
            $validated['banner_image'] = $request
                ->file('banner_image')
                ->store('tour-packages/banners', 'public');
        }

        $tourPackage = TourPackage::create($validated);

        $this->syncDestinations($tourPackage, $destinationIds);
        $this->syncThemes($tourPackage, $themeIds);

        return redirect()
            ->route('admin.tour-packages.index')
            ->with('success', 'Tour package created successfully.');
    }

    public function edit(Request $request, TourPackage $tourPackage): Response
    {
        abort_unless($request->user()->can('edit tour packages'), 403);

        $tourPackage->load([
            'category:id,uuid,name',
            'destinations:id,uuid,name',
            'themes:id,uuid,name,slug,icon',
        ]);

        return Inertia::render('Admin/TourPackages/Edit', [
            'tourPackage' => [
                ...$tourPackage->toArray(),

                'cover_image_url' => $tourPackage->cover_image
                    ? asset('storage/' . $tourPackage->cover_image)
                    : null,

                'banner_image_url' => $tourPackage->banner_image
                    ? asset('storage/' . $tourPackage->banner_image)
                    : null,

                'destination_ids' => $tourPackage->destinations
                    ->pluck('id')
                    ->values()
                    ->all(),

                'theme_ids' => $tourPackage->themes
                    ->pluck('id')
                    ->values()
                    ->all(),
            ],
            'categories' => $this->categoryOptions(),
            'destinations' => $this->destinationOptions(),
            'themes' => $this->themeOptions(),
            'statusOptions' => TourPackage::statusOptions(),
            'tourTypeOptions' => TourPackage::tourTypeOptions(),
            'difficultyOptions' => TourPackage::difficultyOptions(),
        ]);
    }

    public function update(UpdateTourPackageRequest $request, TourPackage $tourPackage): RedirectResponse
    {
        abort_unless($request->user()->can('edit tour packages'), 403);

        $validated = $request->validated();

        $destinationIds = $validated['destination_ids'] ?? [];
        $themeIds = $validated['theme_ids'] ?? [];

        unset(
            $validated['destination_ids'],
            $validated['theme_ids'],
            $validated['cover_image'],
            $validated['banner_image']
        );

        $validated['slug'] = $this->uniqueSlug(
            $validated['slug'] ?: $validated['title'],
            $tourPackage->id
        );

        $validated['duration_nights'] = $validated['duration_nights'] ?? 0;
        $validated['starting_price'] = $validated['starting_price'] ?: null;
        $validated['is_featured'] = $request->boolean('is_featured');
        $validated['is_popular'] = $request->boolean('is_popular');
        $validated['sort_order'] = $validated['sort_order'] ?? 0;
        $validated['updated_by'] = $request->user()->id;

        if ($request->hasFile('cover_image')) {
            if ($tourPackage->cover_image && Storage::disk('public')->exists($tourPackage->cover_image)) {
                Storage::disk('public')->delete($tourPackage->cover_image);
            }

            $validated['cover_image'] = $request
                ->file('cover_image')
                ->store('tour-packages/covers', 'public');
        }

        if ($request->hasFile('banner_image')) {
            if ($tourPackage->banner_image && Storage::disk('public')->exists($tourPackage->banner_image)) {
                Storage::disk('public')->delete($tourPackage->banner_image);
            }

            $validated['banner_image'] = $request
                ->file('banner_image')
                ->store('tour-packages/banners', 'public');
        }

        $tourPackage->update($validated);

        $this->syncDestinations($tourPackage, $destinationIds);
        $this->syncThemes($tourPackage, $themeIds);

        return redirect()
            ->route('admin.tour-packages.index')
            ->with('success', 'Tour package updated successfully.');
    }

    public function destroy(Request $request, TourPackage $tourPackage): RedirectResponse
    {
        abort_unless($request->user()->can('delete tour packages'), 403);

        $tourPackage->delete();

        return redirect()
            ->route('admin.tour-packages.index')
            ->with('success', 'Tour package deleted successfully.');
    }

    private function categoryOptions()
    {
        return TourCategory::query()
            ->where('status', TourCategory::STATUS_ACTIVE)
            ->orderBy('sort_order')
            ->orderBy('name')
            ->get(['id', 'uuid', 'name']);
    }

    private function destinationOptions()
    {
        return Destination::query()
            ->where('status', Destination::STATUS_ACTIVE)
            ->orderBy('sort_order')
            ->orderBy('name')
            ->get(['id', 'uuid', 'name', 'district', 'province']);
    }

    private function themeOptions()
    {
        return PackageTheme::query()
            ->where('status', PackageTheme::STATUS_ACTIVE)
            ->orderBy('sort_order')
            ->orderBy('name')
            ->get(['id', 'uuid', 'name', 'slug', 'icon']);
    }

    private function syncDestinations(TourPackage $tourPackage, array $destinationIds): void
    {
        $syncData = [];

        foreach (array_values($destinationIds) as $index => $destinationId) {
            if (! empty($destinationId)) {
                $syncData[(int) $destinationId] = [
                    'sort_order' => $index + 1,
                ];
            }
        }

        $tourPackage->destinations()->sync($syncData);
    }

    private function syncThemes(TourPackage $tourPackage, array $themeIds): void
    {
        $syncData = [];

        foreach (array_values($themeIds) as $index => $themeId) {
            if (! empty($themeId)) {
                $syncData[(int) $themeId] = [
                    'sort_order' => ($index + 1) * 10,
                ];
            }
        }

        $tourPackage->themes()->sync($syncData);
    }

    private function uniqueSlug(string $value, ?int $ignoreId = null): string
    {
        $baseSlug = Str::slug($value);

        if ($baseSlug === '') {
            $baseSlug = 'tour-package';
        }

        $slug = $baseSlug;
        $counter = 1;

        while (
            TourPackage::query()
                ->where('slug', $slug)
                ->when($ignoreId, fn ($query) => $query->where('id', '!=', $ignoreId))
                ->withTrashed()
                ->exists()
        ) {
            $slug = "{$baseSlug}-{$counter}";
            $counter++;
        }

        return $slug;
    }
}
