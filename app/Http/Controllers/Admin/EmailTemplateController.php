<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreEmailTemplateRequest;
use App\Http\Requests\Admin\UpdateEmailTemplateRequest;
use App\Models\EmailTemplate;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class EmailTemplateController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view email templates'), 403);

        $validated = $request->validate([
            'search' => ['nullable', 'string', 'max:255'],
            'template_type' => ['nullable', 'string', 'max:100'],
            'status' => ['nullable', 'string', 'max:100'],
        ]);

        $filters = [
            'search' => $validated['search'] ?? '',
            'template_type' => $validated['template_type'] ?? '',
            'status' => $validated['status'] ?? '',
        ];

        $templates = EmailTemplate::query()
            ->with(['createdBy'])
            ->search($filters['search'])
            ->type($filters['template_type'])
            ->status($filters['status'])
            ->orderBy('sort_order')
            ->latest()
            ->paginate(15)
            ->withQueryString()
            ->through(fn (EmailTemplate $template) => $this->formatTemplate($template));

        return Inertia::render('Admin/EmailTemplates/Index', [
            'templates' => $templates,
            'filters' => $filters,
            'types' => EmailTemplate::types(),
            'statuses' => EmailTemplate::statuses(),
            'can' => [
                'create' => $request->user()->can('create email templates'),
                'edit' => $request->user()->can('edit email templates'),
                'delete' => $request->user()->can('delete email templates'),
            ],
        ]);
    }

    public function create(Request $request): Response
    {
        abort_unless($request->user()->can('create email templates'), 403);

        return Inertia::render('Admin/EmailTemplates/Create', [
            'types' => EmailTemplate::types(),
            'statuses' => EmailTemplate::statuses(),
            'placeholders' => EmailTemplate::placeholders(),
            'defaults' => [
                'template_type' => EmailTemplate::TYPE_GENERAL,
                'status' => EmailTemplate::STATUS_ACTIVE,
                'is_default' => false,
                'sort_order' => 0,
            ],
        ]);
    }

    public function store(StoreEmailTemplateRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        $validated['slug'] = $this->uniqueSlug(
            $validated['slug'] ?? $validated['title']
        );

        $validated['created_by'] = $request->user()->id;
        $validated['updated_by'] = $request->user()->id;

        if ($validated['is_default'] ?? false) {
            $this->clearOtherDefaults($validated['template_type']);
        }

        EmailTemplate::query()->create($validated);

        return redirect()
            ->route('admin.email-templates.index')
            ->with('success', 'Email template created successfully.');
    }

    public function edit(Request $request, EmailTemplate $emailTemplate): Response
    {
        abort_unless($request->user()->can('edit email templates'), 403);

        return Inertia::render('Admin/EmailTemplates/Edit', [
            'template' => $this->formatTemplate($emailTemplate),
            'types' => EmailTemplate::types(),
            'statuses' => EmailTemplate::statuses(),
            'placeholders' => EmailTemplate::placeholders(),
        ]);
    }

    public function update(UpdateEmailTemplateRequest $request, EmailTemplate $emailTemplate): RedirectResponse
    {
        $validated = $request->validated();

        $validated['slug'] = $validated['slug']
            ? $this->uniqueSlug($validated['slug'], $emailTemplate->id)
            : $this->uniqueSlug($validated['title'], $emailTemplate->id);

        $validated['updated_by'] = $request->user()->id;

        if ($validated['is_default'] ?? false) {
            $this->clearOtherDefaults($validated['template_type'], $emailTemplate->id);
        }

        $emailTemplate->update($validated);

        return redirect()
            ->route('admin.email-templates.index')
            ->with('success', 'Email template updated successfully.');
    }

    public function destroy(Request $request, EmailTemplate $emailTemplate): RedirectResponse
    {
        abort_unless($request->user()->can('delete email templates'), 403);

        $emailTemplate->delete();

        return redirect()
            ->route('admin.email-templates.index')
            ->with('success', 'Email template deleted successfully.');
    }

    private function formatTemplate(EmailTemplate $template): array
    {
        return [
            'id' => $template->id,
            'uuid' => $template->uuid,
            'title' => $template->title,
            'slug' => $template->slug,
            'template_type' => $template->template_type,
            'template_type_label' => EmailTemplate::types()[$template->template_type] ?? $template->template_type,
            'subject' => $template->subject,
            'body' => $template->body,
            'status' => $template->status,
            'status_label' => EmailTemplate::statuses()[$template->status] ?? $template->status,
            'is_default' => $template->is_default,
            'sort_order' => $template->sort_order,
            'created_by' => $template->createdBy?->name,
            'created_at' => optional($template->created_at)->format('Y-m-d'),
            'edit_url' => route('admin.email-templates.edit', $template->uuid),
        ];
    }

    private function uniqueSlug(string $value, ?int $ignoreId = null): string
    {
        $baseSlug = Str::slug($value);
        $slug = $baseSlug;
        $counter = 1;

        while (
            EmailTemplate::query()
                ->where('slug', $slug)
                ->when($ignoreId, fn ($query) => $query->where('id', '!=', $ignoreId))
                ->exists()
        ) {
            $slug = "{$baseSlug}-{$counter}";
            $counter++;
        }

        return $slug;
    }

    private function clearOtherDefaults(string $templateType, ?int $ignoreId = null): void
    {
        EmailTemplate::query()
            ->where('template_type', $templateType)
            ->when($ignoreId, fn ($query) => $query->where('id', '!=', $ignoreId))
            ->update(['is_default' => false]);
    }
}
