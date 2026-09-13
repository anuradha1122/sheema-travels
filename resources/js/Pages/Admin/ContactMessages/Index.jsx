import AdminLayout from '@/Layouts/AdminLayout';
import { can } from '@/Utils/can';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    Mail,
    Pencil,
    Search,
    Trash2,
    X,
} from 'lucide-react';
import { useState } from 'react';

function statusClass(status) {
    return {
        new: 'bg-blue-50 text-blue-700 ring-blue-600/20',
        read: 'bg-amber-50 text-amber-700 ring-amber-600/20',
        replied: 'bg-teal-50 text-teal-700 ring-teal-600/20',
        archived: 'bg-slate-100 text-slate-700 ring-slate-500/20',
    }[status] || 'bg-slate-100 text-slate-700 ring-slate-500/20';
}

function formatDateTime(value) {
    if (!value) {
        return '-';
    }

    return new Date(value).toLocaleString();
}

export default function Index({
    contactMessages,
    filters = {},
    statusOptions = {},
}) {
    const { props } = usePage();
    const user = props.auth?.user;
    const flash = props.flash || {};

    const canEdit = can(user, 'edit contact messages');
    const canDelete = can(user, 'delete contact messages');

    const [search, setSearch] = useState(filters.search || '');
    const [status, setStatus] = useState(filters.status || '');

    const applyFilters = (e) => {
        e.preventDefault();

        router.get(
            route('admin.contact-messages.index'),
            {
                search,
                status,
            },
            {
                preserveState: true,
                replace: true,
            }
        );
    };

    const resetFilters = () => {
        setSearch('');
        setStatus('');

        router.get(
            route('admin.contact-messages.index'),
            {},
            {
                preserveState: true,
                replace: true,
            }
        );
    };

    const destroy = (message) => {
        if (!confirm(`Delete message from "${message.name}"?`)) {
            return;
        }

        router.delete(route('admin.contact-messages.destroy', message.uuid), {
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-xl font-bold text-slate-900">
                        Contact Messages
                    </h1>
                    <p className="text-sm text-slate-500">
                        Manage general website inquiries from visitors.
                    </p>
                </div>
            }
        >
            <Head title="Contact Messages" />

            <div className="space-y-6">
                {flash.success && (
                    <div className="rounded-2xl border border-teal-200 bg-teal-50 px-5 py-4 text-sm font-semibold text-teal-800">
                        {flash.success}
                    </div>
                )}

                {flash.error && (
                    <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-semibold text-red-700">
                        {flash.error}
                    </div>
                )}

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <form onSubmit={applyFilters} className="grid gap-4 md:grid-cols-4">
                        <div className="md:col-span-2">
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Search
                            </label>

                            <div className="relative">
                                <Search className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Name, email, phone, subject..."
                                    className="w-full rounded-xl border border-slate-300 py-3 pl-10 pr-4 text-sm shadow-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Status
                            </label>

                            <select
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm shadow-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                            >
                                <option value="">All statuses</option>
                                {Object.entries(statusOptions).map(([value, label]) => (
                                    <option key={value} value={value}>
                                        {label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="flex items-end gap-3">
                            <button
                                type="button"
                                onClick={resetFilters}
                                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
                            >
                                <X className="h-4 w-4" />
                                Reset
                            </button>

                            <button
                                type="submit"
                                className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-bold text-white hover:bg-black"
                            >
                                Filter
                            </button>
                        </div>
                    </form>
                </div>

                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <div className="border-b border-slate-200 px-5 py-4">
                        <h2 className="text-lg font-bold text-slate-900">
                            Message Inbox
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Showing {contactMessages?.total || 0} message(s).
                        </p>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-slate-200">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                        Sender
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                        Subject
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                        Status
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                        Received
                                    </th>
                                    <th className="px-4 py-3 text-right text-xs font-bold uppercase tracking-wider text-slate-500">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-200 bg-white">
                                {contactMessages.data?.length > 0 ? (
                                    contactMessages.data.map((message) => (
                                        <tr key={message.uuid} className="hover:bg-slate-50">
                                            <td className="px-4 py-4 align-top">
                                                <p className="font-bold text-slate-900">
                                                    {message.name}
                                                </p>

                                                {message.email && (
                                                    <p className="mt-1 text-sm text-slate-500">
                                                        {message.email}
                                                    </p>
                                                )}

                                                {message.phone && (
                                                    <p className="text-sm text-slate-500">
                                                        {message.phone}
                                                    </p>
                                                )}

                                                {message.country && (
                                                    <p className="text-xs font-semibold text-teal-700">
                                                        {message.country}
                                                    </p>
                                                )}
                                            </td>

                                            <td className="px-4 py-4 align-top">
                                                <p className="font-semibold text-slate-900">
                                                    {message.subject}
                                                </p>
                                                <p className="mt-1 line-clamp-2 text-sm text-slate-500">
                                                    {message.message}
                                                </p>
                                            </td>

                                            <td className="px-4 py-4 align-top">
                                                <span
                                                    className={`inline-flex rounded-full px-2 py-1 text-xs font-bold ring-1 ring-inset ${statusClass(message.status)}`}
                                                >
                                                    {statusOptions[message.status] || message.status}
                                                </span>
                                            </td>

                                            <td className="px-4 py-4 align-top text-sm text-slate-500">
                                                {formatDateTime(message.created_at)}
                                            </td>

                                            <td className="px-4 py-4 align-top">
                                                <div className="flex justify-end gap-2">
                                                    {canEdit && (
                                                        <Link
                                                            href={route('admin.contact-messages.edit', message.uuid)}
                                                            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                                                        >
                                                            <Pencil className="h-3.5 w-3.5" />
                                                            Open
                                                        </Link>
                                                    )}

                                                    {canDelete && (
                                                        <button
                                                            type="button"
                                                            onClick={() => destroy(message)}
                                                            className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-50"
                                                        >
                                                            <Trash2 className="h-3.5 w-3.5" />
                                                            Delete
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan="5"
                                            className="px-4 py-12 text-center text-sm text-slate-500"
                                        >
                                            <Mail className="mx-auto mb-3 h-10 w-10 text-slate-300" />
                                            No contact messages found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {contactMessages.links?.length > 3 && (
                        <div className="border-t border-slate-200 px-4 py-3">
                            <div className="flex flex-wrap gap-2">
                                {contactMessages.links.map((link, index) => (
                                    <Link
                                        key={index}
                                        href={link.url || '#'}
                                        preserveScroll
                                        preserveState
                                        className={`rounded-md px-3 py-1.5 text-sm ${
                                            link.active
                                                ? 'bg-teal-800 text-white'
                                                : link.url
                                                    ? 'bg-white text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50'
                                                    : 'cursor-not-allowed bg-slate-100 text-slate-400'
                                        }`}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}
