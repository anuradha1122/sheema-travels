import AdminLayout from '@/Layouts/AdminLayout';
import { can } from '@/Utils/can';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    CalendarDays,
    Mail,
    MessageCircle,
    Pencil,
    Phone,
    Search,
    Trash2,
    User,
    Users,
    X,
} from 'lucide-react';
import { useState } from 'react';

function statusClass(status) {
    return {
        new: 'bg-blue-50 text-blue-700 ring-blue-600/20',
        contacted: 'bg-amber-50 text-amber-700 ring-amber-600/20',
        quoted: 'bg-purple-50 text-purple-700 ring-purple-600/20',
        confirmed: 'bg-green-50 text-green-700 ring-green-600/20',
        cancelled: 'bg-red-50 text-red-700 ring-red-600/20',
    }[status] || 'bg-slate-100 text-slate-700 ring-slate-500/20';
}

function formatDate(value) {
    if (!value) {
        return 'Not specified';
    }

    return new Date(value).toLocaleDateString();
}

export default function Index({
    quoteRequests,
    filters = {},
    statusOptions = {},
    packages = [],
}) {
    const { props } = usePage();
    const user = props.auth?.user;
    const flash = props.flash || {};

    const canEdit = can(user, 'edit quote requests');
    const canDelete = can(user, 'delete quote requests');

    const [search, setSearch] = useState(filters.search || '');
    const [status, setStatus] = useState(filters.status || '');
    const [tourPackageId, setTourPackageId] = useState(filters.tour_package_id || '');
    const [travelDateFrom, setTravelDateFrom] = useState(filters.travel_date_from || '');
    const [travelDateTo, setTravelDateTo] = useState(filters.travel_date_to || '');

    const applyFilters = (e) => {
        e.preventDefault();

        router.get(
            route('admin.quote-requests.index'),
            {
                search,
                status,
                tour_package_id: tourPackageId,
                travel_date_from: travelDateFrom,
                travel_date_to: travelDateTo,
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
        setTourPackageId('');
        setTravelDateFrom('');
        setTravelDateTo('');

        router.get(
            route('admin.quote-requests.index'),
            {},
            {
                preserveState: true,
                replace: true,
            }
        );
    };

    const destroy = (quoteRequest) => {
        if (!confirm(`Delete quote request from "${quoteRequest.customer_name}"?`)) {
            return;
        }

        router.delete(route('admin.quote-requests.destroy', quoteRequest.uuid), {
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-xl font-bold text-slate-900">
                        Quote Requests
                    </h1>
                    <p className="text-sm text-slate-500">
                        Manage customer package inquiries and quotation statuses.
                    </p>
                </div>
            }
        >
            <Head title="Quote Requests" />

            <div className="space-y-6">
                {flash.success && (
                    <div className="rounded-2xl border border-teal-200 bg-teal-50 px-5 py-4 text-sm font-semibold text-teal-800">
                        {flash.success}
                    </div>
                )}

                {flash.error && (
                    <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-semibold text-red-700">
                        {flash.error}
                    </div>
                )}

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center gap-2">
                        <MessageCircle className="h-5 w-5 text-teal-700" />
                        <h2 className="text-lg font-bold text-slate-900">
                            Filter Quote Requests
                        </h2>
                    </div>

                    <form onSubmit={applyFilters} className="mt-5 grid gap-4 md:grid-cols-5">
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
                                    placeholder="Name, email, phone, country..."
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
                                Package
                            </label>
                            <select
                                value={tourPackageId}
                                onChange={(e) => setTourPackageId(e.target.value)}
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm shadow-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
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
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                From Date
                            </label>
                            <input
                                type="date"
                                value={travelDateFrom}
                                onChange={(e) => setTravelDateFrom(e.target.value)}
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm shadow-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                To Date
                            </label>
                            <input
                                type="date"
                                value={travelDateTo}
                                onChange={(e) => setTravelDateTo(e.target.value)}
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm shadow-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                            />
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
                    <div className="border-b border-slate-200 px-5 py-4">
                        <h2 className="text-lg font-bold text-slate-900">
                            Customer Quote Requests
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Showing {quoteRequests?.total || 0} request(s).
                        </p>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-slate-200">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                        Customer
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                        Package
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                        Travel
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
                                {quoteRequests.data?.length > 0 ? (
                                    quoteRequests.data.map((quoteRequest) => (
                                        <tr key={quoteRequest.uuid} className="hover:bg-slate-50">
                                            <td className="px-4 py-4 align-top">
                                                <div className="font-bold text-slate-900">
                                                    {quoteRequest.customer_name}
                                                </div>

                                                <div className="mt-2 space-y-1 text-sm text-slate-500">
                                                    {quoteRequest.customer_email && (
                                                        <p className="flex items-center gap-2">
                                                            <Mail className="h-4 w-4" />
                                                            {quoteRequest.customer_email}
                                                        </p>
                                                    )}

                                                    <p className="flex items-center gap-2">
                                                        <Phone className="h-4 w-4" />
                                                        {quoteRequest.customer_phone}
                                                    </p>

                                                    {quoteRequest.customer_country && (
                                                        <p className="flex items-center gap-2">
                                                            <User className="h-4 w-4" />
                                                            {quoteRequest.customer_country}
                                                        </p>
                                                    )}
                                                </div>
                                            </td>

                                            <td className="px-4 py-4 align-top text-sm text-slate-700">
                                                {quoteRequest.tour_package?.title || '-'}
                                            </td>

                                            <td className="px-4 py-4 align-top text-sm text-slate-700">
                                                <div className="space-y-2">
                                                    <p className="flex items-center gap-2">
                                                        <CalendarDays className="h-4 w-4 text-teal-700" />
                                                        {formatDate(quoteRequest.travel_date)}
                                                    </p>

                                                    <p className="flex items-center gap-2">
                                                        <Users className="h-4 w-4 text-teal-700" />
                                                        {quoteRequest.adults} adult(s), {quoteRequest.children || 0} child(ren)
                                                    </p>
                                                </div>
                                            </td>

                                            <td className="px-4 py-4 align-top">
                                                <span
                                                    className={`inline-flex rounded-full px-2 py-1 text-xs font-bold ring-1 ring-inset ${statusClass(quoteRequest.status)}`}
                                                >
                                                    {statusOptions[quoteRequest.status] || quoteRequest.status}
                                                </span>
                                            </td>

                                            <td className="px-4 py-4 align-top">
                                                <div className="flex justify-end gap-2">
                                                    {canEdit && (
                                                        <Link
                                                            href={route(
                                                                'admin.quote-requests.edit',
                                                                quoteRequest.uuid
                                                            )}
                                                            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                                                        >
                                                            <Pencil className="h-3.5 w-3.5" />
                                                            Edit
                                                        </Link>
                                                    )}

                                                    {canDelete && (
                                                        <button
                                                            type="button"
                                                            onClick={() => destroy(quoteRequest)}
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
                                            No quote requests found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {quoteRequests.links?.length > 3 && (
                        <div className="border-t border-slate-200 px-4 py-3">
                            <div className="flex flex-wrap gap-2">
                                {quoteRequests.links.map((link, index) => (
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
