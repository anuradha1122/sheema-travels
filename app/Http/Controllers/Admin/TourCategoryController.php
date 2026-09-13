<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreTourCategoryRequest;
use App\Http\Requests\Admin\UpdateTourCategoryRequest;
use App\Models\TourCategory;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class TourCategoryController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view tour categories'), 403);

        $filters = $request->only([
            'search',
            'status',
        ]);

        $tourCategories = TourCategory::query()
            ->when($filters['search'] ?? null, function ($query, string $search) {
                $query->where(function ($subQuery) use ($search) {
                    $subQuery
                        ->where('name', 'like', "%{$search}%")
                        ->orWhere('slug', 'like', "%{$search}%")
                        ->orWhere('description', 'like', "%{$search}%");
                });
            })
            ->when($filters['status'] ?? null, function ($query, string $status) {
                $query->where('status', $status);
            })
            ->orderBy('sort_order')
            ->orderBy('name')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Admin/TourCategories/Index', [
            'tourCategories' => $tourCategories,
            'filters' => $filters,
            'statusOptions' => TourCategory::statusOptions(),
        ]);
    }

    public function create(Request $request): Response
    {
        abort_unless($request->user()->can('create tour categories'), 403);

        return Inertia::render('Admin/TourCategories/Create', [
            'statusOptions' => TourCategory::statusOptions(),
            'defaults' => [
                'status' => TourCategory::STATUS_ACTIVE,
                'sort_order' => 0,
            ],
        ]);
    }

    public function store(StoreTourCategoryRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        $validated['slug'] = $this->uniqueSlug($validated['slug'] ?: $validated['name']);
        $validated['sort_order'] = $validated['sort_order'] ?? 0;
        $validated['created_by'] = $request->user()->id;
        $validated['updated_by'] = $request->user()->id;

        TourCategory::create($validated);

        return redirect()
            ->route('admin.tour-categories.index')
            ->with('success', 'Tour category created successfully.');
    }

    public function edit(Request $request, TourCategory $tourCategory): Response
    {
        abort_unless($request->user()->can('edit tour categories'), 403);

        return Inertia::render('Admin/TourCategories/Edit', [
            'tourCategory' => $tourCategory,
            'statusOptions' => TourCategory::statusOptions(),
        ]);
    }

    public function update(UpdateTourCategoryRequest $request, TourCategory $tourCategory): RedirectResponse
    {
        $validated = $request->validated();

        $validated['slug'] = $this->uniqueSlug(
            $validated['slug'] ?: $validated['name'],
            $tourCategory->id
        );

        $validated['sort_order'] = $validated['sort_order'] ?? 0;
        $validated['updated_by'] = $request->user()->id;

        $tourCategory->update($validated);

        return redirect()
            ->route('admin.tour-categories.index')
            ->with('success', 'Tour category updated successfully.');
    }

    public function destroy(Request $request, TourCategory $tourCategory): RedirectResponse
    {
        abort_unless($request->user()->can('delete tour categories'), 403);

        $tourCategory->delete();

        return redirect()
            ->route('admin.tour-categories.index')
            ->with('success', 'Tour category deleted successfully.');
    }

    private function uniqueSlug(string $value, ?int $ignoreId = null): string
    {
        $baseSlug = Str::slug($value);
        $slug = $baseSlug;
        $counter = 1;

        while (
            TourCategory::query()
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
