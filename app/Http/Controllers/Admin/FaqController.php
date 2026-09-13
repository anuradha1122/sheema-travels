<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreFaqRequest;
use App\Http\Requests\Admin\UpdateFaqRequest;
use App\Models\Faq;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class FaqController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view faqs'), 403);

        $filters = [
            'search' => $request->string('search')->toString(),
            'status' => $request->string('status')->toString(),
            'category' => $request->string('category')->toString(),
            'is_featured' => $request->input('is_featured'),
        ];

        $faqs = Faq::query()
            ->when($filters['search'], function ($query, string $search) {
                $query->where(function ($searchQuery) use ($search) {
                    $searchQuery
                        ->where('question', 'like', "%{$search}%")
                        ->orWhere('answer', 'like', "%{$search}%")
                        ->orWhere('category', 'like', "%{$search}%");
                });
            })
            ->when($filters['status'], fn ($query, string $status) => $query->where('status', $status))
            ->when($filters['category'], fn ($query, string $category) => $query->where('category', $category))
            ->when($filters['is_featured'] !== null && $filters['is_featured'] !== '', function ($query) use ($filters) {
                $query->where('is_featured', (bool) $filters['is_featured']);
            })
            ->ordered()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Admin/Faqs/Index', [
            'faqs' => $faqs,
            'filters' => $filters,
            'statusOptions' => Faq::statusOptions(),
            'categories' => $this->categoryOptions(),
        ]);
    }

    public function create(Request $request): Response
    {
        abort_unless($request->user()->can('create faqs'), 403);

        return Inertia::render('Admin/Faqs/Create', [
            'statusOptions' => Faq::statusOptions(),
            'defaults' => [
                'status' => Faq::STATUS_ACTIVE,
                'is_featured' => false,
                'sort_order' => 0,
            ],
        ]);
    }

    public function store(StoreFaqRequest $request): RedirectResponse
    {
        abort_unless($request->user()->can('create faqs'), 403);

        $validated = $request->validated();

        Faq::query()->create([
            'question' => $validated['question'],
            'answer' => $validated['answer'],
            'category' => $validated['category'] ?? null,
            'status' => $validated['status'],
            'is_featured' => $request->boolean('is_featured'),
            'sort_order' => $validated['sort_order'] ?? 0,
            'created_by' => $request->user()->id,
        ]);

        return redirect()
            ->route('admin.faqs.index')
            ->with('success', 'FAQ created successfully.');
    }

    public function show(Request $request, Faq $faq): RedirectResponse
    {
        abort_unless($request->user()->can('view faqs'), 403);

        return redirect()->route('admin.faqs.edit', $faq);
    }

    public function edit(Request $request, Faq $faq): Response
    {
        abort_unless($request->user()->can('edit faqs'), 403);

        $faq->load([
            'createdBy:id,name,email',
            'updatedBy:id,name,email',
        ]);

        return Inertia::render('Admin/Faqs/Edit', [
            'faq' => $faq,
            'statusOptions' => Faq::statusOptions(),
        ]);
    }

    public function update(UpdateFaqRequest $request, Faq $faq): RedirectResponse
    {
        abort_unless($request->user()->can('edit faqs'), 403);

        $validated = $request->validated();

        $faq->update([
            'question' => $validated['question'],
            'answer' => $validated['answer'],
            'category' => $validated['category'] ?? null,
            'status' => $validated['status'],
            'is_featured' => $request->boolean('is_featured'),
            'sort_order' => $validated['sort_order'] ?? 0,
            'updated_by' => $request->user()->id,
        ]);

        return redirect()
            ->route('admin.faqs.index')
            ->with('success', 'FAQ updated successfully.');
    }

    public function destroy(Request $request, Faq $faq): RedirectResponse
    {
        abort_unless($request->user()->can('delete faqs'), 403);

        $faq->delete();

        return redirect()
            ->route('admin.faqs.index')
            ->with('success', 'FAQ deleted successfully.');
    }

    private function categoryOptions(): array
    {
        return Faq::query()
            ->whereNotNull('category')
            ->distinct()
            ->orderBy('category')
            ->pluck('category')
            ->values()
            ->all();
    }
}
