import AdminLayout from '@/Layouts/AdminLayout';
import { can } from '@/Utils/can';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    Download,
    Edit,
    FileText,
    Filter,
    Plus,
    Search,
    Star,
    Trash2,
} from 'lucide-react';

export default function Index({
    resources,
    filters,
    categoryOptions,
    statusOptions,
}) {
    const { props } = usePage();
    const user = props.auth?.user;

    const updateFilter = (key, value) => {
        router.get(
            route('admin.travel-resources.index'),
            {
                ...filters,
                [key]: value,
            },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            }
        );
    };

    const resetFilters = () => {
        router.get(route('admin.travel-resources.index'), {}, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const destroy = (resource) => {
        if (!confirm(`Delete travel resource "${resource.title}"?`)) {
            return;
        }

        router.delete(route('admin.travel-resources.destroy', resource.uuid), {
            preserveScroll: true,
        });
    };

    const statusBadge = (status) => {
        const classes = {
            draft: 'bg-gray-100 text-gray-700',
            published: 'bg-green-100 text-green-700',
            archived: 'bg-slate-100 text-slate-700',
        };

        return (
            <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    classes[status] ?? 'bg-gray-100 text-gray-700'
                }`}
            >
                {statusOptions[status] ?? status}
            </span>
        );
    };

    return (
        <AdminLayout
            user={user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Travel Resources
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage downloadable guides, PDFs, and travel documents.
                    </p>
                </div>
            }
        >
            <Head title="Travel Resources" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900">
                                Resource Library
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">
                                Create and manage downloadable public travel resources.
                            </p>
                        </div>

                        {can(user, 'create travel resources') && (
                            <Link
                                href={route('admin.travel-resources.create')}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-amber-700"
                            >
                                <Plus className="h-4 w-4" />
                                New Resource
                            </Link>
                        )}
                    </div>

                    <div className="mb-6 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
                        <div className="grid gap-4 md:grid-cols-5">
                            <div className="md:col-span-2">
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Search
                                </label>
                                <div className="relative">
                                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                                    <input
                                        type="text"
                                        value={filters.search ?? ''}
                                        onChange={(e) =>
                                            updateFilter('search', e.target.value)
                                        }
                                        className="w-full rounded-xl border-gray-300 pl-9 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                        placeholder="Title, slug, file name..."
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Category
                                </label>
                                <select
                                    value={filters.category ?? ''}
                                    onChange={(e) =>
                                        updateFilter('category', e.target.value)
                                    }
                                    className="w-full rounded-xl border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                >
                                    <option value="">All</option>
                                    {Object.entries(categoryOptions).map(([key, label]) => (
                                        <option key={key} value={key}>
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
                                    value={filters.status ?? ''}
                                    onChange={(e) =>
                                        updateFilter('status', e.target.value)
                                    }
                                    className="w-full rounded-xl border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                >
                                    <option value="">All</option>
                                    {Object.entries(statusOptions).map(([key, label]) => (
                                        <option key={key} value={key}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Featured
                                </label>
                                <select
                                    value={filters.featured ?? ''}
                                    onChange={(e) =>
                                        updateFilter('featured', e.target.value)
                                    }
                                    className="w-full rounded-xl border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                >
                                    <option value="">All</option>
                                    <option value="1">Featured</option>
                                    <option value="0">Not Featured</option>
                                </select>
                            </div>
                        </div>

                        <div className="mt-4 flex justify-end">
                            <button
                                type="button"
                                onClick={resetFilters}
                                className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                            >
                                <Filter className="h-4 w-4" />
                                Reset
                            </button>
                        </div>
                    </div>

                    <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-100">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Resource
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Category
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Downloads
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Status
                                        </th>
                                        <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100 bg-white">
                                    {resources.data.length > 0 ? (
                                        resources.data.map((resource) => (
                                            <tr key={resource.id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-4">
                                                        <div className="h-14 w-20 overflow-hidden rounded-xl bg-gray-100">
                                                            {resource.featured_image ? (
                                                                <img
                                                                    src={`/storage/${resource.featured_image}`}
                                                                    alt={resource.title}
                                                                    className="h-full w-full object-cover"
                                                                />
                                                            ) : (
                                                                <div className="flex h-full w-full items-center justify-center">
                                                                    <FileText className="h-5 w-5 text-gray-400" />
                                                                </div>
                                                            )}
                                                        </div>

                                                        <div>
                                                            <div className="flex items-center gap-2">
                                                                <p className="font-semibold text-gray-900">
                                                                    {resource.title}
                                                                </p>

                                                                {resource.is_featured && (
                                                                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                                                                )}
                                                            </div>

                                                            <p className="text-sm text-gray-500">
                                                                /travel-resources/{resource.slug}
                                                            </p>

                                                            <p className="text-xs text-gray-400">
                                                                {resource.file_original_name ||
                                                                    'No file uploaded'}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {categoryOptions[resource.category] ??
                                                        resource.category}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    <div className="flex items-center gap-2">
                                                        <Download className="h-4 w-4 text-amber-600" />
                                                        {resource.download_count}
                                                    </div>
                                                </td>

                                                <td className="px-6 py-4">
                                                    {statusBadge(resource.status)}
                                                </td>

                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex justify-end gap-2">
                                                        {can(user, 'edit travel resources') && (
                                                            <Link
                                                                href={route(
                                                                    'admin.travel-resources.edit',
                                                                    resource.uuid
                                                                )}
                                                                className="inline-flex items-center rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50"
                                                            >
                                                                <Edit className="h-4 w-4" />
                                                            </Link>
                                                        )}

                                                        {can(user, 'delete travel resources') && (
                                                            <button
                                                                type="button"
                                                                onClick={() => destroy(resource)}
                                                                className="inline-flex items-center rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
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
                                            <td
                                                colSpan="5"
                                                className="px-6 py-12 text-center text-sm text-gray-500"
                                            >
                                                No travel resources found. The PDF kingdom is empty.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {resources.links?.length > 3 && (
                            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 px-6 py-4">
                                <p className="text-sm text-gray-500">
                                    Showing {resources.from} to {resources.to} of{' '}
                                    {resources.total}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {resources.links.map((link, index) => (
                                        <button
                                            key={index}
                                            type="button"
                                            disabled={!link.url}
                                            onClick={() =>
                                                link.url &&
                                                router.visit(link.url, {
                                                    preserveScroll: true,
                                                    preserveState: true,
                                                })
                                            }
                                            className={`rounded-lg px-3 py-1.5 text-sm ${
                                                link.active
                                                    ? 'bg-amber-600 text-white'
                                                    : 'border border-gray-200 text-gray-700 hover:bg-gray-50'
                                            } disabled:cursor-not-allowed disabled:opacity-50`}
                                            dangerouslySetInnerHTML={{
                                                __html: link.label,
                                            }}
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
