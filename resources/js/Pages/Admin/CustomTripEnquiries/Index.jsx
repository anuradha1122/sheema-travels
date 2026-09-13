import AdminLayout from '@/Layouts/AdminLayout';
import { can } from '@/Utils/can';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    Edit,
    Filter,
    Search,
    Trash2,
    Users,
} from 'lucide-react';

export default function Index({
    enquiries,
    filters,
    statusOptions,
    travelStyleOptions,
    budgetRangeOptions,
}) {
    const { props } = usePage();
    const permissions = props.auth?.user?.permissions ?? [];

    const updateFilter = (key, value) => {
        router.get(
            route('admin.custom-trip-enquiries.index'),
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
        router.get(route('admin.custom-trip-enquiries.index'), {}, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const destroy = (enquiry) => {
        if (!confirm(`Delete custom trip enquiry from ${enquiry.customer_name}?`)) {
            return;
        }

        router.delete(route('admin.custom-trip-enquiries.destroy', enquiry.uuid), {
            preserveScroll: true,
        });
    };

    const statusBadge = (status) => {
        const classes = {
            new: 'bg-blue-100 text-blue-700',
            contacted: 'bg-indigo-100 text-indigo-700',
            planning: 'bg-amber-100 text-amber-700',
            quoted: 'bg-purple-100 text-purple-700',
            confirmed: 'bg-green-100 text-green-700',
            cancelled: 'bg-red-100 text-red-700',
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
            user={props.auth?.user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Custom Trip Enquiries
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage custom travel planning requests from public visitors.
                    </p>
                </div>
            }
        >
            <Head title="Custom Trip Enquiries" />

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
                                        placeholder="Name, email, phone, country..."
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
                                    {Object.entries(statusOptions).map(([key, label]) => (
                                        <option key={key} value={key}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Travel Style
                                </label>
                                <select
                                    value={filters.travel_style ?? ''}
                                    onChange={(e) =>
                                        updateFilter('travel_style', e.target.value)
                                    }
                                    className="w-full rounded-xl border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                >
                                    <option value="">All</option>
                                    {Object.entries(travelStyleOptions).map(([key, label]) => (
                                        <option key={key} value={key}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Budget
                                </label>
                                <select
                                    value={filters.budget_range ?? ''}
                                    onChange={(e) =>
                                        updateFilter('budget_range', e.target.value)
                                    }
                                    className="w-full rounded-xl border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                >
                                    <option value="">All</option>
                                    {Object.entries(budgetRangeOptions).map(([key, label]) => (
                                        <option key={key} value={key}>
                                            {label}
                                        </option>
                                    ))}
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
                                Reset Filters
                            </button>
                        </div>
                    </div>

                    <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-100">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Customer
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Trip
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Destinations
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
                                    {enquiries.data.length > 0 ? (
                                        enquiries.data.map((enquiry) => (
                                            <tr key={enquiry.id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4">
                                                    <p className="font-semibold text-gray-900">
                                                        {enquiry.customer_name}
                                                    </p>
                                                    <p className="text-sm text-gray-500">
                                                        {enquiry.email}
                                                    </p>
                                                    <p className="text-sm text-gray-500">
                                                        {enquiry.phone || 'No phone'} ·{' '}
                                                        {enquiry.country || 'No country'}
                                                    </p>
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    <div>
                                                        {enquiry.travel_start_date || 'No start'} to{' '}
                                                        {enquiry.travel_end_date || 'No end'}
                                                    </div>
                                                    <div className="mt-1 flex items-center gap-1 text-gray-500">
                                                        <Users className="h-4 w-4" />
                                                        {enquiry.adults} adults,{' '}
                                                        {enquiry.children} children
                                                    </div>
                                                    <div className="mt-1">
                                                        {travelStyleOptions[enquiry.travel_style] ??
                                                            enquiry.travel_style ??
                                                            'No style'}
                                                    </div>
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {enquiry.preferred_destinations?.length ? (
                                                        <div className="flex flex-wrap gap-1">
                                                            {enquiry.preferred_destinations.map(
                                                                (destination) => (
                                                                    <span
                                                                        key={destination}
                                                                        className="rounded-full bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-700"
                                                                    >
                                                                        {destination}
                                                                    </span>
                                                                )
                                                            )}
                                                        </div>
                                                    ) : (
                                                        'Not specified'
                                                    )}
                                                </td>

                                                <td className="px-6 py-4">
                                                    {statusBadge(enquiry.status)}
                                                </td>

                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex justify-end gap-2">
                                                        {can(
                                                            permissions,
                                                            'edit custom trip enquiries'
                                                        ) && (
                                                            <Link
                                                                href={route(
                                                                    'admin.custom-trip-enquiries.edit',
                                                                    enquiry.uuid
                                                                )}
                                                                className="inline-flex items-center rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50"
                                                            >
                                                                <Edit className="h-4 w-4" />
                                                            </Link>
                                                        )}

                                                        {can(
                                                            permissions,
                                                            'delete custom trip enquiries'
                                                        ) && (
                                                            <button
                                                                type="button"
                                                                onClick={() => destroy(enquiry)}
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
                                                No custom trip enquiries found. The itinerary elves
                                                are idle.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {enquiries.links?.length > 3 && (
                            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 px-6 py-4">
                                <p className="text-sm text-gray-500">
                                    Showing {enquiries.from} to {enquiries.to} of{' '}
                                    {enquiries.total}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {enquiries.links.map((link, index) => (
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
