<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreDestinationRequest;
use App\Http\Requests\Admin\UpdateDestinationRequest;
use App\Models\Destination;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class DestinationController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view destinations'), 403);

        $filters = [
            'search' => $request->string('search')->toString(),
            'status' => $request->string('status')->toString(),
            'province' => $request->string('province')->toString(),
            'district' => $request->string('district')->toString(),
            'is_featured' => $request->input('is_featured'),
        ];

        $destinations = Destination::query()
            ->withCount('tourPackages')
            ->when($filters['search'], function ($query, string $search) {
                $query->where(function ($subQuery) use ($search) {
                    $subQuery
                        ->where('name', 'like', "%{$search}%")
                        ->orWhere('slug', 'like', "%{$search}%")
                        ->orWhere('short_description', 'like', "%{$search}%")
                        ->orWhere('province', 'like', "%{$search}%")
                        ->orWhere('district', 'like', "%{$search}%")
                        ->orWhere('highlights', 'like', "%{$search}%");
                });
            })
            ->when($filters['status'], fn ($query, string $status) => $query->where('status', $status))
            ->when($filters['province'], fn ($query, string $province) => $query->where('province', $province))
            ->when($filters['district'], fn ($query, string $district) => $query->where('district', $district))
            ->when($filters['is_featured'] !== null && $filters['is_featured'] !== '', function ($query) use ($filters) {
                $query->where('is_featured', (bool) $filters['is_featured']);
            })
            ->ordered()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Admin/Destinations/Index', [
            'destinations' => $destinations,
            'filters' => $filters,
            'statusOptions' => Destination::statusOptions(),
            'provinces' => $this->provinceOptions(),
            'districts' => $this->districtOptions(),
        ]);
    }

    public function create(Request $request): Response
    {
        abort_unless($request->user()->can('create destinations'), 403);

        return Inertia::render('Admin/Destinations/Create', [
            'statusOptions' => Destination::statusOptions(),
            'defaults' => [
                'status' => Destination::STATUS_ACTIVE,
                'is_featured' => false,
                'sort_order' => 0,
            ],
        ]);
    }

    public function store(StoreDestinationRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        $validated['slug'] = $this->uniqueSlug($validated['slug'] ?: $validated['name']);
        $validated['is_featured'] = $request->boolean('is_featured');
        $validated['sort_order'] = $validated['sort_order'] ?? 0;
        $validated['created_by'] = $request->user()->id;
        $validated['updated_by'] = $request->user()->id;

        if ($request->hasFile('featured_image')) {
            $validated['featured_image'] = $request
                ->file('featured_image')
                ->store('destinations/featured', 'public');
        }

        if ($request->hasFile('banner_image')) {
            $validated['banner_image'] = $request
                ->file('banner_image')
                ->store('destinations/banners', 'public');
        }

        Destination::create($validated);

        return redirect()
            ->route('admin.destinations.index')
            ->with('success', 'Destination created successfully.');
    }

    public function show(Request $request, Destination $destination): RedirectResponse
    {
        abort_unless($request->user()->can('view destinations'), 403);

        return redirect()->route('admin.destinations.edit', $destination);
    }

    public function edit(Request $request, Destination $destination): Response
    {
        abort_unless($request->user()->can('edit destinations'), 403);

        return Inertia::render('Admin/Destinations/Edit', [
            'destination' => $destination,
            'statusOptions' => Destination::statusOptions(),
        ]);
    }

    public function update(
        UpdateDestinationRequest $request,
        Destination $destination
    ): RedirectResponse {
        $validated = $request->validated();

        /*
        |--------------------------------------------------------------------------
        | Prevent empty multipart image fields from clearing current images
        |--------------------------------------------------------------------------
        */

        unset(
            $validated['featured_image'],
            $validated['banner_image']
        );

        $validated['slug'] = $this->uniqueSlug(
            $validated['slug'] ?: $validated['name'],
            $destination->id
        );

        $validated['is_featured'] =
            $request->boolean('is_featured');

        $validated['sort_order'] =
            $validated['sort_order'] ?? 0;

        $validated['updated_by'] =
            $request->user()->id;

        /*
        |--------------------------------------------------------------------------
        | Featured Image Removal
        |--------------------------------------------------------------------------
        */

        if (
            $request->boolean('remove_featured_image')
            && $destination->featured_image
        ) {
            Storage::disk('public')->delete(
                $destination->featured_image
            );

            $validated['featured_image'] = null;
        }

        /*
        |--------------------------------------------------------------------------
        | Banner Image Removal
        |--------------------------------------------------------------------------
        */

        if (
            $request->boolean('remove_banner_image')
            && $destination->banner_image
        ) {
            Storage::disk('public')->delete(
                $destination->banner_image
            );

            $validated['banner_image'] = null;
        }

        /*
        |--------------------------------------------------------------------------
        | New Featured Image
        |--------------------------------------------------------------------------
        */

        if ($request->hasFile('featured_image')) {
            if ($destination->featured_image) {
                Storage::disk('public')->delete(
                    $destination->featured_image
                );
            }

            $validated['featured_image'] =
                $request
                    ->file('featured_image')
                    ->store(
                        'destinations/featured',
                        'public'
                    );
        }

        /*
        |--------------------------------------------------------------------------
        | New Banner Image
        |--------------------------------------------------------------------------
        */

        if ($request->hasFile('banner_image')) {
            if ($destination->banner_image) {
                Storage::disk('public')->delete(
                    $destination->banner_image
                );
            }

            $validated['banner_image'] =
                $request
                    ->file('banner_image')
                    ->store(
                        'destinations/banners',
                        'public'
                    );
        }

        unset(
            $validated['remove_featured_image'],
            $validated['remove_banner_image']
        );

        $destination->update($validated);

        return redirect()
            ->route('admin.destinations.index')
            ->with(
                'success',
                'Destination updated successfully.'
            );
    }

    public function destroy(Request $request, Destination $destination): RedirectResponse
    {
        abort_unless($request->user()->can('delete destinations'), 403);

        $destination->delete();

        return redirect()
            ->route('admin.destinations.index')
            ->with('success', 'Destination deleted successfully.');
    }

    private function uniqueSlug(string $value, ?int $ignoreId = null): string
    {
        $baseSlug = Str::slug($value) ?: Str::random(8);
        $slug = $baseSlug;
        $counter = 1;

        while (
            Destination::query()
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

    private function provinceOptions(): array
    {
        return Destination::query()
            ->whereNotNull('province')
            ->distinct()
            ->orderBy('province')
            ->pluck('province')
            ->values()
            ->all();
    }

    private function districtOptions(): array
    {
        return Destination::query()
            ->whereNotNull('district')
            ->distinct()
            ->orderBy('district')
            ->pluck('district')
            ->values()
            ->all();
    }
}
