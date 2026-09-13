<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreBlogPostRequest;
use App\Http\Requests\Admin\UpdateBlogPostRequest;
use App\Models\BlogPost;
use App\Models\TourPackage;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class BlogPostController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view blogs'), 403);

        $filters = [
            'search' => $request->string('search')->toString(),
            'status' => $request->string('status')->toString(),
            'category' => $request->string('category')->toString(),
            'tour_package_id' => $request->input('tour_package_id'),
            'is_featured' => $request->input('is_featured'),
        ];

        $blogPosts = BlogPost::query()
            ->with(['tourPackage:id,uuid,title,slug'])
            ->when($filters['search'], function ($query, string $search) {
                $query->where(function ($searchQuery) use ($search) {
                    $searchQuery
                        ->where('title', 'like', "%{$search}%")
                        ->orWhere('slug', 'like', "%{$search}%")
                        ->orWhere('excerpt', 'like', "%{$search}%")
                        ->orWhere('content', 'like', "%{$search}%")
                        ->orWhere('category', 'like', "%{$search}%")
                        ->orWhere('tags', 'like', "%{$search}%")
                        ->orWhere('author_name', 'like', "%{$search}%");
                });
            })
            ->when($filters['status'], fn ($query, string $status) => $query->where('status', $status))
            ->when($filters['category'], fn ($query, string $category) => $query->where('category', $category))
            ->when($filters['tour_package_id'], fn ($query, $packageId) => $query->where('tour_package_id', $packageId))
            ->when($filters['is_featured'] !== null && $filters['is_featured'] !== '', function ($query) use ($filters) {
                $query->where('is_featured', (bool) $filters['is_featured']);
            })
            ->ordered()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Admin/Blogs/Index', [
            'blogPosts' => $blogPosts,
            'filters' => $filters,
            'statusOptions' => BlogPost::statusOptions(),
            'packages' => $this->packageOptions(),
            'categories' => $this->categoryOptions(),
        ]);
    }

    public function create(Request $request): Response
    {
        abort_unless($request->user()->can('create blogs'), 403);

        return Inertia::render('Admin/Blogs/Create', [
            'statusOptions' => BlogPost::statusOptions(),
            'packages' => $this->packageOptions(),
            'defaults' => [
                'status' => BlogPost::STATUS_DRAFT,
                'is_featured' => false,
                'sort_order' => 0,
                'author_name' => $request->user()->name,
                'published_at' => now()->format('Y-m-d\TH:i'),
            ],
        ]);
    }

    public function store(StoreBlogPostRequest $request): RedirectResponse
    {
        abort_unless($request->user()->can('create blogs'), 403);

        $validated = $request->validated();

        $featuredImage = null;

        if ($request->hasFile('featured_image')) {
            $featuredImage = $request->file('featured_image')->store('blog-posts', 'public');
        }

        BlogPost::create([
            'tour_package_id' => $validated['tour_package_id'] ?? null,
            'title' => $validated['title'],
            'slug' => $this->uniqueSlug($validated['slug'] ?? $validated['title']),
            'excerpt' => $validated['excerpt'] ?? null,
            'content' => $validated['content'],
            'featured_image' => $featuredImage,
            'category' => $validated['category'] ?? null,
            'tags' => $validated['tags'] ?? null,
            'author_name' => $validated['author_name'] ?? $request->user()->name,
            'status' => $validated['status'],
            'is_featured' => $request->boolean('is_featured'),
            'published_at' => $validated['published_at'] ?? null,
            'sort_order' => $validated['sort_order'] ?? 0,
            'meta_title' => $validated['meta_title'] ?? null,
            'meta_description' => $validated['meta_description'] ?? null,
            'created_by' => $request->user()->id,
        ]);

        return redirect()
            ->route('admin.blogs.index')
            ->with('success', 'Blog article created successfully.');
    }

    public function show(Request $request, BlogPost $blogPost): RedirectResponse
    {
        abort_unless($request->user()->can('view blogs'), 403);

        return redirect()->route('admin.blogs.edit', $blogPost);
    }

    public function edit(Request $request, BlogPost $blogPost): Response
    {
        abort_unless($request->user()->can('edit blogs'), 403);

        $blogPost->load([
            'tourPackage:id,uuid,title,slug',
            'createdBy:id,name,email',
            'updatedBy:id,name,email',
        ]);

        return Inertia::render('Admin/Blogs/Edit', [
            'blogPost' => $blogPost,
            'statusOptions' => BlogPost::statusOptions(),
            'packages' => $this->packageOptions(),
        ]);
    }

    public function update(UpdateBlogPostRequest $request, BlogPost $blogPost): RedirectResponse
    {
        abort_unless($request->user()->can('edit blogs'), 403);

        $validated = $request->validated();

        $featuredImage = $blogPost->featured_image;

        if ($request->boolean('remove_featured_image') && $featuredImage) {
            Storage::disk('public')->delete($featuredImage);
            $featuredImage = null;
        }

        if ($request->hasFile('featured_image')) {
            if ($featuredImage) {
                Storage::disk('public')->delete($featuredImage);
            }

            $featuredImage = $request->file('featured_image')->store('blog-posts', 'public');
        }

        $blogPost->update([
            'tour_package_id' => $validated['tour_package_id'] ?? null,
            'title' => $validated['title'],
            'slug' => $this->uniqueSlug($validated['slug'] ?? $validated['title'], $blogPost->id),
            'excerpt' => $validated['excerpt'] ?? null,
            'content' => $validated['content'],
            'featured_image' => $featuredImage,
            'category' => $validated['category'] ?? null,
            'tags' => $validated['tags'] ?? null,
            'author_name' => $validated['author_name'] ?? null,
            'status' => $validated['status'],
            'is_featured' => $request->boolean('is_featured'),
            'published_at' => $validated['published_at'] ?? null,
            'sort_order' => $validated['sort_order'] ?? 0,
            'meta_title' => $validated['meta_title'] ?? null,
            'meta_description' => $validated['meta_description'] ?? null,
            'updated_by' => $request->user()->id,
        ]);

        return redirect()
            ->route('admin.blogs.index')
            ->with('success', 'Blog article updated successfully.');
    }

    public function destroy(Request $request, BlogPost $blogPost): RedirectResponse
    {
        abort_unless($request->user()->can('delete blogs'), 403);

        $blogPost->delete();

        return redirect()
            ->route('admin.blogs.index')
            ->with('success', 'Blog article deleted successfully.');
    }

    private function packageOptions(): Collection
    {
        return TourPackage::query()
            ->orderBy('title')
            ->get(['id', 'uuid', 'title', 'slug']);
    }

    private function categoryOptions(): array
    {
        return BlogPost::query()
            ->whereNotNull('category')
            ->distinct()
            ->orderBy('category')
            ->pluck('category')
            ->values()
            ->all();
    }

    private function uniqueSlug(string $value, ?int $ignoreId = null): string
    {
        $baseSlug = Str::slug($value) ?: Str::random(8);
        $slug = $baseSlug;
        $counter = 2;

        while (
            BlogPost::query()
                ->where('slug', $slug)
                ->when($ignoreId, fn ($query) => $query->whereKeyNot($ignoreId))
                ->withTrashed()
                ->exists()
        ) {
            $slug = "{$baseSlug}-{$counter}";
            $counter++;
        }

        return $slug;
    }
}
