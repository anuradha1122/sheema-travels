import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    CalendarDays,
    Edit,
    Image as ImageIcon,
    Plus,
    Search,
    Star,
    Trash2,
} from 'lucide-react';
import { can } from '@/Utils/can';

function Badge({ children, color = 'slate' }) {
    const colors = {
        green: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        amber: 'bg-amber-50 text-amber-700 border-amber-200',
        slate: 'bg-slate-50 text-slate-700 border-slate-200',
        teal: 'bg-teal-50 text-teal-700 border-teal-200',
        purple: 'bg-purple-50 text-purple-700 border-purple-200',
    };

    return (
        <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${colors[color]}`}>
            {children}
        </span>
    );
}

export default function Index({ tourPackages, filters, statusOptions, categories }) {
    const { auth } = usePage().props;
    const user = auth.user;

    const updateFilter = (key, value) => {
        router.get(
            route('admin.tour-packages.index'),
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

    const destroy = (tourPackage) => {
        if (!confirm(`Delete ${tourPackage.title}?`)) {
            return;
        }

        router.delete(route('admin.tour-packages.destroy', tourPackage.uuid));
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-xl font-bold text-slate-900">
                        Tour Packages
                    </h1>
                    <p className="text-sm text-slate-500">
                        Manage package details, destinations, prices and publishing.
                    </p>
                </div>
            }
        >
            <Head title="Tour Packages" />

            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-3">
                    <div className="relative">
                        <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
                        <input
                            value={filters.search ?? ''}
                            onChange={(e) => updateFilter('search', e.target.value)}
                            placeholder="Search packages..."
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

                    <select
                        value={filters.tour_category_id ?? ''}
                        onChange={(e) => updateFilter('tour_category_id', e.target.value)}
                        className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                    >
                        <option value="">All Categories</option>
                        {categories.map((category) => (
                            <option key={category.id} value={category.id}>
                                {category.name}
                            </option>
                        ))}
                    </select>

                    <select
                        value={filters.is_featured ?? ''}
                        onChange={(e) => updateFilter('is_featured', e.target.value)}
                        className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                    >
                        <option value="">Featured?</option>
                        <option value="1">Featured Only</option>
                        <option value="0">Not Featured</option>
                    </select>

                    <select
                        value={filters.is_popular ?? ''}
                        onChange={(e) => updateFilter('is_popular', e.target.value)}
                        className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                    >
                        <option value="">Popular?</option>
                        <option value="1">Popular Only</option>
                        <option value="0">Not Popular</option>
                    </select>
                </div>

                {can(user, 'create tour packages') && (
                    <Link
                        href={route('admin.tour-packages.create')}
                        className="inline-flex items-center gap-2 rounded-xl bg-teal-800 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-teal-700"
                    >
                        <Plus className="h-4 w-4" />
                        Add Package
                    </Link>
                )}
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200">
                        <thead className="bg-slate-50">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Package
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Category
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Destinations
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Duration
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Price
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Flags
                                </th>
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Status
                                </th>
                                <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Actions
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-200 bg-white">
                            {tourPackages.data.length > 0 ? (
                                tourPackages.data.map((tourPackage) => (
                                    <tr key={tourPackage.uuid} className="hover:bg-slate-50">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-4">
                                                {tourPackage.cover_image ? (
                                                    <img
                                                        src={`/storage/${tourPackage.cover_image}`}
                                                        alt={tourPackage.title}
                                                        className="h-16 w-24 rounded-xl object-cover"
                                                    />
                                                ) : (
                                                    <div className="flex h-16 w-24 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
                                                        <ImageIcon className="h-5 w-5" />
                                                    </div>
                                                )}

                                                <div>
                                                    <p className="font-bold text-slate-900">
                                                        {tourPackage.title}
                                                    </p>
                                                    <p className="text-xs text-slate-500">
                                                        /{tourPackage.slug}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>

                                        <td className="px-6 py-4 text-sm text-slate-600">
                                            {tourPackage.category?.name ?? '-'}
                                        </td>

                                        <td className="px-6 py-4">
                                            <div className="flex max-w-xs flex-wrap gap-1">
                                                {tourPackage.destinations?.length > 0 ? (
                                                    tourPackage.destinations.map((destination) => (
                                                        <Badge key={destination.uuid}>
                                                            {destination.name}
                                                        </Badge>
                                                    ))
                                                ) : (
                                                    <span className="text-sm text-slate-400">-</span>
                                                )}
                                            </div>
                                        </td>

                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2 text-sm text-slate-600">
                                                <CalendarDays className="h-4 w-4 text-slate-400" />
                                                {tourPackage.duration_days}D / {tourPackage.duration_nights}N
                                            </div>
                                        </td>

                                        <td className="px-6 py-4 text-sm font-semibold text-slate-800">
                                            {tourPackage.starting_price
                                                ? `${tourPackage.currency} ${tourPackage.starting_price}`
                                                : '-'}
                                        </td>

                                        <td className="px-6 py-4">
                                            <div className="flex flex-wrap gap-1">
                                                {tourPackage.is_featured && (
                                                    <Badge color="teal">
                                                        <Star className="mr-1 h-3 w-3" />
                                                        Featured
                                                    </Badge>
                                                )}

                                                {tourPackage.is_popular && (
                                                    <Badge color="purple">Popular</Badge>
                                                )}

                                                {!tourPackage.is_featured && !tourPackage.is_popular && (
                                                    <span className="text-sm text-slate-400">-</span>
                                                )}
                                            </div>
                                        </td>

                                        <td className="px-6 py-4">
                                            {tourPackage.status === 'active' && (
                                                <Badge color="green">Active</Badge>
                                            )}
                                            {tourPackage.status === 'inactive' && (
                                                <Badge color="amber">Inactive</Badge>
                                            )}
                                            {tourPackage.status === 'draft' && (
                                                <Badge>Draft</Badge>
                                            )}
                                        </td>

                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                {can(user, 'edit tour packages') && (
                                                    <Link
                                                        href={route(
                                                            'admin.tour-packages.edit',
                                                            tourPackage.uuid
                                                        )}
                                                        className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
                                                    >
                                                        <Edit className="h-4 w-4" />
                                                    </Link>
                                                )}

                                                {can(user, 'delete tour packages') && (
                                                    <button
                                                        type="button"
                                                        onClick={() => destroy(tourPackage)}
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
                                        colSpan="8"
                                        className="px-6 py-12 text-center text-sm text-slate-500"
                                    >
                                        No tour packages found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {tourPackages.links?.length > 3 && (
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-6 py-4">
                        <p className="text-sm text-slate-500">
                            Showing {tourPackages.from} to {tourPackages.to} of{' '}
                            {tourPackages.total} results
                        </p>

                        <div className="flex flex-wrap gap-2">
                            {tourPackages.links.map((link, index) => (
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
