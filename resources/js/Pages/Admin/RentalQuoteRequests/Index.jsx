import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';
import {
    CalendarDays,
    Edit,
    Mail,
    MapPin,
    Phone,
    Search,
    Trash2,
} from 'lucide-react';

const statusClasses = {
    new: 'bg-blue-50 text-blue-700 ring-blue-100',
    contacted: 'bg-amber-50 text-amber-700 ring-amber-100',
    quoted: 'bg-purple-50 text-purple-700 ring-purple-100',
    confirmed: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
    cancelled: 'bg-red-50 text-red-700 ring-red-100',
};

export default function Index({
    rentalQuoteRequests,
    filters = {},
    statusOptions = {},
}) {
    const updateFilter = (key, value) => {
        router.get(
            route('admin.rental-quote-requests.index'),
            {
                ...filters,
                [key]: value,
            },
            {
                preserveScroll: true,
                preserveState: true,
                replace: true,
            }
        );
    };

    const destroy = (requestItem) => {
        if (!confirm(`Delete request ${requestItem.quote_reference}?`)) {
            return;
        }

        router.delete(route('admin.rental-quote-requests.destroy', requestItem.uuid), {
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-xl font-bold text-slate-900">
                        Rental Quote Requests
                    </h1>
                    <p className="text-sm text-slate-500">
                        Process customer rental service enquiries and quotation requests.
                    </p>
                </div>
            }
        >
            <Head title="Rental Quote Requests" />

            <div className="space-y-6">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="grid gap-4 md:grid-cols-4">
                        <div>
                            <label className="mb-2 block text-sm font-bold text-slate-700">
                                Search
                            </label>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                <input
                                    type="text"
                                    value={filters.search || ''}
                                    onChange={(e) => updateFilter('search', e.target.value)}
                                    placeholder="Reference, customer, phone..."
                                    className="w-full rounded-xl border border-slate-300 py-3 pl-10 pr-4 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-bold text-slate-700">
                                Status
                            </label>
                            <select
                                value={filters.status || ''}
                                onChange={(e) => updateFilter('status', e.target.value)}
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                            >
                                <option value="">All Status</option>
                                {Object.entries(statusOptions).map(([value, label]) => (
                                    <option key={value} value={value}>
                                        {label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-bold text-slate-700">
                                Pickup From
                            </label>
                            <input
                                type="date"
                                value={filters.pickup_date_from || ''}
                                onChange={(e) => updateFilter('pickup_date_from', e.target.value)}
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-bold text-slate-700">
                                Pickup To
                            </label>
                            <input
                                type="date"
                                value={filters.pickup_date_to || ''}
                                onChange={(e) => updateFilter('pickup_date_to', e.target.value)}
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                            />
                        </div>
                    </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-slate-200">
                            <thead className="bg-slate-50">
                                <tr>
                                    <Th>Reference</Th>
                                    <Th>Customer</Th>
                                    <Th>Vehicle</Th>
                                    <Th>Route</Th>
                                    <Th>Pickup</Th>
                                    <Th>Status</Th>
                                    <Th align="right">Actions</Th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100 bg-white">
                                {rentalQuoteRequests.data.map((requestItem) => (
                                    <tr key={requestItem.id} className="hover:bg-slate-50">
                                        <Td>
                                            <div className="font-black text-slate-950">
                                                {requestItem.quote_reference}
                                            </div>
                                            <div className="mt-1 text-xs font-semibold text-slate-500">
                                                {requestItem.created_at}
                                            </div>
                                        </Td>

                                        <Td>
                                            <div className="font-bold text-slate-900">
                                                {requestItem.customer_name}
                                            </div>
                                            {requestItem.customer_email && (
                                                <div className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                                                    <Mail className="h-3 w-3" />
                                                    {requestItem.customer_email}
                                                </div>
                                            )}
                                            <div className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                                                <Phone className="h-3 w-3" />
                                                {requestItem.country_code} {requestItem.customer_phone}
                                            </div>
                                        </Td>

                                        <Td>
                                            <div className="font-bold text-slate-900">
                                                {requestItem.rental_vehicle?.name || 'Not selected'}
                                            </div>
                                            <div className="text-xs font-semibold text-slate-500">
                                                {requestItem.rental_vehicle?.vehicle_type || '-'}
                                            </div>
                                        </Td>

                                        <Td>
                                            <div className="flex items-start gap-2 text-sm font-semibold text-slate-700">
                                                <MapPin className="mt-0.5 h-4 w-4 text-teal-700" />
                                                <div>
                                                    <div>{requestItem.pickup_location}</div>
                                                    <div className="text-slate-400">→</div>
                                                    <div>{requestItem.dropoff_location}</div>
                                                </div>
                                            </div>
                                        </Td>

                                        <Td>
                                            <div className="flex items-start gap-2 text-sm font-semibold text-slate-700">
                                                <CalendarDays className="mt-0.5 h-4 w-4 text-teal-700" />
                                                <div>
                                                    <div>{requestItem.pickup_date}</div>
                                                    <div className="text-xs text-slate-500">
                                                        {requestItem.pickup_time}
                                                    </div>
                                                </div>
                                            </div>
                                        </Td>

                                        <Td>
                                            <span
                                                className={`inline-flex rounded-full px-3 py-1 text-xs font-black uppercase ring-1 ${
                                                    statusClasses[requestItem.status] ||
                                                    'bg-slate-100 text-slate-700 ring-slate-200'
                                                }`}
                                            >
                                                {statusOptions[requestItem.status] || requestItem.status}
                                            </span>
                                        </Td>

                                        <Td align="right">
                                            <div className="flex justify-end gap-2">
                                                <Link
                                                    href={route('admin.rental-quote-requests.edit', requestItem.uuid)}
                                                    className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 hover:text-teal-700"
                                                >
                                                    <Edit className="h-4 w-4" />
                                                </Link>

                                                <button
                                                    type="button"
                                                    onClick={() => destroy(requestItem)}
                                                    className="rounded-xl border border-red-200 p-2 text-red-600 hover:bg-red-50"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </Td>
                                    </tr>
                                ))}

                                {rentalQuoteRequests.data.length === 0 && (
                                    <tr>
                                        <td colSpan="7" className="px-6 py-10 text-center">
                                            <h3 className="text-lg font-black text-slate-900">
                                                No rental quote requests found
                                            </h3>
                                            <p className="mt-2 text-sm text-slate-500">
                                                Customer rental requests will appear here.
                                            </p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}

function Th({ children, align = 'left' }) {
    return (
        <th
            className={`px-6 py-4 text-${align} text-xs font-black uppercase tracking-wide text-slate-500`}
        >
            {children}
        </th>
    );
}

function Td({ children, align = 'left' }) {
    return (
        <td className={`px-6 py-4 align-top text-${align} text-sm`}>
            {children}
        </td>
    );
}
