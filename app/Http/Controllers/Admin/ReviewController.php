<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreReviewRequest;
use App\Http\Requests\Admin\UpdateReviewRequest;
use App\Models\Review;
use App\Models\TourPackage;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class ReviewController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view reviews'), 403);

        $filters = [
            'search' => $request->string('search')->toString(),
            'status' => $request->string('status')->toString(),
            'tour_package_id' => $request->input('tour_package_id'),
            'is_featured' => $request->input('is_featured'),
        ];

        $reviews = Review::query()
            ->with([
                'tourPackage:id,uuid,title,slug',
            ])
            ->when($filters['search'], function ($query, string $search) {
                $query->where(function ($searchQuery) use ($search) {
                    $searchQuery
                        ->where('customer_name', 'like', "%{$search}%")
                        ->orWhere('country', 'like', "%{$search}%")
                        ->orWhere('review_text', 'like', "%{$search}%");
                });
            })
            ->when($filters['status'], function ($query, string $status) {
                $query->where('status', $status);
            })
            ->when($filters['tour_package_id'], function ($query, $tourPackageId) {
                $query->where('tour_package_id', $tourPackageId);
            })
            ->when($filters['is_featured'] !== null && $filters['is_featured'] !== '', function ($query) use ($filters) {
                $query->where('is_featured', (bool) $filters['is_featured']);
            })
            ->ordered()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Admin/Reviews/Index', [
            'reviews' => $reviews,
            'filters' => $filters,
            'statusOptions' => Review::statusOptions(),
            'packages' => $this->packageOptions(),
        ]);
    }

    public function create(Request $request): Response
    {
        abort_unless($request->user()->can('create reviews'), 403);

        return Inertia::render('Admin/Reviews/Create', [
            'statusOptions' => Review::statusOptions(),
            'packages' => $this->packageOptions(),
            'defaults' => [
                'status' => Review::STATUS_ACTIVE,
                'rating' => 5,
                'is_featured' => false,
                'sort_order' => 0,
            ],
        ]);
    }

    public function store(StoreReviewRequest $request): RedirectResponse
    {
        abort_unless($request->user()->can('create reviews'), 403);

        $validated = $request->validated();

        $imagePath = null;

        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('reviews', 'public');
        }

        Review::create([
            'tour_package_id' => $validated['tour_package_id'] ?? null,
            'customer_name' => $validated['customer_name'],
            'country' => $validated['country'] ?? null,
            'rating' => $validated['rating'],
            'review_text' => $validated['review_text'],
            'image' => $imagePath,
            'status' => $validated['status'],
            'is_featured' => $request->boolean('is_featured'),
            'sort_order' => $validated['sort_order'] ?? 0,
            'created_by' => $request->user()->id,
        ]);

        return redirect()
            ->route('admin.reviews.index')
            ->with('success', 'Review created successfully.');
    }

    public function show(Request $request, Review $review): RedirectResponse
    {
        abort_unless($request->user()->can('view reviews'), 403);

        return redirect()->route('admin.reviews.edit', $review);
    }

    public function edit(Request $request, Review $review): Response
    {
        abort_unless($request->user()->can('edit reviews'), 403);

        $review->load([
            'tourPackage:id,uuid,title,slug',
            'createdBy:id,name,email',
            'updatedBy:id,name,email',
        ]);

        return Inertia::render('Admin/Reviews/Edit', [
            'review' => $review,
            'statusOptions' => Review::statusOptions(),
            'packages' => $this->packageOptions(),
        ]);
    }

    public function update(UpdateReviewRequest $request, Review $review): RedirectResponse
    {
        abort_unless($request->user()->can('edit reviews'), 403);

        $validated = $request->validated();

        $imagePath = $review->image;

        if ($request->boolean('remove_image') && $imagePath) {
            Storage::disk('public')->delete($imagePath);
            $imagePath = null;
        }

        if ($request->hasFile('image')) {
            if ($imagePath) {
                Storage::disk('public')->delete($imagePath);
            }

            $imagePath = $request->file('image')->store('reviews', 'public');
        }

        $review->update([
            'tour_package_id' => $validated['tour_package_id'] ?? null,
            'customer_name' => $validated['customer_name'],
            'country' => $validated['country'] ?? null,
            'rating' => $validated['rating'],
            'review_text' => $validated['review_text'],
            'image' => $imagePath,
            'status' => $validated['status'],
            'is_featured' => $request->boolean('is_featured'),
            'sort_order' => $validated['sort_order'] ?? 0,
            'updated_by' => $request->user()->id,
        ]);

        return redirect()
            ->route('admin.reviews.index')
            ->with('success', 'Review updated successfully.');
    }

    public function destroy(Request $request, Review $review): RedirectResponse
    {
        abort_unless($request->user()->can('delete reviews'), 403);

        $review->delete();

        return redirect()
            ->route('admin.reviews.index')
            ->with('success', 'Review deleted successfully.');
    }

    private function packageOptions(): Collection
    {
        return TourPackage::query()
            ->orderBy('title')
            ->get(['id', 'uuid', 'title', 'slug']);
    }
}
