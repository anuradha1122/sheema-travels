import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    Eye,
    Filter,
    MessageSquare,
    Search,
    Star,
    Trash2,
} from 'lucide-react';
import { useState } from 'react';

function statusClass(status) {
    const value = String(status || '').toLowerCase();

    if (['approved', 'converted'].includes(value)) {
        return 'bg-emerald-50 text-emerald-700 ring-emerald-200';
    }

    if (['new', 'reviewed'].includes(value)) {
        return 'bg-amber-50 text-amber-700 ring-amber-200';
    }

    if (['rejected'].includes(value)) {
        return 'bg-red-50 text-red-700 ring-red-200';
    }

    return 'bg-slate-50 text-slate-700 ring-slate-200';
}

function StatusBadge({ status }) {
    return (
        <span className={`inline-flex rounded-full px-3 py-1 text-xs font-black uppercase tracking-wide ring-1 ${statusClass(status)}`}>
            {String(status || 'new').replaceAll('_', ' ')}
        </span>
    );
}

function RatingStars({ rating }) {
    return (
        <div className="flex items-center gap-1 text-amber-500">
            {[1, 2, 3, 4, 5].map((item) => (
                <Star
                    key={item}
                    className={`h-4 w-4 ${item <= Number(rating) ? 'fill-current' : 'text-slate-300'}`}
                />
            ))}
        </div>
    );
}

export default function Index({
    feedback,
    filters = {},
    statuses = {},
    ratingLabels = {},
    can = {},
}) {
    const { props } = usePage();

    const [values, setValues] = useState({
        search: filters.search || '',
        status: filters.status || '',
        rating: filters.rating || '',
    });

    const applyFilters = (event) => {
        event.preventDefault();

        router.get(route('admin.customer-feedback.index'), values, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const clearFilters = () => {
        router.get(route('admin.customer-feedback.index'));
    };

    const destroy = (item) => {
        if (!confirm('Delete this customer feedback?')) {
            return;
        }

        router.delete(route('admin.customer-feedback.destroy', item.uuid), {
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            user={props.auth?.user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Customer Feedback
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Review post-tour surveys and convert approved feedback into public reviews.
                    </p>
                </div>
            }
        >
            <Head title="Customer Feedback" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
                    <form
                        onSubmit={applyFilters}
                        className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
                    >
                        <div className="grid gap-4 md:grid-cols-4">
                            <div className="md:col-span-2">
                                <label className="mb-1 block text-sm font-semibold text-gray-700">
                                    Search
                                </label>

                                <div className="relative">
                                    <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                    <input
                                        type="text"
                                        value={values.search}
                                        onChange={(event) => setValues({ ...values, search: event.target.value })}
                                        className="w-full rounded-xl border border-gray-300 px-4 py-2.5 pl-10 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                                        placeholder="Customer, package, email, phone, booking UUID..."
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-semibold text-gray-700">
                                    Status
                                </label>

                                <select
                                    value={values.status}
                                    onChange={(event) => setValues({ ...values, status: event.target.value })}
                                    className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                                >
                                    <option value="">All statuses</option>

                                    {Object.entries(statuses).map(([key, label]) => (
                                        <option key={key} value={key}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-semibold text-gray-700">
                                    Rating
                                </label>

                                <select
                                    value={values.rating}
                                    onChange={(event) => setValues({ ...values, rating: event.target.value })}
                                    className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                                >
                                    <option value="">All ratings</option>

                                    {Object.entries(ratingLabels).map(([key, label]) => (
                                        <option key={key} value={key}>
                                            {key} - {label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-2">
                            <button
                                type="submit"
                                className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-4 py-2 text-sm font-bold text-white hover:bg-gray-700"
                            >
                                <Filter className="h-4 w-4" />
                                Filter
                            </button>

                            <button
                                type="button"
                                onClick={clearFilters}
                                className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-bold text-gray-700 hover:bg-gray-50"
                            >
                                Clear
                            </button>
                        </div>
                    </form>

                    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                        <div className="border-b border-gray-200 px-5 py-4">
                            <h3 className="flex items-center gap-2 text-lg font-bold text-gray-900">
                                <MessageSquare className="h-5 w-5" />
                                Feedback List
                            </h3>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wide text-gray-500">
                                            Customer
                                        </th>
                                        <th className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wide text-gray-500">
                                            Package
                                        </th>
                                        <th className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wide text-gray-500">
                                            Rating
                                        </th>
                                        <th className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wide text-gray-500">
                                            Status
                                        </th>
                                        <th className="px-5 py-3 text-right text-xs font-bold uppercase tracking-wide text-gray-500">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100 bg-white">
                                    {feedback.data.length === 0 && (
                                        <tr>
                                            <td colSpan="5" className="px-5 py-10 text-center text-sm text-gray-500">
                                                No customer feedback found.
                                            </td>
                                        </tr>
                                    )}

                                    {feedback.data.map((item) => (
                                        <tr key={item.uuid} className="hover:bg-gray-50">
                                            <td className="px-5 py-4">
                                                <div>
                                                    <p className="font-bold text-gray-900">
                                                        {item.customer_name}
                                                    </p>
                                                    <p className="text-sm text-gray-500">
                                                        {item.customer_email || item.customer_phone || 'No contact'}
                                                    </p>
                                                    <p className="mt-1 text-xs text-gray-400">
                                                        {item.created_at}
                                                    </p>
                                                </div>
                                            </td>

                                            <td className="px-5 py-4 text-sm text-gray-700">
                                                {item.tour_package_title || 'N/A'}
                                            </td>

                                            <td className="px-5 py-4">
                                                <RatingStars rating={item.overall_rating} />
                                            </td>

                                            <td className="px-5 py-4">
                                                <StatusBadge status={item.status} />
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex justify-end gap-2">
                                                    {can.edit && (
                                                        <Link
                                                            href={route('admin.customer-feedback.edit', item.uuid)}
                                                            className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-bold text-gray-700 hover:bg-gray-50"
                                                        >
                                                            <Eye className="h-4 w-4" />
                                                            View
                                                        </Link>
                                                    )}

                                                    {can.delete && (
                                                        <button
                                                            type="button"
                                                            onClick={() => destroy(item)}
                                                            className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50"
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                            Delete
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {feedback.links && (
                            <div className="flex flex-wrap gap-2 border-t border-gray-200 px-5 py-4">
                                {feedback.links.map((link, index) => (
                                    <Link
                                        key={index}
                                        href={link.url || '#'}
                                        preserveScroll
                                        className={`rounded-lg px-3 py-1.5 text-sm font-bold ${
                                            link.active
                                                ? 'bg-gray-900 text-white'
                                                : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
                                        } ${!link.url ? 'pointer-events-none opacity-40' : ''}`}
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
