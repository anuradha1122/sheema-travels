<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StorePackageGalleryRequest;
use App\Http\Requests\Admin\UpdatePackageGalleryRequest;
use App\Models\PackageGallery;
use App\Models\TourPackage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class PackageGalleryController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view package galleries'), 403);

        $filters = $request->only([
            'search',
            'status',
            'tour_package_id',
        ]);

        $packageGalleries = PackageGallery::query()
            ->with('tourPackage:id,uuid,title')
            ->when($filters['search'] ?? null, function ($query, string $search) {
                $query->where(function ($subQuery) use ($search) {
                    $subQuery->where('caption', 'like', "%{$search}%")
                        ->orWhereHas('tourPackage', function ($packageQuery) use ($search) {
                            $packageQuery->where('title', 'like', "%{$search}%");
                        });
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
            ->orderByDesc('id')
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('Admin/PackageGalleries/Index', [
            'packageGalleries' => $packageGalleries,
            'filters' => $filters,
            'statusOptions' => PackageGallery::statusOptions(),
            'tourPackages' => $this->tourPackageOptions(),
        ]);
    }

    public function create(Request $request): Response
    {
        abort_unless($request->user()->can('create package galleries'), 403);

        return Inertia::render('Admin/PackageGalleries/Create', [
            'statusOptions' => PackageGallery::statusOptions(),
            'tourPackages' => $this->tourPackageOptions(),
            'defaults' => [
                'status' => PackageGallery::STATUS_ACTIVE,
                'sort_order' => 0,
                'tour_package_id' => $request->integer('tour_package_id') ?: '',
            ],
        ]);
    }

    public function store(StorePackageGalleryRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        $validated['sort_order'] = $validated['sort_order'] ?? 0;
        $validated['created_by'] = $request->user()->id;
        $validated['updated_by'] = $request->user()->id;

        if ($request->hasFile('image')) {
            $validated['image'] = $request
                ->file('image')
                ->store('package-galleries', 'public');
        }

        PackageGallery::create($validated);

        return redirect()
            ->route('admin.package-galleries.index', [
                'tour_package_id' => $validated['tour_package_id'],
            ])
            ->with('success', 'Package gallery image created successfully.');
    }

    public function edit(Request $request, PackageGallery $packageGallery): Response
    {
        abort_unless($request->user()->can('edit package galleries'), 403);

        $packageGallery->load('tourPackage:id,uuid,title');

        return Inertia::render('Admin/PackageGalleries/Edit', [
            'packageGallery' => $packageGallery,
            'statusOptions' => PackageGallery::statusOptions(),
            'tourPackages' => $this->tourPackageOptions(),
        ]);
    }

    public function update(UpdatePackageGalleryRequest $request, PackageGallery $packageGallery): RedirectResponse
    {
        $validated = $request->validated();

        $validated['sort_order'] = $validated['sort_order'] ?? 0;
        $validated['updated_by'] = $request->user()->id;

        if ($request->hasFile('image')) {
            if ($packageGallery->image) {
                Storage::disk('public')->delete($packageGallery->image);
            }

            $validated['image'] = $request
                ->file('image')
                ->store('package-galleries', 'public');
        }

        $packageGallery->update($validated);

        return redirect()
            ->route('admin.package-galleries.index', [
                'tour_package_id' => $validated['tour_package_id'],
            ])
            ->with('success', 'Package gallery image updated successfully.');
    }

    public function destroy(Request $request, PackageGallery $packageGallery): RedirectResponse
    {
        abort_unless($request->user()->can('delete package galleries'), 403);

        $tourPackageId = $packageGallery->tour_package_id;

        if ($packageGallery->image) {
            Storage::disk('public')->delete($packageGallery->image);
        }

        $packageGallery->delete();

        return redirect()
            ->route('admin.package-galleries.index', [
                'tour_package_id' => $tourPackageId,
            ])
            ->with('success', 'Package gallery image deleted successfully.');
    }

    private function tourPackageOptions()
    {
        return TourPackage::query()
            ->orderBy('sort_order')
            ->orderBy('title')
            ->get(['id', 'uuid', 'title', 'duration_days', 'duration_nights']);
    }
}
