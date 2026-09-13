<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreTravelResourceRequest;
use App\Http\Requests\Admin\UpdateTravelResourceRequest;
use App\Models\TravelResource;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class TravelResourceController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view travel resources'), 403);

        $filters = [
            'search' => $request->input('search'),
            'category' => $request->input('category'),
            'status' => $request->input('status'),
            'featured' => $request->input('featured'),
        ];

        $resources = TravelResource::query()
            ->when($filters['search'], function ($query, string $search) {
                $query->where(function ($searchQuery) use ($search) {
                    $searchQuery
                        ->where('title', 'like', "%{$search}%")
                        ->orWhere('slug', 'like', "%{$search}%")
                        ->orWhere('short_description', 'like', "%{$search}%")
                        ->orWhere('file_original_name', 'like', "%{$search}%");
                });
            })
            ->when($filters['category'], fn ($query, string $category) => $query->where('category', $category))
            ->when($filters['status'], fn ($query, string $status) => $query->where('status', $status))
            ->when($filters['featured'] !== null && $filters['featured'] !== '', function ($query) use ($filters) {
                $query->where('is_featured', (bool) $filters['featured']);
            })
            ->ordered()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Admin/TravelResources/Index', [
            'resources' => $resources,
            'filters' => $filters,
            'categoryOptions' => TravelResource::categories(),
            'statusOptions' => TravelResource::statuses(),
        ]);
    }

    public function create(Request $request): Response
    {
        abort_unless($request->user()->can('create travel resources'), 403);

        return Inertia::render('Admin/TravelResources/Create', [
            'categoryOptions' => TravelResource::categories(),
            'statusOptions' => TravelResource::statuses(),
            'defaults' => [
                'category' => TravelResource::CATEGORY_TRAVEL_GUIDE,
                'status' => TravelResource::STATUS_DRAFT,
                'is_featured' => false,
                'sort_order' => 0,
            ],
        ]);
    }

    public function store(StoreTravelResourceRequest $request): RedirectResponse
    {
        abort_unless($request->user()->can('create travel resources'), 403);

        $validated = $request->validated();

        $validated['slug'] = $this->uniqueSlug($validated['slug'] ?: $validated['title']);
        $validated['is_featured'] = $request->boolean('is_featured');
        $validated['sort_order'] = $validated['sort_order'] ?? 0;
        $validated['download_count'] = 0;
        $validated['created_by'] = $request->user()->id;
        $validated['updated_by'] = $request->user()->id;

        if ($request->hasFile('file')) {
            $file = $request->file('file');

            $validated['file_path'] = $file->store('travel-resources/files', 'public');
            $validated['file_original_name'] = $file->getClientOriginalName();
            $validated['file_mime_type'] = $file->getClientMimeType();
            $validated['file_size'] = $file->getSize();
        }

        if ($request->hasFile('featured_image')) {
            $validated['featured_image'] = $request
                ->file('featured_image')
                ->store('travel-resources/images', 'public');
        }

        unset($validated['file']);

        TravelResource::create($validated);

        return redirect()
            ->route('admin.travel-resources.index')
            ->with('success', 'Travel resource created successfully.');
    }

    public function edit(Request $request, TravelResource $travelResource): Response
    {
        abort_unless($request->user()->can('edit travel resources'), 403);

        return Inertia::render('Admin/TravelResources/Edit', [
            'travelResource' => $travelResource,
            'categoryOptions' => TravelResource::categories(),
            'statusOptions' => TravelResource::statuses(),
        ]);
    }

    public function update(
        UpdateTravelResourceRequest $request,
        TravelResource $travelResource
    ): RedirectResponse {
        abort_unless($request->user()->can('edit travel resources'), 403);

        $validated = $request->validated();

        $validated['slug'] = $this->uniqueSlug(
            $validated['slug'] ?: $validated['title'],
            $travelResource->id
        );

        $validated['is_featured'] = $request->boolean('is_featured');
        $validated['sort_order'] = $validated['sort_order'] ?? 0;
        $validated['updated_by'] = $request->user()->id;

        if ($request->boolean('remove_file') && $travelResource->file_path) {
            Storage::disk('public')->delete($travelResource->file_path);

            $validated['file_path'] = null;
            $validated['file_original_name'] = null;
            $validated['file_mime_type'] = null;
            $validated['file_size'] = null;
        }

        if ($request->boolean('remove_featured_image') && $travelResource->featured_image) {
            Storage::disk('public')->delete($travelResource->featured_image);

            $validated['featured_image'] = null;
        }

        if ($request->hasFile('file')) {
            if ($travelResource->file_path) {
                Storage::disk('public')->delete($travelResource->file_path);
            }

            $file = $request->file('file');

            $validated['file_path'] = $file->store('travel-resources/files', 'public');
            $validated['file_original_name'] = $file->getClientOriginalName();
            $validated['file_mime_type'] = $file->getClientMimeType();
            $validated['file_size'] = $file->getSize();
        }

        if ($request->hasFile('featured_image')) {
            if ($travelResource->featured_image) {
                Storage::disk('public')->delete($travelResource->featured_image);
            }

            $validated['featured_image'] = $request
                ->file('featured_image')
                ->store('travel-resources/images', 'public');
        }

        unset(
            $validated['file'],
            $validated['remove_file'],
            $validated['remove_featured_image']
        );

        $travelResource->update($validated);

        return redirect()
            ->route('admin.travel-resources.index')
            ->with('success', 'Travel resource updated successfully.');
    }

    public function destroy(Request $request, TravelResource $travelResource): RedirectResponse
    {
        abort_unless($request->user()->can('delete travel resources'), 403);

        if ($travelResource->file_path) {
            Storage::disk('public')->delete($travelResource->file_path);
        }

        if ($travelResource->featured_image) {
            Storage::disk('public')->delete($travelResource->featured_image);
        }

        $travelResource->delete();

        return redirect()
            ->route('admin.travel-resources.index')
            ->with('success', 'Travel resource deleted successfully.');
    }

    private function uniqueSlug(string $value, ?int $ignoreId = null): string
    {
        $baseSlug = Str::slug($value);
        $slug = $baseSlug;
        $counter = 1;

        while (
            TravelResource::query()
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
