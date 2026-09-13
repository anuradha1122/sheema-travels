import AdminLayout from '@/Layouts/AdminLayout';
import { can } from '@/Utils/can';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    ImageIcon,
    Layers3,
    Pencil,
    Plus,
    Search,
    Trash2,
} from 'lucide-react';
import { useState } from 'react';

export default function Index({
    packageThemes,
    filters = {},
    statusOptions = {},
}) {
    const { props } = usePage();
    const user = props.auth?.user;

    const canCreate = can(user, 'create package themes');
    const canEdit = can(user, 'edit package themes');
    const canDelete = can(user, 'delete package themes');

    const [search, setSearch] = useState(filters.search || '');
    const [status, setStatus] = useState(filters.status || '');

    const applyFilters = (e) => {
        e.preventDefault();

        router.get(
            route('admin.package-themes.index'),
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
            route('admin.package-themes.index'),
            {},
            {
                preserveState: true,
                replace: true,
            }
        );
    };

    const destroy = (packageTheme) => {
        if (!confirm(`Delete "${packageTheme.name}"? This will move it to trash.`)) {
            return;
        }

        router.delete(route('admin.package-themes.destroy', packageTheme.uuid), {
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Package Themes
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage reusable travel themes for tour packages.
                    </p>
                </div>
            }
        >
            <Head title="Package Themes" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl space-y-6 sm:px-6 lg:px-8">
                    <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900">
                                Theme List
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">
                                Create themes such as Honeymoon, Wildlife, Cultural, Luxury, and Adventure.
                            </p>
                        </div>

                        {canCreate && (
                            <Link
                                href={route('admin.package-themes.create')}
                                className="inline-flex items-center gap-2 rounded-xl bg-teal-800 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-teal-700"
                            >
                                <Plus className="h-4 w-4" />
                                Add Theme
                            </Link>
                        )}
                    </div>

                    <form
                        onSubmit={applyFilters}
                        className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
                    >
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                            <div className="md:col-span-2">
                                <label
                                    htmlFor="search"
                                    className="mb-1 block text-sm font-medium text-gray-700"
                                >
                                    Search
                                </label>

                                <div className="relative">
                                    <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                                    <input
                                        id="search"
                                        type="text"
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        placeholder="Search name, slug, or description"
                                        className="block w-full rounded-md border-gray-300 pl-9 shadow-sm focus:border-teal-700 focus:ring-teal-700"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="status"
                                    className="mb-1 block text-sm font-medium text-gray-700"
                                >
                                    Status
                                </label>

                                <select
                                    id="status"
                                    value={status}
                                    onChange={(e) => setStatus(e.target.value)}
                                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-700 focus:ring-teal-700"
                                >
                                    <option value="">All statuses</option>
                                    {Object.entries(statusOptions).map(([value, label]) => (
                                        <option key={value} value={value}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="mt-4 flex items-center justify-end gap-2">
                            <button
                                type="button"
                                onClick={resetFilters}
                                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                            >
                                Reset
                            </button>

                            <button
                                type="submit"
                                className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-black"
                            >
                                Filter
                            </button>
                        </div>
                    </form>

                    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Theme
                                        </th>
                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Slug
                                        </th>
                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Packages
                                        </th>
                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Status
                                        </th>
                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Sort
                                        </th>
                                        <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-200 bg-white">
                                    {packageThemes.data.length > 0 ? (
                                        packageThemes.data.map((theme) => (
                                            <tr key={theme.uuid} className="hover:bg-gray-50">
                                                <td className="px-4 py-4 align-top">
                                                    <div className="flex items-start gap-3">
                                                        <div className="h-14 w-20 overflow-hidden rounded-lg bg-gray-100 ring-1 ring-gray-200">
                                                            {theme.image ? (
                                                                <img
                                                                    src={`/storage/${theme.image}`}
                                                                    alt={theme.name}
                                                                    className="h-full w-full object-cover"
                                                                />
                                                            ) : (
                                                                <div className="flex h-full w-full items-center justify-center text-gray-400">
                                                                    <ImageIcon className="h-5 w-5" />
                                                                </div>
                                                            )}
                                                        </div>

                                                        <div>
                                                            <div className="font-semibold text-gray-900">
                                                                {theme.name}
                                                            </div>

                                                            {theme.icon && (
                                                                <div className="mt-1 text-xs text-gray-500">
                                                                    Icon: {theme.icon}
                                                                </div>
                                                            )}

                                                            {theme.description && (
                                                                <div className="mt-1 line-clamp-2 max-w-md text-sm text-gray-500">
                                                                    {theme.description}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className="px-4 py-4 align-top text-sm text-gray-700">
                                                    {theme.slug}
                                                </td>

                                                <td className="px-4 py-4 align-top">
                                                    <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-700 ring-1 ring-inset ring-blue-600/20">
                                                        <Layers3 className="h-3.5 w-3.5" />
                                                        {theme.tour_packages_count || 0}
                                                    </span>
                                                </td>

                                                <td className="px-4 py-4 align-top">
                                                    <span
                                                        className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                                                            theme.status === 'active'
                                                                ? 'bg-green-50 text-green-700 ring-1 ring-inset ring-green-600/20'
                                                                : 'bg-gray-100 text-gray-600 ring-1 ring-inset ring-gray-500/20'
                                                        }`}
                                                    >
                                                        {statusOptions[theme.status] || theme.status}
                                                    </span>
                                                </td>

                                                <td className="px-4 py-4 align-top text-sm text-gray-700">
                                                    {theme.sort_order}
                                                </td>

                                                <td className="px-4 py-4 align-top">
                                                    <div className="flex justify-end gap-2">
                                                        {canEdit && (
                                                            <Link
                                                                href={route(
                                                                    'admin.package-themes.edit',
                                                                    theme.uuid
                                                                )}
                                                                className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:bg-gray-50"
                                                            >
                                                                <Pencil className="h-3.5 w-3.5" />
                                                                Edit
                                                            </Link>
                                                        )}

                                                        {canDelete && (
                                                            <button
                                                                type="button"
                                                                onClick={() => destroy(theme)}
                                                                className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-700 transition hover:bg-red-50"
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
                                                colSpan="6"
                                                className="px-4 py-12 text-center text-sm text-gray-500"
                                            >
                                                No package themes found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {packageThemes.links?.length > 3 && (
                            <div className="border-t border-gray-200 px-4 py-3">
                                <div className="flex flex-wrap gap-2">
                                    {packageThemes.links.map((link, index) => (
                                        <Link
                                            key={index}
                                            href={link.url || '#'}
                                            preserveScroll
                                            preserveState
                                            className={`rounded-md px-3 py-1.5 text-sm ${
                                                link.active
                                                    ? 'bg-teal-800 text-white'
                                                    : link.url
                                                        ? 'bg-white text-gray-700 ring-1 ring-gray-300 hover:bg-gray-50'
                                                        : 'cursor-not-allowed bg-gray-100 text-gray-400'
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
