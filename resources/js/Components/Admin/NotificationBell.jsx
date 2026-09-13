import { Link, router, usePage } from '@inertiajs/react';
import {
    Bell,
    CheckCheck,
    ExternalLink,
} from 'lucide-react';
import { useState } from 'react';

export default function NotificationBell() {
    const { props } = usePage();
    const notifications = props.notifications || {};
    const recent = notifications.recent || [];
    const unreadCount = notifications.unread_count || 0;

    const [open, setOpen] = useState(false);

    const markAllAsRead = () => {
        router.patch(route('admin.notifications.mark-all-read'), {}, {
            preserveScroll: true,
            onSuccess: () => setOpen(false),
        });
    };

    return (
        <div className="relative">
            <button
                type="button"
                onClick={() => setOpen(!open)}
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 shadow-sm transition hover:bg-gray-50"
            >
                <Bell className="h-5 w-5" />

                {unreadCount > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-xs font-bold text-white">
                        {unreadCount > 99 ? '99+' : unreadCount}
                    </span>
                )}
            </button>

            {open && (
                <div className="absolute right-0 z-50 mt-2 w-96 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
                    <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
                        <div>
                            <h3 className="text-sm font-semibold text-gray-900">
                                Notifications
                            </h3>
                            <p className="text-xs text-gray-500">
                                {unreadCount} unread
                            </p>
                        </div>

                        {unreadCount > 0 && (
                            <button
                                type="button"
                                onClick={markAllAsRead}
                                className="inline-flex items-center gap-1 rounded-lg bg-gray-100 px-2.5 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-200"
                            >
                                <CheckCheck className="h-3.5 w-3.5" />
                                Mark all
                            </button>
                        )}
                    </div>

                    <div className="max-h-96 overflow-y-auto">
                        {recent.length > 0 ? (
                            recent.map((item) => (
                                <div
                                    key={item.id}
                                    className={`border-b border-gray-100 px-4 py-3 ${
                                        item.is_read ? 'bg-white' : 'bg-indigo-50/50'
                                    }`}
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="min-w-0">
                                            <div className="flex items-center gap-2">
                                                <span className={`h-2.5 w-2.5 rounded-full ${priorityDot(item.priority)}`} />
                                                <p className="truncate text-sm font-semibold text-gray-900">
                                                    {item.title}
                                                </p>
                                            </div>

                                            <p className="mt-1 line-clamp-2 text-xs text-gray-600">
                                                {item.message}
                                            </p>

                                            <div className="mt-2 flex items-center gap-2 text-xs text-gray-400">
                                                <span>{formatLabel(item.category)}</span>
                                                <span>•</span>
                                                <span>{item.created_at_human}</span>
                                            </div>
                                        </div>

                                        {item.action_url && (
                                            <Link
                                                href={item.action_url}
                                                className="shrink-0 rounded-lg bg-gray-900 p-1.5 text-white hover:bg-gray-700"
                                            >
                                                <ExternalLink className="h-3.5 w-3.5" />
                                            </Link>
                                        )}
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="px-4 py-8 text-center text-sm text-gray-500">
                                No notifications. The system is suspiciously quiet.
                            </div>
                        )}
                    </div>

                    <div className="border-t border-gray-100 p-3">
                        <Link
                            href={route('admin.notifications.index')}
                            onClick={() => setOpen(false)}
                            className="block rounded-xl bg-gray-900 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-gray-700"
                        >
                            View all notifications
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
}

function priorityDot(priority) {
    const classes = {
        low: 'bg-gray-400',
        normal: 'bg-blue-500',
        high: 'bg-amber-500',
        urgent: 'bg-red-600',
    };

    return classes[priority] || 'bg-blue-500';
}

function formatLabel(value) {
    if (!value) return '-';

    return String(value).replaceAll('_', ' ');
}
