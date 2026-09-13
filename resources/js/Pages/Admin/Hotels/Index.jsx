import AdminLayout from '@/Layouts/AdminLayout';
import { can } from '@/Utils/can';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    Edit,
    Hotel,
    Plus,
    Search,
    Star,
    Trash2,
} from 'lucide-react';
import { useState } from 'react';

function imageUrl(path) {
    return path ? `/storage/${path}` : '/images/package-placeholder.jpg';
}

export default function Index({
    hotels,
    filters,
    destinations,
    statuses,
    accommodationTypes,
    priceRanges,
    starRatings,
}) {
    const { props } = usePage();
    const user = props.auth?.user;

    const [form, setForm] = useState({
        search: filters.search || '',
        destination_id: filters.destination_id || '',
        status: filters.status || '',
        accommodation_type: filters.accommodation_type || '',
        price_range: filters.price_range || '',
        star_rating: filters.star_rating || '',
    });

    const submit = (e) => {
        e.preventDefault();

        router.get(route('admin.hotels.index'), form, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const reset = () => {
        router.get(route('admin.hotels.index'));
    };

    const destroy = (hotel) => {
        if (!confirm(`Delete "${hotel.name}"?`)) {
            return;
        }

        router.delete(route('admin.hotels.destroy', hotel.uuid), {
            preserveScroll: true,
        });
    };

    const statusClass = (status) => {
        const classes = {
            draft: 'bg-slate-100 text-slate-700',
            active: 'bg-emerald-100 text-emerald-700',
            inactive: 'bg-red-100 text-red-700',
            archived: 'bg-amber-100 text-amber-700',
        };

        return classes[status] || 'bg-slate-100 text-slate-700';
    };

    return (
        <AdminLayout
            user={user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Hotels
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage hotels, villas, resorts and accommodation partners.
                    </p>
                </div>
            }
        >
            <Head title="Hotels" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl space-y-6 sm:px-6 lg:px-8">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900">
                                Accommodation Partners
                            </h3>
                            <p className="text-sm text-gray-500">
                                Add and manage recommended accommodation options for travelers.
                            </p>
                        </div>

                        {can(user, 'create hotels') && (
                            <Link
                                href={route('admin.hotels.create')}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-700"
                            >
                                <Plus className="h-4 w-4" />
                                New Hotel
                            </Link>
                        )}
                    </div>

                    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
                        <form onSubmit={submit} className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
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
                                        placeholder="Name, city..."
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Destination
                                </label>
                                <select
                                    value={form.destination_id}
                                    onChange={(e) => setForm({ ...form, destination_id: e.target.value })}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                >
                                    <option value="">All destinations</option>
                                    {destinations.map((destination) => (
                                        <option key={destination.id} value={destination.id}>
                                            {destination.name}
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

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Type
                                </label>
                                <select
                                    value={form.accommodation_type}
                                    onChange={(e) => setForm({ ...form, accommodation_type: e.target.value })}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                >
                                    <option value="">All types</option>
                                    {Object.entries(accommodationTypes).map(([value, label]) => (
                                        <option key={value} value={value}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Price Range
                                </label>
                                <select
                                    value={form.price_range}
                                    onChange={(e) => setForm({ ...form, price_range: e.target.value })}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                >
                                    <option value="">All ranges</option>
                                    {Object.entries(priceRanges).map(([value, label]) => (
                                        <option key={value} value={value}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Stars
                                </label>
                                <select
                                    value={form.star_rating}
                                    onChange={(e) => setForm({ ...form, star_rating: e.target.value })}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                >
                                    <option value="">All ratings</option>
                                    {Object.entries(starRatings).map(([value, label]) => (
                                        <option key={value} value={value}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="flex gap-2 md:col-span-3 lg:col-span-6">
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
                                            Hotel
                                        </th>
                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Destination
                                        </th>
                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Type
                                        </th>
                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Rating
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
                                    {hotels.data.length > 0 ? (
                                        hotels.data.map((hotel) => (
                                            <tr key={hotel.uuid} className="hover:bg-gray-50">
                                                <td className="px-4 py-4">
                                                    <div className="flex items-center gap-4">
                                                        <img
                                                            src={imageUrl(hotel.featured_image)}
                                                            alt={hotel.name}
                                                            className="h-16 w-24 rounded-xl object-cover"
                                                        />

                                                        <div>
                                                            <div className="font-semibold text-gray-900">
                                                                {hotel.name}
                                                            </div>
                                                            <div className="mt-1 text-sm text-gray-500">
                                                                {[hotel.city, hotel.district].filter(Boolean).join(', ') || 'No location'}
                                                            </div>
                                                            <div className="mt-2 flex flex-wrap gap-1">
                                                                {hotel.is_featured && (
                                                                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700">
                                                                        Featured
                                                                    </span>
                                                                )}
                                                                {hotel.is_preferred_partner && (
                                                                    <span className="rounded-full bg-teal-100 px-2 py-0.5 text-xs font-semibold text-teal-700">
                                                                        Preferred
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className="px-4 py-4 text-sm text-gray-600">
                                                    {hotel.destination?.name || 'No destination'}
                                                </td>

                                                <td className="px-4 py-4 text-sm text-gray-600">
                                                    {accommodationTypes[hotel.accommodation_type] || hotel.accommodation_type}
                                                    <div className="text-xs text-gray-400">
                                                        {priceRanges[hotel.price_range] || hotel.price_range}
                                                    </div>
                                                </td>

                                                <td className="px-4 py-4">
                                                    {hotel.star_rating ? (
                                                        <div className="flex items-center gap-1 text-amber-500">
                                                            {Array.from({ length: hotel.star_rating }).map((_, index) => (
                                                                <Star key={index} className="h-4 w-4 fill-current" />
                                                            ))}
                                                        </div>
                                                    ) : (
                                                        <span className="text-sm text-gray-400">
                                                            Not rated
                                                        </span>
                                                    )}
                                                </td>

                                                <td className="px-4 py-4">
                                                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusClass(hotel.status)}`}>
                                                        {statuses[hotel.status] || hotel.status}
                                                    </span>
                                                </td>

                                                <td className="px-4 py-4 text-right">
                                                    <div className="flex justify-end gap-2">
                                                        {can(user, 'edit hotels') && (
                                                            <Link
                                                                href={route('admin.hotels.edit', hotel.uuid)}
                                                                className="inline-flex items-center rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-50 hover:text-amber-700"
                                                            >
                                                                <Edit className="h-4 w-4" />
                                                            </Link>
                                                        )}

                                                        {can(user, 'delete hotels') && (
                                                            <button
                                                                type="button"
                                                                onClick={() => destroy(hotel)}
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
                                                <Hotel className="mx-auto mb-3 h-10 w-10 text-gray-300" />
                                                No hotels found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {hotels.links?.length > 3 && (
                            <div className="border-t border-gray-100 px-4 py-4">
                                <div className="flex flex-wrap gap-2">
                                    {hotels.links.map((link, index) => (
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
