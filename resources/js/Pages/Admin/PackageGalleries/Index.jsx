import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    Edit,
    Image as ImageIcon,
    Plus,
    Search,
    Trash2,
} from 'lucide-react';
import { can } from '@/Utils/can';

function Badge({ children, color = 'slate' }) {
    const colors = {
        green: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        amber: 'bg-amber-50 text-amber-700 border-amber-200',
        slate: 'bg-slate-50 text-slate-700 border-slate-200',
        teal: 'bg-teal-50 text-teal-700 border-teal-200',
    };

    return (
        <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${colors[color]}`}>
            {children}
        </span>
    );
}

export default function Index({
    packageGalleries,
    filters,
    statusOptions,
    tourPackages,
}) {
    const { auth } = usePage().props;
    const user = auth.user;

    const updateFilter = (key, value) => {
        router.get(
            route('admin.package-galleries.index'),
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

    const destroy = (packageGallery) => {
        if (!confirm('Delete this gallery image?')) {
            return;
        }

        router.delete(
            route('admin.package-galleries.destroy', packageGallery.uuid)
        );
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-xl font-bold text-slate-900">
                        Package Gallery
                    </h1>
                    <p className="text-sm text-slate-500">
                        Manage package gallery images used in public tour pages.
                    </p>
                </div>
            }
        >
            <Head title="Package Gallery" />

            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-3">
                    <div className="relative">
                        <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
                        <input
                            value={filters.search ?? ''}
                            onChange={(e) => updateFilter('search', e.target.value)}
                            placeholder="Search captions or packages..."
                            className="w-72 rounded-xl border border-slate-300 py-2.5 pl-10 pr-4 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                        />
                    </div>

                    <select
                        value={filters.tour_package_id ?? ''}
                        onChange={(e) => updateFilter('tour_package_id', e.target.value)}
                        className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                    >
                        <option value="">All Packages</option>
                        {tourPackages.map((tourPackage) => (
                            <option key={tourPackage.id} value={tourPackage.id}>
                                {tourPackage.title}
                            </option>
                        ))}
                    </select>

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

                {can(user, 'create package galleries') && (
                    <Link
                        href={route('admin.package-galleries.create', {
                            tour_package_id: filters.tour_package_id ?? '',
                        })}
                        className="inline-flex items-center gap-2 rounded-xl bg-teal-800 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-teal-700"
                    >
                        <Plus className="h-4 w-4" />
                        Add Gallery Image
                    </Link>
                )}
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {packageGalleries.data.length > 0 ? (
                    packageGalleries.data.map((item) => (
                        <div
                            key={item.uuid}
                            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                        >
                            {item.image ? (
                                <img
                                    src={`/storage/${item.image}`}
                                    alt={item.caption ?? 'Gallery image'}
                                    className="h-56 w-full object-cover"
                                />
                            ) : (
                                <div className="flex h-56 w-full items-center justify-center bg-slate-100 text-slate-400">
                                    <ImageIcon className="h-10 w-10" />
                                </div>
                            )}

                            <div className="p-5">
                                <div className="mb-3 flex items-center justify-between gap-3">
                                    {item.status === 'active' ? (
                                        <Badge color="green">Active</Badge>
                                    ) : (
                                        <Badge color="amber">Inactive</Badge>
                                    )}

                                    <Badge color="teal">
                                        Sort: {item.sort_order}
                                    </Badge>
                                </div>

                                <h3 className="font-bold text-slate-900">
                                    {item.caption || 'No caption'}
                                </h3>

                                <p className="mt-2 text-sm text-slate-500">
                                    {item.tour_package?.title ?? '-'}
                                </p>

                                <div className="mt-5 flex justify-end gap-2">
                                    {can(user, 'edit package galleries') && (
                                        <Link
                                            href={route(
                                                'admin.package-galleries.edit',
                                                item.uuid
                                            )}
                                            className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
                                        >
                                            <Edit className="h-4 w-4" />
                                        </Link>
                                    )}

                                    {can(user, 'delete package galleries') && (
                                        <button
                                            type="button"
                                            onClick={() => destroy(item)}
                                            className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 md:col-span-2 xl:col-span-3">
                        No gallery images found.
                    </div>
                )}
            </div>

            {packageGalleries.links?.length > 3 && (
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-6 py-4 shadow-sm">
                    <p className="text-sm text-slate-500">
                        Showing {packageGalleries.from} to {packageGalleries.to} of{' '}
                        {packageGalleries.total} results
                    </p>

                    <div className="flex flex-wrap gap-2">
                        {packageGalleries.links.map((link, index) => (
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
        </AdminLayout>
    );
}
