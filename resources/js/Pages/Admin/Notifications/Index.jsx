import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    Bell,
    Check,
    CheckCheck,
    ExternalLink,
    RefreshCcw,
    Search,
    Trash2,
} from 'lucide-react';
import { useState } from 'react';

export default function Index({
    notifications = {},
    filters = {},
    categories = {},
    priorities = {},
    counts = {},
}) {
    const { props } = usePage();
    const user = props.auth?.user;

    const [form, setForm] = useState({
        read_status: filters.read_status || 'all',
        category: filters.category || '',
        priority: filters.priority || '',
        search: filters.search || '',
    });

    const submit = (event) => {
        event.preventDefault();

        router.get(route('admin.notifications.index'), form, {
            preserveScroll: true,
            preserveState: true,
            replace: true,
        });
    };

    const reset = () => {
        router.get(route('admin.notifications.index'), {}, {
            preserveScroll: true,
            replace: true,
        });
    };

    const markAsRead = (notification) => {
        router.patch(notification.mark_read_url, {}, {
            preserveScroll: true,
        });
    };

    const markAllAsRead = () => {
        router.patch(route('admin.notifications.mark-all-read'), {}, {
            preserveScroll: true,
        });
    };

    const destroy = (notification) => {
        if (!confirm('Delete this notification?')) {
            return;
        }

        router.delete(notification.delete_url, {
            preserveScroll: true,
        });
    };

    const cards = [
        {
            label: 'Total',
            value: counts.total || 0,
            color: 'from-slate-600 to-slate-900',
        },
        {
            label: 'Unread',
            value: counts.unread || 0,
            color: 'from-red-500 to-rose-600',
        },
        {
            label: 'Read',
            value: counts.read || 0,
            color: 'from-emerald-500 to-teal-600',
        },
    ];

    return (
        <AdminLayout
            user={user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Notification Center
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Track booking, payment, document, communication and system alerts.
                    </p>
                </div>
            }
        >
            <Head title="Notification Center" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-cyan-900 p-6 text-white shadow-xl">
                        <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-cyan-400/20 blur-3xl" />
                        <div className="absolute -bottom-20 left-10 h-52 w-52 rounded-full bg-indigo-400/20 blur-3xl" />

                        <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                            <div>
                                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/80">
                                    <Bell className="h-4 w-4" />
                                    Admin alerts
                                </div>

                                <h1 className="mt-4 text-2xl font-bold">
                                    Notification Center
                                </h1>

                                <p className="mt-2 max-w-2xl text-sm text-gray-200">
                                    A central place for every alert that previously hid inside separate pages
                                    like a tiny bureaucratic gremlin.
                                </p>
                            </div>

                            {(counts.unread || 0) > 0 && (
                                <button
                                    type="button"
                                    onClick={markAllAsRead}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-gray-100"
                                >
                                    <CheckCheck className="h-4 w-4" />
                                    Mark All as Read
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                        {cards.map((card) => (
                            <div
                                key={card.label}
                                className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
                            >
                                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${card.color}`} />
                                <p className="text-sm font-medium text-gray-500">
                                    {card.label}
                                </p>
                                <p className="mt-2 text-2xl font-bold text-gray-900">
                                    {card.value}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                        <form onSubmit={submit} className="grid gap-4 md:grid-cols-5">
                            <div className="md:col-span-2">
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Search
                                </label>
                                <input
                                    type="text"
                                    value={form.search}
                                    onChange={(event) => setForm({ ...form, search: event.target.value })}
                                    placeholder="Title or message"
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                />
                            </div>

                            <SelectField
                                label="Read Status"
                                value={form.read_status}
                                onChange={(value) => setForm({ ...form, read_status: value })}
                                options={{
                                    all: 'All',
                                    unread: 'Unread',
                                    read: 'Read',
                                }}
                            />

                            <SelectField
                                label="Category"
                                value={form.category}
                                onChange={(value) => setForm({ ...form, category: value })}
                                options={categories}
                                emptyLabel="All Categories"
                            />

                            <SelectField
                                label="Priority"
                                value={form.priority}
                                onChange={(value) => setForm({ ...form, priority: value })}
                                options={priorities}
                                emptyLabel="All Priorities"
                            />

                            <div className="flex gap-2 md:col-span-5">
                                <button
                                    type="submit"
                                    className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-700"
                                >
                                    <Search className="h-4 w-4" />
                                    Filter
                                </button>

                                <button
                                    type="button"
                                    onClick={reset}
                                    className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50"
                                >
                                    <RefreshCcw className="h-4 w-4" />
                                    Reset
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                        <div className="border-b border-gray-100 px-5 py-4">
                            <h3 className="text-base font-semibold text-gray-900">
                                Notifications
                            </h3>
                        </div>

                        <div className="divide-y divide-gray-100">
                            {notifications.data?.length > 0 ? (
                                notifications.data.map((notification) => (
                                    <div
                                        key={notification.id}
                                        className={`p-5 ${
                                            notification.is_read ? 'bg-white' : 'bg-indigo-50/40'
                                        }`}
                                    >
                                        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                                            <div className="min-w-0">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${categoryClass(notification.category)}`}>
                                                        {formatLabel(notification.category)}
                                                    </span>

                                                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${priorityClass(notification.priority)}`}>
                                                        {formatLabel(notification.priority)}
                                                    </span>

                                                    {!notification.is_read && (
                                                        <span className="rounded-full bg-indigo-600 px-2.5 py-1 text-xs font-semibold text-white">
                                                            Unread
                                                        </span>
                                                    )}
                                                </div>

                                                <h4 className="mt-3 text-base font-semibold text-gray-900">
                                                    {notification.title}
                                                </h4>

                                                <p className="mt-1 text-sm leading-6 text-gray-600">
                                                    {notification.message}
                                                </p>

                                                <p className="mt-2 text-xs text-gray-400">
                                                    {notification.created_at} • {notification.created_at_human}
                                                </p>
                                            </div>

                                            <div className="flex flex-wrap justify-end gap-2">
                                                {notification.action_url && (
                                                    <Link
                                                        href={notification.action_url}
                                                        className="inline-flex items-center gap-1.5 rounded-lg bg-gray-900 px-3 py-2 text-xs font-semibold text-white hover:bg-gray-700"
                                                    >
                                                        <ExternalLink className="h-3.5 w-3.5" />
                                                        {notification.action_label || 'Open'}
                                                    </Link>
                                                )}

                                                {!notification.is_read && (
                                                    <button
                                                        type="button"
                                                        onClick={() => markAsRead(notification)}
                                                        className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50"
                                                    >
                                                        <Check className="h-3.5 w-3.5" />
                                                        Mark Read
                                                    </button>
                                                )}

                                                <button
                                                    type="button"
                                                    onClick={() => destroy(notification)}
                                                    className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                                                >
                                                    <Trash2 className="h-3.5 w-3.5" />
                                                    Delete
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="px-5 py-12 text-center text-sm text-gray-500">
                                    No notifications found. Either everything is calm or the machines are plotting quietly.
                                </div>
                            )}
                        </div>

                        {notifications.links && (
                            <div className="flex flex-wrap gap-2 border-t border-gray-100 px-5 py-4">
                                {notifications.links.map((link, index) => (
                                    <Link
                                        key={index}
                                        href={link.url || '#'}
                                        preserveScroll
                                        className={`rounded-lg px-3 py-1.5 text-sm ${
                                            link.active
                                                ? 'bg-gray-900 text-white'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        } ${!link.url ? 'pointer-events-none opacity-50' : ''}`}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}

function SelectField({
    label,
    value,
    onChange,
    options = {},
    emptyLabel = null,
}) {
    return (
        <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
                {label}
            </label>
            <select
                value={value || ''}
                onChange={(event) => onChange(event.target.value)}
                className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            >
                {emptyLabel && <option value="">{emptyLabel}</option>}
                {Object.entries(options).map(([key, label]) => (
                    <option key={key} value={key}>
                        {label}
                    </option>
                ))}
            </select>
        </div>
    );
}

function categoryClass(category) {
    const classes = {
        booking: 'bg-indigo-50 text-indigo-700',
        payment: 'bg-amber-50 text-amber-700',
        document: 'bg-blue-50 text-blue-700',
        communication: 'bg-purple-50 text-purple-700',
        custom_trip: 'bg-emerald-50 text-emerald-700',
        contact: 'bg-cyan-50 text-cyan-700',
        calendar: 'bg-rose-50 text-rose-700',
        system: 'bg-gray-100 text-gray-700',
    };

    return classes[category] || 'bg-gray-100 text-gray-700';
}

function priorityClass(priority) {
    const classes = {
        low: 'bg-gray-100 text-gray-600',
        normal: 'bg-blue-50 text-blue-700',
        high: 'bg-amber-50 text-amber-700',
        urgent: 'bg-red-50 text-red-700',
    };

    return classes[priority] || 'bg-blue-50 text-blue-700';
}

function formatLabel(value) {
    if (!value) return '-';

    return String(value).replaceAll('_', ' ');
}
