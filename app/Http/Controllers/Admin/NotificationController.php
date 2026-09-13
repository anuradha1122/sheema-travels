<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Services\Notifications\AdminNotificationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Notifications\DatabaseNotification;
use Inertia\Inertia;
use Inertia\Response;

class NotificationController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view admin notifications'), 403);

        $validated = $request->validate([
            'read_status' => ['nullable', 'string', 'in:all,read,unread'],
            'category' => ['nullable', 'string', 'max:100'],
            'priority' => ['nullable', 'string', 'max:100'],
            'search' => ['nullable', 'string', 'max:255'],
        ]);

        $filters = [
            'read_status' => $validated['read_status'] ?? 'all',
            'category' => $validated['category'] ?? '',
            'priority' => $validated['priority'] ?? '',
            'search' => $validated['search'] ?? '',
        ];

        $notifications = $request->user()
            ->notifications()
            ->when($filters['read_status'] === 'read', fn ($query) => $query->whereNotNull('read_at'))
            ->when($filters['read_status'] === 'unread', fn ($query) => $query->whereNull('read_at'))
            ->when($filters['category'], fn ($query, $category) => $query->where('data->category', $category))
            ->when($filters['priority'], fn ($query, $priority) => $query->where('data->priority', $priority))
            ->when($filters['search'], function ($query, string $search) {
                $query->where(function ($query) use ($search) {
                    $query->where('data->title', 'like', "%{$search}%")
                        ->orWhere('data->message', 'like', "%{$search}%");
                });
            })
            ->latest()
            ->paginate(20)
            ->withQueryString()
            ->through(fn (DatabaseNotification $notification) => $this->formatNotification($notification));

        return Inertia::render('Admin/Notifications/Index', [
            'notifications' => $notifications,
            'filters' => $filters,
            'categories' => AdminNotificationService::categories(),
            'priorities' => AdminNotificationService::priorities(),
            'counts' => [
                'total' => $request->user()->notifications()->count(),
                'unread' => $request->user()->unreadNotifications()->count(),
                'read' => $request->user()->readNotifications()->count(),
            ],
        ]);
    }

    public function markAsRead(Request $request, DatabaseNotification $notification): RedirectResponse
    {
        abort_unless($request->user()->can('manage admin notifications'), 403);

        abort_unless($notification->notifiable_id === $request->user()->id, 403);

        $notification->markAsRead();

        return redirect()
            ->back()
            ->with('success', 'Notification marked as read.');
    }

    public function markAllAsRead(Request $request): RedirectResponse
    {
        abort_unless($request->user()->can('manage admin notifications'), 403);

        $request->user()
            ->unreadNotifications()
            ->update(['read_at' => now()]);

        return redirect()
            ->back()
            ->with('success', 'All notifications marked as read.');
    }

    public function destroy(Request $request, DatabaseNotification $notification): RedirectResponse
    {
        abort_unless($request->user()->can('manage admin notifications'), 403);

        abort_unless($notification->notifiable_id === $request->user()->id, 403);

        $notification->delete();

        return redirect()
            ->back()
            ->with('success', 'Notification deleted.');
    }

    private function formatNotification(DatabaseNotification $notification): array
    {
        $data = $notification->data ?? [];

        return [
            'id' => $notification->id,
            'type' => $notification->type,
            'category' => $data['category'] ?? 'system',
            'priority' => $data['priority'] ?? 'normal',
            'title' => $data['title'] ?? 'Notification',
            'message' => $data['message'] ?? '',
            'action_url' => $data['action_url'] ?? null,
            'action_label' => $data['action_label'] ?? 'Open',
            'related_type' => $data['related_type'] ?? null,
            'related_id' => $data['related_id'] ?? null,
            'related_uuid' => $data['related_uuid'] ?? null,
            'read_at' => optional($notification->read_at)->format('Y-m-d H:i'),
            'is_read' => ! is_null($notification->read_at),
            'created_at' => optional($notification->created_at)->format('Y-m-d H:i'),
            'created_at_human' => optional($notification->created_at)->diffForHumans(),
            'mark_read_url' => route('admin.notifications.mark-read', $notification->id),
            'delete_url' => route('admin.notifications.destroy', $notification->id),
        ];
    }
}
