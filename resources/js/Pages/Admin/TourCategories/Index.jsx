import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    Edit,
    Plus,
    Search,
    Tags,
    Trash2,
} from 'lucide-react';
import { can } from '@/Utils/can';

function Badge({ children, color = 'slate' }) {
    const colors = {
        green: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        amber: 'bg-amber-50 text-amber-700 border-amber-200',
        slate: 'bg-slate-50 text-slate-700 border-slate-200',
    };

    return (
        <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${colors[color]}`}>
            {children}
        </span>
    );
}

export default function Index({ tourCategories, filters, statusOptions }) {
    const { auth } = usePage().props;
    const user = auth.user;

    const updateFilter = (key, value) => {
        router.get(
            route('admin.tour-categories.index'),
            {
                ...filters,
                [key]: value,
            },
            {
                preserveState: true,
                replace: true,
            }
        );
    };

    const destroy = (tourCategory) => {
        if (!confirm(`Delete ${tourCategory.name}?`)) {
            return;
        }

        router.delete(route('admin.tour-categories.destroy', tourCategory.uuid));
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-xl font-bold text-slate-900">
                        Tour Categories
                    </h1>
                    <p className="text-sm text-slate-500">
                        Manage package categories such as cultural, wildlife, family, and luxury tours.
                    </p>
                </div>
            }
        >
            <Head title="Tour Categories" />

            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-3">
                    <div className="relative">
                        <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
                        <input
                            value={filters.search ?? ''}
                            onChange={(e) => updateFilter('search', e.target.value)}
                            placeholder="Search categories..."
                            className="w-72 rounded-xl border border-slate-300 py-2.5 pl-10 pr-4 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                        />
                    </div>

                    <select
                        value={filters.status ?? ''}
                        onChange={(e) => updateFilter('status', e.target.value)}
                        className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                    >
                        <option value="">All Status</option>
                        {Object.entries(statusOptions).map(([value, label]) => (
                            <option key={value} value={value}>
                                {label}
                            </option>
                        ))}
                    </select>
                </div>

                {can(user, 'create tour categories') && (
                    <Link
                        href={route('admin.tour-categories.create')}
                        className="inline-flex items-center gap-2 rounded-xl bg-teal-800 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-teal-700"
                    >
                        <Plus className="h-4 w-4" />
                        Add Category
                    </Link>
                )}
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200">
                        <thead className="bg-slate-50">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Category
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Description
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Status
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Sort
                                </th>
                                <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Actions
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-200 bg-white">
                            {tourCategories.data.length > 0 ? (
                                tourCategories.data.map((tourCategory) => (
                                    <tr key={tourCategory.uuid} className="hover:bg-slate-50">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-4">
                                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                                                    <Tags className="h-5 w-5" />
                                                </div>

                                                <div>
                                                    <p className="font-bold text-slate-900">
                                                        {tourCategory.name}
                                                    </p>
                                                    <p className="text-xs text-slate-500">
                                                        /{tourCategory.slug}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>

                                        <td className="max-w-md px-6 py-4 text-sm text-slate-600">
                                            {tourCategory.description ? (
                                                <span className="line-clamp-2">
                                                    {tourCategory.description}
                                                </span>
                                            ) : (
                                                '-'
                                            )}
                                        </td>

                                        <td className="px-6 py-4">
                                            {tourCategory.status === 'active' ? (
                                                <Badge color="green">Active</Badge>
                                            ) : (
                                                <Badge color="amber">Inactive</Badge>
                                            )}
                                        </td>

                                        <td className="px-6 py-4 text-sm text-slate-600">
                                            {tourCategory.sort_order}
                                        </td>

                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                {can(user, 'edit tour categories') && (
                                                    <Link
                                                        href={route(
                                                            'admin.tour-categories.edit',
                                                            tourCategory.uuid
                                                        )}
                                                        className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
                                                    >
                                                        <Edit className="h-4 w-4" />
                                                    </Link>
                                                )}

                                                {can(user, 'delete tour categories') && (
                                                    <button
                                                        type="button"
                                                        onClick={() => destroy(tourCategory)}
                                                        className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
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
                                        className="px-6 py-12 text-center text-sm text-slate-500"
                                    >
                                        No tour categories found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {tourCategories.links?.length > 3 && (
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-6 py-4">
                        <p className="text-sm text-slate-500">
                            Showing {tourCategories.from} to {tourCategories.to} of{' '}
                            {tourCategories.total} results
                        </p>

                        <div className="flex flex-wrap gap-2">
                            {tourCategories.links.map((link, index) => (
                                <button
                                    key={index}
                                    type="button"
                                    disabled={!link.url}
                                    onClick={() => link.url && router.visit(link.url)}
                                    className={`rounded-lg px-3 py-2 text-sm ${
                                        link.active
                                            ? 'bg-teal-800 text-white'
                                            : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                                    } disabled:cursor-not-allowed disabled:opacity-50`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}
