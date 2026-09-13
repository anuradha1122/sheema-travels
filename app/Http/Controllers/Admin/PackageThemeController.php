<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StorePackageThemeRequest;
use App\Http\Requests\Admin\UpdatePackageThemeRequest;
use App\Models\PackageTheme;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class PackageThemeController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view package themes'), 403);

        $filters = [
            'search' => $request->string('search')->toString(),
            'status' => $request->string('status')->toString(),
        ];

        $packageThemes = PackageTheme::query()
            ->withCount('tourPackages')
            ->when($filters['search'], function ($query, string $search) {
                $query->where(function ($searchQuery) use ($search) {
                    $searchQuery
                        ->where('name', 'like', "%{$search}%")
                        ->orWhere('slug', 'like', "%{$search}%")
                        ->orWhere('description', 'like', "%{$search}%");
                });
            })
            ->when($filters['status'], function ($query, string $status) {
                $query->where('status', $status);
            })
            ->orderBy('sort_order')
            ->orderBy('name')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Admin/PackageThemes/Index', [
            'packageThemes' => $packageThemes,
            'filters' => $filters,
            'statusOptions' => PackageTheme::statusOptions(),
        ]);
    }

    public function create(Request $request): Response
    {
        abort_unless($request->user()->can('create package themes'), 403);

        return Inertia::render('Admin/PackageThemes/Create', [
            'statusOptions' => PackageTheme::statusOptions(),
            'defaults' => [
                'name' => '',
                'slug' => '',
                'icon' => '',
                'image' => null,
                'description' => '',
                'status' => PackageTheme::STATUS_ACTIVE,
                'sort_order' => 0,
            ],
        ]);
    }

    public function store(StorePackageThemeRequest $request): RedirectResponse
    {
        abort_unless($request->user()->can('create package themes'), 403);

        $validated = $request->validated();

        $imagePath = null;

        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('package-themes', 'public');
        }

        PackageTheme::create([
            'name' => $validated['name'],
            'slug' => $validated['slug'] ?: Str::slug($validated['name']),
            'icon' => $validated['icon'] ?? null,
            'image' => $imagePath,
            'description' => $validated['description'] ?? null,
            'status' => $validated['status'],
            'sort_order' => $validated['sort_order'] ?? 0,
        ]);

        return redirect()
            ->route('admin.package-themes.index')
            ->with('success', 'Package theme created successfully.');
    }

    public function show(Request $request, PackageTheme $packageTheme): RedirectResponse
    {
        abort_unless($request->user()->can('view package themes'), 403);

        return redirect()->route('admin.package-themes.edit', $packageTheme);
    }

    public function edit(Request $request, PackageTheme $packageTheme): Response
    {
        abort_unless($request->user()->can('edit package themes'), 403);

        $packageTheme->loadCount('tourPackages');

        return Inertia::render('Admin/PackageThemes/Edit', [
            'packageTheme' => $packageTheme,
            'statusOptions' => PackageTheme::statusOptions(),
        ]);
    }

    public function update(
        UpdatePackageThemeRequest $request,
        PackageTheme $packageTheme
    ): RedirectResponse {
        abort_unless($request->user()->can('edit package themes'), 403);

        $validated = $request->validated();

        $imagePath = $packageTheme->image;

        if ($request->boolean('remove_image') && $packageTheme->image) {
            Storage::disk('public')->delete($packageTheme->image);
            $imagePath = null;
        }

        if ($request->hasFile('image')) {
            if ($packageTheme->image) {
                Storage::disk('public')->delete($packageTheme->image);
            }

            $imagePath = $request->file('image')->store('package-themes', 'public');
        }

        $packageTheme->update([
            'name' => $validated['name'],
            'slug' => $validated['slug'] ?: Str::slug($validated['name']),
            'icon' => $validated['icon'] ?? null,
            'image' => $imagePath,
            'description' => $validated['description'] ?? null,
            'status' => $validated['status'],
            'sort_order' => $validated['sort_order'] ?? 0,
        ]);

        return redirect()
            ->route('admin.package-themes.index')
            ->with('success', 'Package theme updated successfully.');
    }

    public function destroy(Request $request, PackageTheme $packageTheme): RedirectResponse
    {
        abort_unless($request->user()->can('delete package themes'), 403);

        $packageTheme->delete();

        return redirect()
            ->route('admin.package-themes.index')
            ->with('success', 'Package theme deleted successfully.');
    }
}
