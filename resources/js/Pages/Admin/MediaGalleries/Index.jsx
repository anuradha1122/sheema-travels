import AdminLayout from '@/Layouts/AdminLayout';
import { can } from '@/Utils/can';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    Edit,
    Image,
    Plus,
    Search,
    Trash2,
} from 'lucide-react';
import { useState } from 'react';

export default function Index({
    mediaGalleries,
    filters,
    categories,
    statuses,
    destinations,
    tourPackages,
}) {
    const { props } = usePage();
    const user = props.auth?.user;

    const [form, setForm] = useState({
        search: filters.search || '',
        category: filters.category || '',
        status: filters.status || '',
        destination_id: filters.destination_id || '',
        tour_package_id: filters.tour_package_id || '',
    });

    const submit = (e) => {
        e.preventDefault();

        router.get(route('admin.media-galleries.index'), form, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const reset = () => {
        router.get(route('admin.media-galleries.index'));
    };

    const destroy = (mediaGallery) => {
        if (!confirm(`Delete "${mediaGallery.title}"?`)) {
            return;
        }

        router.delete(route('admin.media-galleries.destroy', mediaGallery.uuid), {
            preserveScroll: true,
        });
    };

    const statusClass = (status) => {
        const classes = {
            draft: 'bg-slate-100 text-slate-700',
            published: 'bg-emerald-100 text-emerald-700',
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
                        Media Gallery
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage public tourism gallery images and photo library content.
                    </p>
                </div>
            }
        >
            <Head title="Media Gallery" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl space-y-6 sm:px-6 lg:px-8">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900">
                                Gallery Images
                            </h3>
                            <p className="text-sm text-gray-500">
                                Upload and organize photos for destinations, wildlife, beaches, culture, and more.
                            </p>
                        </div>

                        {can(user, 'create media galleries') && (
                            <Link
                                href={route('admin.media-galleries.create')}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-700"
                            >
                                <Plus className="h-4 w-4" />
                                New Gallery Image
                            </Link>
                        )}
                    </div>

                    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
                        <form onSubmit={submit} className="grid gap-4 md:grid-cols-5">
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
                                        placeholder="Title, caption..."
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Category
                                </label>
                                <select
                                    value={form.category}
                                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                >
                                    <option value="">All categories</option>
                                    {Object.entries(categories).map(([value, label]) => (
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
                                    Package
                                </label>
                                <select
                                    value={form.tour_package_id}
                                    onChange={(e) => setForm({ ...form, tour_package_id: e.target.value })}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                >
                                    <option value="">All packages</option>
                                    {tourPackages.map((tourPackage) => (
                                        <option key={tourPackage.id} value={tourPackage.id}>
                                            {tourPackage.title}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="flex gap-2 md:col-span-5">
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
                                            Image
                                        </th>
                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Details
                                        </th>
                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Category
                                        </th>
                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Related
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
                                    {mediaGalleries.data.length > 0 ? (
                                        mediaGalleries.data.map((mediaGallery) => (
                                            <tr key={mediaGallery.uuid} className="hover:bg-gray-50">
                                                <td className="px-4 py-4">
                                                    {mediaGallery.image_path ? (
                                                        <img
                                                            src={`/storage/${mediaGallery.image_path}`}
                                                            alt={mediaGallery.alt_text || mediaGallery.title}
                                                            className="h-16 w-24 rounded-xl object-cover"
                                                        />
                                                    ) : (
                                                        <div className="flex h-16 w-24 items-center justify-center rounded-xl bg-gray-100">
                                                            <Image className="h-6 w-6 text-gray-400" />
                                                        </div>
                                                    )}
                                                </td>

                                                <td className="px-4 py-4">
                                                    <div className="font-semibold text-gray-900">
                                                        {mediaGallery.title}
                                                    </div>
                                                    <div className="mt-1 max-w-xs text-sm text-gray-500 line-clamp-2">
                                                        {mediaGallery.caption || 'No caption'}
                                                    </div>
                                                    {mediaGallery.is_featured && (
                                                        <span className="mt-2 inline-flex rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700">
                                                            Featured
                                                        </span>
                                                    )}
                                                </td>

                                                <td className="px-4 py-4 text-sm text-gray-700">
                                                    {categories[mediaGallery.category] || mediaGallery.category}
                                                </td>

                                                <td className="px-4 py-4 text-sm text-gray-600">
                                                    <div>
                                                        {mediaGallery.destination?.name || 'No destination'}
                                                    </div>
                                                    <div className="text-xs text-gray-400">
                                                        {mediaGallery.tour_package?.title || mediaGallery.tourPackage?.title || 'No package'}
                                                    </div>
                                                </td>

                                                <td className="px-4 py-4">
                                                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusClass(mediaGallery.status)}`}>
                                                        {statuses[mediaGallery.status] || mediaGallery.status}
                                                    </span>
                                                </td>

                                                <td className="px-4 py-4 text-right">
                                                    <div className="flex justify-end gap-2">
                                                        {can(user, 'edit media galleries') && (
                                                            <Link
                                                                href={route('admin.media-galleries.edit', mediaGallery.uuid)}
                                                                className="inline-flex items-center rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-50 hover:text-amber-700"
                                                            >
                                                                <Edit className="h-4 w-4" />
                                                            </Link>
                                                        )}

                                                        {can(user, 'delete media galleries') && (
                                                            <button
                                                                type="button"
                                                                onClick={() => destroy(mediaGallery)}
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
                                                No gallery images found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {mediaGalleries.links?.length > 3 && (
                            <div className="border-t border-gray-100 px-4 py-4">
                                <div className="flex flex-wrap gap-2">
                                    {mediaGalleries.links.map((link, index) => (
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
