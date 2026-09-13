import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    BadgeCheck,
    CircleSlash,
    FileCheck2,
    FileMinus2,
    FileText,
    Pencil,
    Plus,
    Search,
    Trash2,
} from 'lucide-react';
import { useState } from 'react';
import { can } from '@/Utils/can';

export default function Index({
    packageInclusions,
    filters = {},
    packages = [],
    typeOptions = {},
    statusOptions = {},
}) {
    const { props } = usePage();
    const user = props.auth?.user;

    const canCreate = can(user, 'create package inclusions');
    const canEdit = can(user, 'edit package inclusions');
    const canDelete = can(user, 'delete package inclusions');

    const [search, setSearch] = useState(filters.search || '');
    const [tourPackageId, setTourPackageId] = useState(filters.tour_package_id || '');
    const [type, setType] = useState(filters.type || '');
    const [status, setStatus] = useState(filters.status || '');

    const applyFilters = (e) => {
        e.preventDefault();

        router.get(
            route('admin.package-inclusions.index'),
            {
                search,
                tour_package_id: tourPackageId,
                type,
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
        setTourPackageId('');
        setType('');
        setStatus('');

        router.get(
            route('admin.package-inclusions.index'),
            {},
            {
                preserveState: true,
                replace: true,
            }
        );
    };

    const destroy = (packageInclusion) => {
        if (!confirm(`Delete "${packageInclusion.title}"? This will move it to trash.`)) {
            return;
        }

        router.delete(route('admin.package-inclusions.destroy', packageInclusion.uuid), {
            preserveScroll: true,
        });
    };

    const typeBadgeClass = (value) => {
        if (value === 'inclusion') {
            return 'bg-emerald-50 text-emerald-700 ring-emerald-600/20';
        }

        if (value === 'exclusion') {
            return 'bg-rose-50 text-rose-700 ring-rose-600/20';
        }

        return 'bg-amber-50 text-amber-700 ring-amber-600/20';
    };

    const typeIcon = (value) => {
        if (value === 'inclusion') {
            return <BadgeCheck className="h-4 w-4" />;
        }

        if (value === 'exclusion') {
            return <CircleSlash className="h-4 w-4" />;
        }

        return <FileCheck2 className="h-4 w-4" />;
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Package Inclusions / Exclusions / Conditions
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage what is included, excluded, and required for each tour package.
                    </p>
                </div>
            }
        >
            <Head title="Package Inclusions" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl space-y-6 sm:px-6 lg:px-8">
                    <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900">
                                Package Items
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">
                                Add inclusions, exclusions, and conditions connected to each package.
                            </p>
                        </div>

                        {canCreate && (
                            <Link
                                href={route('admin.package-inclusions.create')}
                                className="inline-flex items-center gap-2 rounded-xl bg-teal-800 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-teal-700"
                            >
                                <Plus className="h-4 w-4" />
                                Add Item
                            </Link>
                        )}
                    </div>

                    <form
                        onSubmit={applyFilters}
                        className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
                    >
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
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
                                        placeholder="Search title or description"
                                        className="block w-full rounded-md border-gray-300 pl-9 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="tour_package_id"
                                    className="mb-1 block text-sm font-medium text-gray-700"
                                >
                                    Package
                                </label>

                                <select
                                    id="tour_package_id"
                                    value={tourPackageId}
                                    onChange={(e) => setTourPackageId(e.target.value)}
                                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                >
                                    <option value="">All packages</option>
                                    {packages.map((tourPackage) => (
                                        <option key={tourPackage.id} value={tourPackage.id}>
                                            {tourPackage.title}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label
                                    htmlFor="type"
                                    className="mb-1 block text-sm font-medium text-gray-700"
                                >
                                    Type
                                </label>

                                <select
                                    id="type"
                                    value={type}
                                    onChange={(e) => setType(e.target.value)}
                                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                >
                                    <option value="">All types</option>
                                    {Object.entries(typeOptions).map(([value, label]) => (
                                        <option key={value} value={value}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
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
                                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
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
                                            Item
                                        </th>
                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Package
                                        </th>
                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Type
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
                                    {packageInclusions.data.length > 0 ? (
                                        packageInclusions.data.map((item) => (
                                            <tr key={item.uuid} className="hover:bg-gray-50">
                                                <td className="px-4 py-4 align-top">
                                                    <div className="flex items-start gap-3">
                                                        <div className="mt-1 rounded-lg bg-gray-100 p-2 text-gray-500">
                                                            <FileText className="h-4 w-4" />
                                                        </div>

                                                        <div>
                                                            <div className="font-semibold text-gray-900">
                                                                {item.title}
                                                            </div>

                                                            {item.description && (
                                                                <div className="mt-1 line-clamp-2 max-w-md text-sm text-gray-500">
                                                                    {item.description}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className="px-4 py-4 align-top text-sm text-gray-700">
                                                    {item.tour_package?.title || '-'}
                                                </td>

                                                <td className="px-4 py-4 align-top">
                                                    <span
                                                        className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ring-1 ring-inset ${typeBadgeClass(item.type)}`}
                                                    >
                                                        {typeIcon(item.type)}
                                                        {typeOptions[item.type] || item.type}
                                                    </span>
                                                </td>

                                                <td className="px-4 py-4 align-top">
                                                    <span
                                                        className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                                                            item.status === 'active'
                                                                ? 'bg-green-50 text-green-700 ring-1 ring-inset ring-green-600/20'
                                                                : 'bg-gray-100 text-gray-600 ring-1 ring-inset ring-gray-500/20'
                                                        }`}
                                                    >
                                                        {statusOptions[item.status] || item.status}
                                                    </span>
                                                </td>

                                                <td className="px-4 py-4 align-top text-sm text-gray-700">
                                                    {item.sort_order}
                                                </td>

                                                <td className="px-4 py-4 align-top">
                                                    <div className="flex justify-end gap-2">
                                                        {canEdit && (
                                                            <Link
                                                                href={route(
                                                                    'admin.package-inclusions.edit',
                                                                    item.uuid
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
                                                                onClick={() => destroy(item)}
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
                                                <FileMinus2 className="mx-auto mb-3 h-8 w-8 text-gray-300" />
                                                No package inclusions, exclusions, or conditions found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {packageInclusions.links?.length > 3 && (
                            <div className="border-t border-gray-200 px-4 py-3">
                                <div className="flex flex-wrap gap-2">
                                    {packageInclusions.links.map((link, index) => (
                                        <Link
                                            key={index}
                                            href={link.url || '#'}
                                            preserveScroll
                                            preserveState
                                            className={`rounded-md px-3 py-1.5 text-sm ${
                                                link.active
                                                    ? 'bg-indigo-600 text-white'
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
