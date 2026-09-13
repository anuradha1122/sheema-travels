<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateContactMessageRequest;
use App\Models\ContactMessage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ContactMessageController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view contact messages'), 403);

        $filters = [
            'search' => $request->string('search')->toString(),
            'status' => $request->string('status')->toString(),
        ];

        $contactMessages = ContactMessage::query()
            ->when($filters['search'], function ($query, string $search) {
                $query->where(function ($searchQuery) use ($search) {
                    $searchQuery
                        ->where('name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%")
                        ->orWhere('phone', 'like', "%{$search}%")
                        ->orWhere('country', 'like', "%{$search}%")
                        ->orWhere('subject', 'like', "%{$search}%")
                        ->orWhere('message', 'like', "%{$search}%");
                });
            })
            ->when($filters['status'], fn ($query, string $status) => $query->where('status', $status))
            ->latestFirst()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Admin/ContactMessages/Index', [
            'contactMessages' => $contactMessages,
            'filters' => $filters,
            'statusOptions' => ContactMessage::statusOptions(),
        ]);
    }

    public function show(Request $request, ContactMessage $contactMessage): RedirectResponse
    {
        abort_unless($request->user()->can('view contact messages'), 403);

        return redirect()->route('admin.contact-messages.edit', $contactMessage);
    }

    public function edit(Request $request, ContactMessage $contactMessage): Response
    {
        abort_unless($request->user()->can('edit contact messages'), 403);

        if ($contactMessage->status === ContactMessage::STATUS_NEW) {
            $contactMessage->update([
                'status' => ContactMessage::STATUS_READ,
                'read_at' => now(),
                'updated_by' => $request->user()->id,
            ]);
        }

        $contactMessage->load([
            'createdBy:id,name,email',
            'updatedBy:id,name,email',
        ]);

        return Inertia::render('Admin/ContactMessages/Edit', [
            'contactMessage' => $contactMessage,
            'statusOptions' => ContactMessage::statusOptions(),
        ]);
    }

    public function update(UpdateContactMessageRequest $request, ContactMessage $contactMessage): RedirectResponse
    {
        abort_unless($request->user()->can('edit contact messages'), 403);

        $validated = $request->validated();

        $oldStatus = $contactMessage->status;
        $newStatus = $validated['status'];

        $timestampUpdates = $this->statusTimestampUpdates($oldStatus, $newStatus);

        $contactMessage->update([
            'name' => $validated['name'],
            'email' => $validated['email'] ?? null,
            'phone' => $validated['phone'] ?? null,
            'country' => $validated['country'] ?? null,
            'subject' => $validated['subject'],
            'message' => $validated['message'],
            'status' => $newStatus,
            'admin_note' => $validated['admin_note'] ?? null,
            'updated_by' => $request->user()->id,
            ...$timestampUpdates,
        ]);

        return redirect()
            ->route('admin.contact-messages.index')
            ->with('success', 'Contact message updated successfully.');
    }

    public function destroy(Request $request, ContactMessage $contactMessage): RedirectResponse
    {
        abort_unless($request->user()->can('delete contact messages'), 403);

        $contactMessage->delete();

        return redirect()
            ->route('admin.contact-messages.index')
            ->with('success', 'Contact message deleted successfully.');
    }

    private function statusTimestampUpdates(string $oldStatus, string $newStatus): array
    {
        if ($oldStatus === $newStatus) {
            return [];
        }

        return match ($newStatus) {
            ContactMessage::STATUS_READ => ['read_at' => now()],
            ContactMessage::STATUS_REPLIED => ['replied_at' => now()],
            ContactMessage::STATUS_ARCHIVED => ['archived_at' => now()],
            default => [],
        };
    }
}
