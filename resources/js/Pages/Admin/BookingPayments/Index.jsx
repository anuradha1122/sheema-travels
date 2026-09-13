import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { can } from '@/Utils/can';
import {
    CreditCard,
    Edit,
    FileText,
    Plus,
    Search,
    Trash2,
} from 'lucide-react';

export default function Index({
    payments = {},
    filters = {},
    paymentTypes = {},
    statuses = {},
    paymentMethods = {},
}) {
    const { props } = usePage();
    const user = props.auth?.user;
    const data = payments?.data ?? [];

    const submitFilters = (event) => {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        router.get(route('admin.booking-payments.index'), {
            search: formData.get('search') || '',
            payment_type: formData.get('payment_type') || '',
            status: formData.get('status') || '',
            payment_method: formData.get('payment_method') || '',
        }, {
            preserveScroll: true,
            preserveState: true,
        });
    };

    const deletePayment = (payment) => {
        if (!window.confirm('Delete this payment record?')) return;

        router.delete(route('admin.booking-payments.destroy', payment.uuid), {
            preserveScroll: true,
        });
    };

    const statusClass = (status) => {
        const classes = {
            pending: 'bg-gray-100 text-gray-700',
            received: 'bg-blue-100 text-blue-700',
            verified: 'bg-green-100 text-green-700',
            rejected: 'bg-red-100 text-red-700',
            refunded: 'bg-purple-100 text-purple-700',
        };

        return classes[status] ?? 'bg-gray-100 text-gray-700';
    };

    return (
        <AdminLayout
            user={user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Booking Payments
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Track deposits, balances, full payments, refunds and adjustments.
                    </p>
                </div>
            }
        >
            <Head title="Booking Payments" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl space-y-6 sm:px-6 lg:px-8">
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                            <div>
                                <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
                                    <CreditCard className="h-5 w-5 text-indigo-600" />
                                    Payment Tracking
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Keep customer payment records attached to tour bookings and internal plans.
                                </p>
                            </div>

                            {can(user, 'create booking payments') && (
                                <Link
                                    href={route('admin.booking-payments.create')}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
                                >
                                    <Plus className="h-4 w-4" />
                                    Add Payment
                                </Link>
                            )}
                        </div>

                        <form onSubmit={submitFilters} className="mt-6 grid gap-4 md:grid-cols-4">
                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Search
                                </label>
                                <div className="relative">
                                    <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                                    <input
                                        type="text"
                                        name="search"
                                        defaultValue={filters.search ?? ''}
                                        placeholder="Customer, package, reference..."
                                        className="w-full rounded-xl border-gray-300 pl-9 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    />
                                </div>
                            </div>

                            <SelectFilter label="Payment Type" name="payment_type" value={filters.payment_type} options={paymentTypes} />
                            <SelectFilter label="Status" name="status" value={filters.status} options={statuses} />
                            <SelectFilter label="Method" name="payment_method" value={filters.payment_method} options={paymentMethods} />

                            <div className="md:col-span-4">
                                <button
                                    type="submit"
                                    className="rounded-xl bg-gray-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-gray-800"
                                >
                                    Apply Filters
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 text-sm">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-4 py-3 text-left font-semibold text-gray-600">Customer</th>
                                        <th className="px-4 py-3 text-left font-semibold text-gray-600">Package</th>
                                        <th className="px-4 py-3 text-left font-semibold text-gray-600">Payment</th>
                                        <th className="px-4 py-3 text-left font-semibold text-gray-600">Method</th>
                                        <th className="px-4 py-3 text-left font-semibold text-gray-600">Status</th>
                                        <th className="px-4 py-3 text-left font-semibold text-gray-600">Proof</th>
                                        <th className="px-4 py-3 text-right font-semibold text-gray-600">Actions</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100 bg-white">
                                    {data.length === 0 && (
                                        <tr>
                                            <td colSpan="7" className="px-4 py-10 text-center text-gray-500">
                                                No payment records found. Money has vanished from the narrative.
                                            </td>
                                        </tr>
                                    )}

                                    {data.map((payment) => {
                                        const booking = payment.tour_booking;
                                        const tourPackage = booking?.tour_package;

                                        return (
                                            <tr key={payment.id} className="hover:bg-gray-50">
                                                <td className="px-4 py-4">
                                                    <div className="font-semibold text-gray-900">
                                                        {booking?.customer_name ?? '-'}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        {booking?.customer_email ?? '-'}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        {booking?.customer_phone ?? '-'}
                                                    </div>
                                                </td>

                                                <td className="px-4 py-4">
                                                    <div className="font-medium text-gray-900">
                                                        {tourPackage?.title ?? '-'}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        Travel: {booking?.travel_date ?? '-'}
                                                    </div>
                                                </td>

                                                <td className="px-4 py-4">
                                                    <div className="font-semibold text-gray-900">
                                                        {payment.currency} {payment.amount}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        {paymentTypes[payment.payment_type] ?? payment.payment_type}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        {payment.payment_date ?? '-'}
                                                    </div>
                                                </td>

                                                <td className="px-4 py-4">
                                                    <div className="text-gray-900">
                                                        {paymentMethods[payment.payment_method] ?? '-'}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        Ref: {payment.transaction_reference ?? '-'}
                                                    </div>
                                                </td>

                                                <td className="px-4 py-4">
                                                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusClass(payment.status)}`}>
                                                        {statuses[payment.status] ?? payment.status}
                                                    </span>
                                                </td>

                                                <td className="px-4 py-4">
                                                    {payment.payment_proof_url ? (
                                                        <a
                                                            href={payment.payment_proof_url}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                            className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-800"
                                                        >
                                                            <FileText className="h-4 w-4" />
                                                            View
                                                        </a>
                                                    ) : (
                                                        <span className="text-gray-400">-</span>
                                                    )}
                                                </td>

                                                <td className="px-4 py-4 text-right">
                                                    <div className="flex justify-end gap-2">
                                                        {can(user, 'edit booking payments') && (
                                                            <Link
                                                                href={route('admin.booking-payments.edit', payment.uuid)}
                                                                className="inline-flex rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-100"
                                                            >
                                                                <Edit className="h-4 w-4" />
                                                            </Link>
                                                        )}

                                                        {can(user, 'delete booking payments') && (
                                                            <button
                                                                type="button"
                                                                onClick={() => deletePayment(payment)}
                                                                className="inline-flex rounded-lg border border-red-200 p-2 text-red-600 transition hover:bg-red-50"
                                                            >
                                                                <Trash2 className="h-4 w-4" />
                                                            </button>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        {payments?.links?.length > 0 && (
                            <div className="border-t border-gray-100 px-4 py-4">
                                <div className="flex flex-wrap gap-2">
                                    {payments.links.map((link, index) => (
                                        <Link
                                            key={index}
                                            href={link.url ?? '#'}
                                            preserveScroll
                                            preserveState
                                            className={`rounded-lg px-3 py-1 text-sm ${
                                                link.active
                                                    ? 'bg-indigo-600 text-white'
                                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                            } ${!link.url ? 'pointer-events-none opacity-50' : ''}`}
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

function SelectFilter({ label, name, value, options }) {
    return (
        <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
                {label}
            </label>
            <select
                name={name}
                defaultValue={value ?? ''}
                className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            >
                <option value="">All</option>
                {Object.entries(options).map(([key, optionLabel]) => (
                    <option key={key} value={key}>
                        {optionLabel}
                    </option>
                ))}
            </select>
        </div>
    );
}
