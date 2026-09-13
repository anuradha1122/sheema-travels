import AdminLayout from '@/Layouts/AdminLayout';
import { can } from '@/Utils/can';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    Image,
    MapPin,
    Pencil,
    Plus,
    Search,
    Star,
    Trash2,
    X,
} from 'lucide-react';
import { useState } from 'react';

function imageUrl(path) {
    return path ? `/storage/${path}` : '/images/package-placeholder.jpg';
}

function statusClass(status) {
    return {
        active: 'bg-teal-50 text-teal-700 ring-teal-600/20',
        inactive: 'bg-slate-100 text-slate-700 ring-slate-500/20',
    }[status] || 'bg-slate-100 text-slate-700 ring-slate-500/20';
}

export default function Index({
    destinations,
    filters = {},
    statusOptions = {},
    regions = [],
}) {
    const { props } = usePage();
    const user = props.auth?.user;
    const flash = props.flash || {};

    const canCreate = can(user, 'create destinations');
    const canEdit = can(user, 'edit destinations');
    const canDelete = can(user, 'delete destinations');

    const [search, setSearch] = useState(filters.search || '');
    const [status, setStatus] = useState(filters.status || '');
    const [region, setRegion] = useState(filters.region || '');
    const [isFeatured, setIsFeatured] = useState(filters.is_featured ?? '');

    const applyFilters = (e) => {
        e.preventDefault();

        router.get(
            route('admin.destinations.index'),
            {
                search,
                status,
                region,
                is_featured: isFeatured,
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
        setRegion('');
        setIsFeatured('');

        router.get(
            route('admin.destinations.index'),
            {},
            {
                preserveState: true,
                replace: true,
            }
        );
    };

    const destroy = (destination) => {
        if (!confirm(`Delete destination "${destination.name}"?`)) {
            return;
        }

        router.delete(route('admin.destinations.destroy', destination.uuid), {
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-xl font-bold text-slate-900">
                        Destinations
                    </h1>
                    <p className="text-sm text-slate-500">
                        Manage destination detail pages and SEO content.
                    </p>
                </div>
            }
        >
            <Head title="Destinations" />

            <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-black text-slate-900">
                            Destination Management
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Add, edit and organize public destination pages.
                        </p>
                    </div>

                    {canCreate && (
                        <Link
                            href={route('admin.destinations.create')}
                            className="inline-flex items-center gap-2 rounded-xl bg-teal-800 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-teal-700"
                        >
                            <Plus className="h-4 w-4" />
                            Add Destination
                        </Link>
                    )}
                </div>

                {flash.success && (
                    <div className="rounded-2xl border border-teal-200 bg-teal-50 px-5 py-4 text-sm font-semibold text-teal-800">
                        {flash.success}
                    </div>
                )}

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <form onSubmit={applyFilters} className="grid gap-4 md:grid-cols-5">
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
                                    placeholder="Name, slug, region, highlights..."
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

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Region
                            </label>

                            <select
                                value={region}
                                onChange={(e) => setRegion(e.target.value)}
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm shadow-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                            >
                                <option value="">All regions</option>
                                {regions.map((regionOption) => (
                                    <option key={regionOption} value={regionOption}>
                                        {regionOption}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Featured
                            </label>

                            <select
                                value={isFeatured}
                                onChange={(e) => setIsFeatured(e.target.value)}
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm shadow-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                            >
                                <option value="">All</option>
                                <option value="1">Featured only</option>
                                <option value="0">Not featured</option>
                            </select>
                        </div>

                        <div className="flex justify-end gap-3 md:col-span-5">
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
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-slate-200">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                        Destination
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                        Region
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                        Packages
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                        Status
                                    </th>
                                    <th className="px-4 py-3 text-right text-xs font-bold uppercase tracking-wider text-slate-500">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-200 bg-white">
                                {destinations.data?.length > 0 ? (
                                    destinations.data.map((destination) => (
                                        <tr key={destination.uuid} className="hover:bg-slate-50">
                                            <td className="px-4 py-4 align-top">
                                                <div className="flex gap-4">
                                                    <img
                                                        src={imageUrl(destination.featured_image || destination.banner_image)}
                                                        alt={destination.name}
                                                        className="h-16 w-20 rounded-2xl object-cover"
                                                    />

                                                    <div>
                                                        <div className="flex flex-wrap items-center gap-2">
                                                            <p className="font-bold text-slate-900">
                                                                {destination.name}
                                                            </p>

                                                            {destination.is_featured && (
                                                                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1 text-xs font-bold text-amber-700 ring-1 ring-amber-200">
                                                                    <Star className="h-3 w-3 fill-current" />
                                                                    Featured
                                                                </span>
                                                            )}
                                                        </div>

                                                        <p className="mt-1 text-xs text-slate-400">
                                                            /destinations/{destination.slug}
                                                        </p>

                                                        {destination.short_description && (
                                                            <p className="mt-2 line-clamp-2 text-sm text-slate-500">
                                                                {destination.short_description}
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="px-4 py-4 align-top text-sm text-slate-700">
                                                {destination.region || '-'}
                                            </td>

                                            <td className="px-4 py-4 align-top text-sm text-slate-700">
                                                {destination.tour_packages_count ?? 0}
                                            </td>

                                            <td className="px-4 py-4 align-top">
                                                <span
                                                    className={`inline-flex rounded-full px-2 py-1 text-xs font-bold ring-1 ring-inset ${statusClass(destination.status)}`}
                                                >
                                                    {statusOptions[destination.status] || destination.status}
                                                </span>
                                            </td>

                                            <td className="px-4 py-4 align-top">
                                                <div className="flex justify-end gap-2">
                                                    {destination.status === 'active' && (
                                                        <Link
                                                            href={route('public.destinations.show', destination.slug)}
                                                            className="inline-flex items-center gap-1 rounded-lg border border-teal-200 px-3 py-1.5 text-xs font-bold text-teal-700 hover:bg-teal-50"
                                                        >
                                                            View
                                                        </Link>
                                                    )}

                                                    {canEdit && (
                                                        <Link
                                                            href={route('admin.destinations.edit', destination.uuid)}
                                                            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                                                        >
                                                            <Pencil className="h-3.5 w-3.5" />
                                                            Edit
                                                        </Link>
                                                    )}

                                                    {canDelete && (
                                                        <button
                                                            type="button"
                                                            onClick={() => destroy(destination)}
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
                                            <MapPin className="mx-auto mb-3 h-10 w-10 text-slate-300" />
                                            No destinations found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {destinations.links?.length > 3 && (
                        <div className="border-t border-slate-200 px-4 py-3">
                            <div className="flex flex-wrap gap-2">
                                {destinations.links.map((link, index) => (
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
