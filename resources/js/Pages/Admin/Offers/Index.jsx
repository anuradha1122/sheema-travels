import AdminLayout from '@/Layouts/AdminLayout';
import { can } from '@/Utils/can';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    Edit,
    Filter,
    Plus,
    Search,
    Star,
    Tag,
    Trash2,
} from 'lucide-react';

export default function Index({
    offers,
    filters,
    statusOptions,
    discountTypeOptions,
    tourPackages,
}) {
    const { props } = usePage();
    const permissions = props.auth?.user?.permissions ?? [];

    const updateFilter = (key, value) => {
        router.get(
            route('admin.offers.index'),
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
        router.get(route('admin.offers.index'), {}, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const destroy = (offer) => {
        if (!confirm(`Delete offer "${offer.title}"?`)) {
            return;
        }

        router.delete(route('admin.offers.destroy', offer.uuid), {
            preserveScroll: true,
        });
    };

    const statusBadge = (status) => {
        const classes = {
            draft: 'bg-gray-100 text-gray-700',
            active: 'bg-green-100 text-green-700',
            expired: 'bg-red-100 text-red-700',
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

    const discountLabel = (offer) => {
        if (offer.discount_type === 'percentage' && offer.discount_value) {
            return `${parseFloat(offer.discount_value)}% OFF`;
        }

        if (offer.discount_type === 'fixed' && offer.discount_value) {
            return `Save ${parseFloat(offer.discount_value).toLocaleString()}`;
        }

        return 'Special Offer';
    };

    return (
        <AdminLayout
            user={props.auth?.user}
            header={
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-semibold leading-tight text-gray-800">
                            Offers / Promotions
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Manage travel promotions, seasonal discounts, and promo codes.
                        </p>
                    </div>

                    {can(permissions, 'create offers') && (
                        <Link
                            href={route('admin.offers.create')}
                            className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-amber-700"
                        >
                            <Plus className="h-4 w-4" />
                            New Offer
                        </Link>
                    )}
                </div>
            }
        >
            <Head title="Offers / Promotions" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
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
                                        placeholder="Title, slug, promo code..."
                                    />
                                </div>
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
                                    {Object.entries(statusOptions).map(([value, label]) => (
                                        <option key={value} value={value}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Discount
                                </label>
                                <select
                                    value={filters.discount_type ?? ''}
                                    onChange={(e) =>
                                        updateFilter('discount_type', e.target.value)
                                    }
                                    className="w-full rounded-xl border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                >
                                    <option value="">All</option>
                                    {Object.entries(discountTypeOptions).map(
                                        ([value, label]) => (
                                            <option key={value} value={value}>
                                                {label}
                                            </option>
                                        )
                                    )}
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

                        <div className="mt-4 grid gap-4 md:grid-cols-5">
                            <div className="md:col-span-4">
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Tour Package
                                </label>
                                <select
                                    value={filters.tour_package_id ?? ''}
                                    onChange={(e) =>
                                        updateFilter('tour_package_id', e.target.value)
                                    }
                                    className="w-full rounded-xl border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                >
                                    <option value="">All packages / general offers</option>
                                    {tourPackages.map((tourPackage) => (
                                        <option key={tourPackage.id} value={tourPackage.id}>
                                            {tourPackage.title}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="flex items-end">
                                <button
                                    type="button"
                                    onClick={resetFilters}
                                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                                >
                                    <Filter className="h-4 w-4" />
                                    Reset
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-100">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Offer
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Package
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Discount
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Dates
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
                                    {offers.data.length > 0 ? (
                                        offers.data.map((offer) => (
                                            <tr key={offer.id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-4">
                                                        <div className="h-14 w-20 overflow-hidden rounded-xl bg-gray-100">
                                                            {offer.featured_image ? (
                                                                <img
                                                                    src={`/storage/${offer.featured_image}`}
                                                                    alt={offer.title}
                                                                    className="h-full w-full object-cover"
                                                                />
                                                            ) : (
                                                                <div className="flex h-full w-full items-center justify-center">
                                                                    <Tag className="h-5 w-5 text-gray-400" />
                                                                </div>
                                                            )}
                                                        </div>

                                                        <div>
                                                            <div className="flex items-center gap-2">
                                                                <p className="font-semibold text-gray-900">
                                                                    {offer.title}
                                                                </p>
                                                                {offer.is_featured && (
                                                                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                                                                )}
                                                            </div>

                                                            <p className="text-sm text-gray-500">
                                                                /offers/{offer.slug}
                                                            </p>

                                                            {offer.promo_code && (
                                                                <p className="mt-1 inline-flex rounded-full bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-700">
                                                                    {offer.promo_code}
                                                                </p>
                                                            )}
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {offer.tour_package?.title ?? 'General offer'}
                                                </td>

                                                <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                                                    {discountLabel(offer)}
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    <div>
                                                        {offer.start_date ?? 'Anytime'}
                                                    </div>
                                                    <div>
                                                        to {offer.end_date ?? 'No end date'}
                                                    </div>
                                                </td>

                                                <td className="px-6 py-4">
                                                    {statusBadge(offer.status)}
                                                </td>

                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex justify-end gap-2">
                                                        {can(permissions, 'edit offers') && (
                                                            <Link
                                                                href={route(
                                                                    'admin.offers.edit',
                                                                    offer.uuid
                                                                )}
                                                                className="inline-flex items-center rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50"
                                                            >
                                                                <Edit className="h-4 w-4" />
                                                            </Link>
                                                        )}

                                                        {can(permissions, 'delete offers') && (
                                                            <button
                                                                type="button"
                                                                onClick={() => destroy(offer)}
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
                                                colSpan="6"
                                                className="px-6 py-12 text-center text-sm text-gray-500"
                                            >
                                                No offers found. The discount goblin is unemployed.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {offers.links && offers.links.length > 3 && (
                            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 px-6 py-4">
                                <p className="text-sm text-gray-500">
                                    Showing {offers.from} to {offers.to} of {offers.total}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {offers.links.map((link, index) => (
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
