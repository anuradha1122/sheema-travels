<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StorePackageInclusionRequest;
use App\Http\Requests\Admin\UpdatePackageInclusionRequest;
use App\Models\PackageInclusion;
use App\Models\TourPackage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PackageInclusionController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view package inclusions'), 403);

        $filters = [
            'search' => $request->string('search')->toString(),
            'tour_package_id' => $request->input('tour_package_id'),
            'type' => $request->string('type')->toString(),
            'status' => $request->string('status')->toString(),
        ];

        $packageInclusions = PackageInclusion::query()
            ->with([
                'tourPackage:id,uuid,title',
            ])
            ->when($filters['search'], function ($query, string $search) {
                $query->where(function ($searchQuery) use ($search) {
                    $searchQuery
                        ->where('title', 'like', "%{$search}%")
                        ->orWhere('description', 'like', "%{$search}%");
                });
            })
            ->when($filters['tour_package_id'], function ($query, $tourPackageId) {
                $query->where('tour_package_id', $tourPackageId);
            })
            ->when($filters['type'], function ($query, string $type) {
                $query->where('type', $type);
            })
            ->when($filters['status'], function ($query, string $status) {
                $query->where('status', $status);
            })
            ->orderBy('tour_package_id')
            ->orderBy('type')
            ->orderBy('sort_order')
            ->orderBy('title')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Admin/PackageInclusions/Index', [
            'packageInclusions' => $packageInclusions,
            'filters' => $filters,
            'packages' => $this->packageOptions(),
            'typeOptions' => PackageInclusion::typeOptions(),
            'statusOptions' => PackageInclusion::statusOptions(),
        ]);
    }

    public function create(Request $request): Response
    {
        abort_unless($request->user()->can('create package inclusions'), 403);

        return Inertia::render('Admin/PackageInclusions/Create', [
            'packages' => $this->packageOptions(),
            'typeOptions' => PackageInclusion::typeOptions(),
            'statusOptions' => PackageInclusion::statusOptions(),
            'defaults' => [
                'tour_package_id' => $request->input('tour_package_id', ''),
                'type' => PackageInclusion::TYPE_INCLUSION,
                'title' => '',
                'description' => '',
                'status' => PackageInclusion::STATUS_ACTIVE,
                'sort_order' => 0,
            ],
        ]);
    }

    public function store(StorePackageInclusionRequest $request): RedirectResponse
    {
        abort_unless($request->user()->can('create package inclusions'), 403);

        $validated = $request->validated();

        PackageInclusion::create([
            'tour_package_id' => $validated['tour_package_id'],
            'type' => $validated['type'],
            'title' => $validated['title'],
            'description' => $validated['description'] ?? null,
            'status' => $validated['status'],
            'sort_order' => $validated['sort_order'] ?? 0,
        ]);

        return redirect()
            ->route('admin.package-inclusions.index')
            ->with('success', 'Package item created successfully.');
    }

    public function show(Request $request, PackageInclusion $packageInclusion): RedirectResponse
    {
        abort_unless($request->user()->can('view package inclusions'), 403);

        return redirect()->route('admin.package-inclusions.edit', $packageInclusion);
    }

    public function edit(Request $request, PackageInclusion $packageInclusion): Response
    {
        abort_unless($request->user()->can('edit package inclusions'), 403);

        $packageInclusion->load([
            'tourPackage:id,uuid,title',
        ]);

        return Inertia::render('Admin/PackageInclusions/Edit', [
            'packageInclusion' => $packageInclusion,
            'packages' => $this->packageOptions(),
            'typeOptions' => PackageInclusion::typeOptions(),
            'statusOptions' => PackageInclusion::statusOptions(),
        ]);
    }

    public function update(
        UpdatePackageInclusionRequest $request,
        PackageInclusion $packageInclusion
    ): RedirectResponse {
        abort_unless($request->user()->can('edit package inclusions'), 403);

        $validated = $request->validated();

        $packageInclusion->update([
            'tour_package_id' => $validated['tour_package_id'],
            'type' => $validated['type'],
            'title' => $validated['title'],
            'description' => $validated['description'] ?? null,
            'status' => $validated['status'],
            'sort_order' => $validated['sort_order'] ?? 0,
        ]);

        return redirect()
            ->route('admin.package-inclusions.index')
            ->with('success', 'Package item updated successfully.');
    }

    public function destroy(Request $request, PackageInclusion $packageInclusion): RedirectResponse
    {
        abort_unless($request->user()->can('delete package inclusions'), 403);

        $packageInclusion->delete();

        return redirect()
            ->route('admin.package-inclusions.index')
            ->with('success', 'Package item deleted successfully.');
    }

    private function packageOptions()
    {
        return TourPackage::query()
            ->select('id', 'uuid', 'title')
            ->orderBy('title')
            ->get();
    }
}
