<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreMediaGalleryRequest;
use App\Http\Requests\Admin\UpdateMediaGalleryRequest;
use App\Models\Destination;
use App\Models\MediaGallery;
use App\Models\TourPackage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class MediaGalleryController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view media galleries'), 403);

        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:255'],
            'category' => ['nullable', 'string', 'max:100'],
            'status' => ['nullable', 'string', 'max:100'],
            'destination_id' => ['nullable', 'integer', 'exists:destinations,id'],
            'tour_package_id' => ['nullable', 'integer', 'exists:tour_packages,id'],
        ]);

        $mediaGalleries = MediaGallery::query()
            ->with([
                'destination:id,uuid,name',
                'tourPackage:id,uuid,title',
            ])
            ->when($filters['search'] ?? null, function ($query, string $search) {
                $query->where(function ($searchQuery) use ($search) {
                    $searchQuery
                        ->where('title', 'like', "%{$search}%")
                        ->orWhere('caption', 'like', "%{$search}%")
                        ->orWhere('category', 'like', "%{$search}%");
                });
            })
            ->when($filters['category'] ?? null, fn ($query, string $category) => $query->where('category', $category))
            ->when($filters['status'] ?? null, fn ($query, string $status) => $query->where('status', $status))
            ->when($filters['destination_id'] ?? null, fn ($query, int $destinationId) => $query->where('destination_id', $destinationId))
            ->when($filters['tour_package_id'] ?? null, fn ($query, int $tourPackageId) => $query->where('tour_package_id', $tourPackageId))
            ->orderBy('sort_order')
            ->orderByDesc('created_at')
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Admin/MediaGalleries/Index', [
            'mediaGalleries' => $mediaGalleries,
            'filters' => $filters,
            'categories' => MediaGallery::categories(),
            'statuses' => MediaGallery::statuses(),
            'destinations' => $this->destinationOptions(),
            'tourPackages' => $this->tourPackageOptions(),
        ]);
    }

    public function create(Request $request): Response
    {
        abort_unless($request->user()->can('create media galleries'), 403);

        return Inertia::render('Admin/MediaGalleries/Create', [
            'categories' => MediaGallery::categories(),
            'statuses' => MediaGallery::statuses(),
            'destinations' => $this->destinationOptions(),
            'tourPackages' => $this->tourPackageOptions(),
            'defaults' => [
                'category' => MediaGallery::CATEGORY_OTHER,
                'status' => MediaGallery::STATUS_DRAFT,
                'is_featured' => false,
                'sort_order' => 0,
            ],
        ]);
    }

    public function store(StoreMediaGalleryRequest $request): RedirectResponse
    {
        abort_unless($request->user()->can('create media galleries'), 403);

        $validated = $request->validated();

        $validated['slug'] = $this->uniqueSlug(
            $validated['slug'] ?? $validated['title']
        );

        $validated['image_path'] = $request
            ->file('image')
            ->store('media-galleries', 'public');

        $validated['is_featured'] = $request->boolean('is_featured');
        $validated['sort_order'] = $validated['sort_order'] ?? 0;
        $validated['created_by'] = $request->user()->id;
        $validated['updated_by'] = $request->user()->id;

        unset($validated['image']);

        MediaGallery::create($validated);

        return redirect()
            ->route('admin.media-galleries.index')
            ->with('success', 'Media gallery image created successfully.');
    }

    public function edit(Request $request, MediaGallery $mediaGallery): Response
    {
        abort_unless($request->user()->can('edit media galleries'), 403);

        $mediaGallery->load([
            'destination:id,uuid,name',
            'tourPackage:id,uuid,title',
        ]);

        return Inertia::render('Admin/MediaGalleries/Edit', [
            'mediaGallery' => $mediaGallery,
            'categories' => MediaGallery::categories(),
            'statuses' => MediaGallery::statuses(),
            'destinations' => $this->destinationOptions(),
            'tourPackages' => $this->tourPackageOptions(),
        ]);
    }

    public function update(UpdateMediaGalleryRequest $request, MediaGallery $mediaGallery): RedirectResponse
    {
        abort_unless($request->user()->can('edit media galleries'), 403);

        $validated = $request->validated();

        $validated['slug'] = $this->uniqueSlug(
            $validated['slug'] ?? $validated['title'],
            $mediaGallery->id
        );

        if ($request->hasFile('image')) {
            if ($mediaGallery->image_path) {
                Storage::disk('public')->delete($mediaGallery->image_path);
            }

            $validated['image_path'] = $request
                ->file('image')
                ->store('media-galleries', 'public');
        }

        $validated['is_featured'] = $request->boolean('is_featured');
        $validated['sort_order'] = $validated['sort_order'] ?? 0;
        $validated['updated_by'] = $request->user()->id;

        unset($validated['image']);

        $mediaGallery->update($validated);

        return redirect()
            ->route('admin.media-galleries.index')
            ->with('success', 'Media gallery image updated successfully.');
    }

    public function destroy(Request $request, MediaGallery $mediaGallery): RedirectResponse
    {
        abort_unless($request->user()->can('delete media galleries'), 403);

        if ($mediaGallery->image_path) {
            Storage::disk('public')->delete($mediaGallery->image_path);
        }

        $mediaGallery->delete();

        return redirect()
            ->route('admin.media-galleries.index')
            ->with('success', 'Media gallery image deleted successfully.');
    }

    private function destinationOptions()
    {
        return Destination::query()
            ->select('id', 'uuid', 'name')
            ->orderBy('name')
            ->get();
    }

    private function tourPackageOptions()
    {
        return TourPackage::query()
            ->select('id', 'uuid', 'title')
            ->orderBy('title')
            ->get();
    }

    private function uniqueSlug(string $value, ?int $ignoreId = null): string
    {
        $baseSlug = Str::slug($value);
        $slug = $baseSlug;
        $counter = 1;

        while (
            MediaGallery::query()
                ->when($ignoreId, fn ($query) => $query->where('id', '!=', $ignoreId))
                ->where('slug', $slug)
                ->exists()
        ) {
            $slug = "{$baseSlug}-{$counter}";
            $counter++;
        }

        return $slug;
    }
}
