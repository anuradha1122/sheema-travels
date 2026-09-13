import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    Edit,
    Mail,
    Plus,
    RefreshCcw,
    Search,
    Star,
    Trash2,
} from 'lucide-react';
import { useState } from 'react';

export default function Index({
    templates = {},
    filters = {},
    types = {},
    statuses = {},
    can = {},
}) {
    const { props } = usePage();
    const user = props.auth?.user;

    const [form, setForm] = useState({
        search: filters.search || '',
        template_type: filters.template_type || '',
        status: filters.status || '',
    });

    const submit = (event) => {
        event.preventDefault();

        router.get(route('admin.email-templates.index'), form, {
            preserveScroll: true,
            preserveState: true,
            replace: true,
        });
    };

    const reset = () => {
        router.get(route('admin.email-templates.index'), {}, {
            preserveScroll: true,
            replace: true,
        });
    };

    const destroy = (template) => {
        if (!confirm(`Delete "${template.title}"?`)) {
            return;
        }

        router.delete(route('admin.email-templates.destroy', template.uuid), {
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            user={user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Email Templates
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage reusable email and message templates for bookings, payments and follow-ups.
                    </p>
                </div>
            }
        >
            <Head title="Email Templates" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-cyan-900 p-6 text-white shadow-xl">
                        <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-cyan-400/20 blur-3xl" />
                        <div className="absolute -bottom-20 left-10 h-52 w-52 rounded-full bg-indigo-400/20 blur-3xl" />

                        <div className="relative flex flex-col justify-between gap-4 md:flex-row md:items-center">
                            <div>
                                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/80">
                                    <Mail className="h-4 w-4" />
                                    Message templates
                                </div>

                                <h1 className="mt-4 text-2xl font-bold">
                                    Email / Notification Templates
                                </h1>

                                <p className="mt-2 max-w-2xl text-sm text-gray-200">
                                    Create reusable message templates now. Sending can come later,
                                    because doing both at once is how software becomes soup.
                                </p>
                            </div>

                            {can.create && (
                                <Link
                                    href={route('admin.email-templates.create')}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-gray-100"
                                >
                                    <Plus className="h-4 w-4" />
                                    Add Template
                                </Link>
                            )}
                        </div>
                    </div>

                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                        <form onSubmit={submit} className="grid gap-4 md:grid-cols-4">
                            <div className="md:col-span-2">
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Search
                                </label>
                                <input
                                    type="text"
                                    value={form.search}
                                    onChange={(event) => setForm({ ...form, search: event.target.value })}
                                    placeholder="Title, slug, subject or type"
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                />
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Template Type
                                </label>
                                <select
                                    value={form.template_type}
                                    onChange={(event) => setForm({ ...form, template_type: event.target.value })}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                >
                                    <option value="">All Types</option>
                                    {Object.entries(types).map(([value, label]) => (
                                        <option key={value} value={value}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Status
                                </label>
                                <select
                                    value={form.status}
                                    onChange={(event) => setForm({ ...form, status: event.target.value })}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                >
                                    <option value="">All Statuses</option>
                                    {Object.entries(statuses).map(([value, label]) => (
                                        <option key={value} value={value}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="flex gap-2 md:col-span-4">
                                <button
                                    type="submit"
                                    className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-700"
                                >
                                    <Search className="h-4 w-4" />
                                    Search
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
                                Templates
                            </h3>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-100 text-sm">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <Th>Template</Th>
                                        <Th>Type</Th>
                                        <Th>Status</Th>
                                        <Th>Default</Th>
                                        <Th>Sort</Th>
                                        <Th>Created</Th>
                                        <Th className="text-right">Actions</Th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100 bg-white">
                                    {templates.data?.length > 0 ? (
                                        templates.data.map((template) => (
                                            <tr key={template.uuid}>
                                                <Td>
                                                    <div className="font-medium text-gray-900">
                                                        {template.title}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        {template.subject}
                                                    </div>
                                                </Td>
                                                <Td>{template.template_type_label}</Td>
                                                <Td>
                                                    <StatusBadge value={template.status} />
                                                </Td>
                                                <Td>
                                                    {template.is_default ? (
                                                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
                                                            <Star className="h-3 w-3" />
                                                            Default
                                                        </span>
                                                    ) : (
                                                        <span className="text-xs text-gray-400">
                                                            -
                                                        </span>
                                                    )}
                                                </Td>
                                                <Td>{template.sort_order}</Td>
                                                <Td>{template.created_at || '-'}</Td>
                                                <Td className="text-right">
                                                    <div className="flex justify-end gap-2">
                                                        {can.edit && (
                                                            <Link
                                                                href={template.edit_url}
                                                                className="inline-flex items-center gap-1 rounded-lg bg-gray-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-gray-700"
                                                            >
                                                                <Edit className="h-3.5 w-3.5" />
                                                                Edit
                                                            </Link>
                                                        )}

                                                        {can.delete && (
                                                            <button
                                                                type="button"
                                                                onClick={() => destroy(template)}
                                                                className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-500"
                                                            >
                                                                <Trash2 className="h-3.5 w-3.5" />
                                                                Delete
                                                            </button>
                                                        )}
                                                    </div>
                                                </Td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="7" className="px-4 py-10 text-center text-sm text-gray-500">
                                                No templates found. Create one before typing the same email for the hundredth time.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {templates.links && (
                            <div className="flex flex-wrap gap-2 border-t border-gray-100 px-5 py-4">
                                {templates.links.map((link, index) => (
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

function Th({ children, className = '' }) {
    return (
        <th className={`whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500 ${className}`}>
            {children}
        </th>
    );
}

function Td({ children, className = '' }) {
    return (
        <td className={`whitespace-nowrap px-4 py-3 text-sm text-gray-600 ${className}`}>
            {children}
        </td>
    );
}

function StatusBadge({ value }) {
    const active = value === 'active';

    return (
        <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
            active
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-gray-100 text-gray-600'
        }`}>
            {String(value || 'unknown').replaceAll('_', ' ')}
        </span>
    );
}
