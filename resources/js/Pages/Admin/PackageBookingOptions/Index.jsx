import AdminLayout from '@/Layouts/AdminLayout';
import { can } from '@/Utils/can';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { Edit, ListPlus, Plus, Search, Trash2 } from 'lucide-react';
import { useState } from 'react';

function formatPrice(option, priceTypes) {
    if (option.price_type === 'included' || Number(option.extra_price) <= 0) {
        return 'Included';
    }

    const suffix = option.price_type === 'per_person'
        ? ' / PP'
        : option.price_type === 'per_booking'
            ? ' / booking'
            : '';

    return `+${option.currency || 'USD'} ${Number(option.extra_price).toLocaleString()}${suffix}`;
}

export default function Index({
    options,
    filters = {},
    tourPackages = [],
    types = {},
    priceTypes = {},
    statuses = {},
}) {
    const { props } = usePage();
    const user = props.auth?.user;

    const [form, setForm] = useState({
        search: filters.search || '',
        tour_package_id: filters.tour_package_id || '',
        type: filters.type || '',
        status: filters.status || '',
    });

    const submit = (e) => {
        e.preventDefault();

        router.get(route('admin.package-booking-options.index'), form, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const reset = () => {
        router.get(route('admin.package-booking-options.index'));
    };

    const destroy = (option) => {
        if (!confirm(`Delete "${option.title}"?`)) {
            return;
        }

        router.delete(route('admin.package-booking-options.destroy', option.uuid), {
            preserveScroll: true,
        });
    };

    const statusClass = (status) => {
        const classes = {
            active: 'bg-emerald-100 text-emerald-700',
            inactive: 'bg-red-100 text-red-700',
        };

        return classes[status] || 'bg-slate-100 text-slate-700';
    };

    return (
        <AdminLayout
            user={user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Package Booking Options
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage hotel comfort levels, vehicle preferences and package upgrade options.
                    </p>
                </div>
            }
        >
            <Head title="Package Booking Options" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl space-y-6 sm:px-6 lg:px-8">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900">
                                Upgrade Options
                            </h3>
                            <p className="text-sm text-gray-500">
                                These options appear inside the public package booking form.
                            </p>
                        </div>

                        {can(user, 'create package booking options') && (
                            <Link
                                href={route('admin.package-booking-options.create')}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-700"
                            >
                                <Plus className="h-4 w-4" />
                                New Option
                            </Link>
                        )}
                    </div>

                    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
                        <form onSubmit={submit} className="grid gap-4 md:grid-cols-4">
                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Search
                                </label>
                                <div className="relative">
                                    <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                                    <input
                                        type="text"
                                        value={form.search}
                                        onChange={(e) => setForm({ ...form, search: e.target.value })}
                                        className="w-full rounded-xl border-gray-300 pl-9 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                        placeholder="Title..."
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Package
                                </label>
                                <select
                                    value={form.tour_package_id}
                                    onChange={(e) => setForm({ ...form, tour_package_id: e.target.value })}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                >
                                    <option value="">All packages</option>
                                    {tourPackages.map((packageItem) => (
                                        <option key={packageItem.id} value={packageItem.id}>
                                            {packageItem.title}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Type
                                </label>
                                <select
                                    value={form.type}
                                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                >
                                    <option value="">All types</option>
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
                                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                >
                                    <option value="">All statuses</option>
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
                                    className="rounded-xl bg-gray-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-gray-800"
                                >
                                    Filter
                                </button>

                                <button
                                    type="button"
                                    onClick={reset}
                                    className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                                >
                                    Reset
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-100">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Option
                                        </th>
                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Package
                                        </th>
                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Type
                                        </th>
                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Price
                                        </th>
                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Status
                                        </th>
                                        <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100 bg-white">
                                    {options.data.length > 0 ? (
                                        options.data.map((option) => (
                                            <tr key={option.uuid} className="hover:bg-gray-50">
                                                <td className="px-4 py-4">
                                                    <div className="font-semibold text-gray-900">
                                                        {option.title}
                                                    </div>
                                                    <div className="mt-1 text-sm text-gray-500">
                                                        {option.subtitle || 'No subtitle'}
                                                    </div>
                                                    <div className="mt-2 flex flex-wrap gap-1">
                                                        {option.is_default && (
                                                            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700">
                                                                Default
                                                            </span>
                                                        )}
                                                        {option.star_rating && (
                                                            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                                                                {option.star_rating} Star
                                                            </span>
                                                        )}
                                                        {option.capacity && (
                                                            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                                                                Up to {option.capacity} pax
                                                            </span>
                                                        )}
                                                    </div>
                                                </td>

                                                <td className="px-4 py-4 text-sm text-gray-600">
                                                    {option.tour_package?.title || 'No package'}
                                                </td>

                                                <td className="px-4 py-4 text-sm text-gray-600">
                                                    {types[option.type] || option.type}
                                                </td>

                                                <td className="px-4 py-4 text-sm font-semibold text-gray-900">
                                                    {formatPrice(option, priceTypes)}
                                                </td>

                                                <td className="px-4 py-4">
                                                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusClass(option.status)}`}>
                                                        {statuses[option.status] || option.status}
                                                    </span>
                                                </td>

                                                <td className="px-4 py-4 text-right">
                                                    <div className="flex justify-end gap-2">
                                                        {can(user, 'edit package booking options') && (
                                                            <Link
                                                                href={route('admin.package-booking-options.edit', option.uuid)}
                                                                className="inline-flex items-center rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-50 hover:text-amber-700"
                                                            >
                                                                <Edit className="h-4 w-4" />
                                                            </Link>
                                                        )}

                                                        {can(user, 'delete package booking options') && (
                                                            <button
                                                                type="button"
                                                                onClick={() => destroy(option)}
                                                                className="inline-flex items-center rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-red-50 hover:text-red-700"
                                                            >
                                                                <Trash2 className="h-4 w-4" />
                                                            </button>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="6" className="px-4 py-12 text-center text-sm text-gray-500">
                                                <ListPlus className="mx-auto mb-3 h-10 w-10 text-gray-300" />
                                                No booking options found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {options.links?.length > 3 && (
                            <div className="border-t border-gray-100 px-4 py-4">
                                <div className="flex flex-wrap gap-2">
                                    {options.links.map((link, index) => (
                                        <Link
                                            key={index}
                                            href={link.url || '#'}
                                            className={`rounded-lg px-3 py-1.5 text-sm ${
                                                link.active
                                                    ? 'bg-amber-600 text-white'
                                                    : link.url
                                                        ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                                        : 'cursor-not-allowed bg-gray-50 text-gray-400'
                                            }`}
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
