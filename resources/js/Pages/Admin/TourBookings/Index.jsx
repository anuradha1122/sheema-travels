import AdminLayout from '@/Layouts/AdminLayout';
import { can } from '@/Utils/can';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    CalendarDays,
    Edit,
    Search,
    Trash2,
} from 'lucide-react';
import { useState } from 'react';

export default function Index({
    tourBookings,
    filters,
    bookingStatuses,
    paymentStatuses,
    tourPackages,
}) {
    const { props } = usePage();
    const user = props.auth?.user;

    const [form, setForm] = useState({
        search: filters.search || '',
        booking_status: filters.booking_status || '',
        payment_status: filters.payment_status || '',
        tour_package_id: filters.tour_package_id || '',
        date_from: filters.date_from || '',
        date_to: filters.date_to || '',
    });

    const submit = (e) => {
        e.preventDefault();

        router.get(route('admin.tour-bookings.index'), form, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const reset = () => {
        router.get(route('admin.tour-bookings.index'));
    };

    const destroy = (booking) => {
        if (!confirm(`Delete booking request from "${booking.customer_name}"?`)) {
            return;
        }

        router.delete(route('admin.tour-bookings.destroy', booking.uuid), {
            preserveScroll: true,
        });
    };

    const bookingStatusClass = (status) => {
        const classes = {
            pending: 'bg-amber-100 text-amber-700',
            reviewed: 'bg-blue-100 text-blue-700',
            confirmed: 'bg-emerald-100 text-emerald-700',
            cancelled: 'bg-red-100 text-red-700',
            completed: 'bg-slate-900 text-white',
        };

        return classes[status] || 'bg-slate-100 text-slate-700';
    };

    const paymentStatusClass = (status) => {
        const classes = {
            unpaid: 'bg-red-100 text-red-700',
            'deposit paid': 'bg-amber-100 text-amber-700',
            paid: 'bg-emerald-100 text-emerald-700',
            refunded: 'bg-slate-100 text-slate-700',
        };

        return classes[status] || 'bg-slate-100 text-slate-700';
    };

    return (
        <AdminLayout
            user={user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Tour Bookings
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage customer booking requests, confirmations, and payment status.
                    </p>
                </div>
            }
        >
            <Head title="Tour Bookings" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl space-y-6 sm:px-6 lg:px-8">
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                            Booking Requests
                        </h3>
                        <p className="text-sm text-gray-500">
                            Review submitted tour bookings and update their progress.
                        </p>
                    </div>

                    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
                        <form onSubmit={submit} className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Search
                                </label>
                                <div className="relative">
                                    <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                                    <input
                                        type="text"
                                        value={form.search}
                                        onChange={(e) => setForm({ ...form, search: e.target.value })}
                                        className="w-full rounded-xl border-gray-300 pl-9 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                        placeholder="Name, email, phone..."
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Booking Status
                                </label>
                                <select
                                    value={form.booking_status}
                                    onChange={(e) => setForm({ ...form, booking_status: e.target.value })}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                >
                                    <option value="">All statuses</option>
                                    {Object.entries(bookingStatuses).map(([value, label]) => (
                                        <option key={value} value={value}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Payment
                                </label>
                                <select
                                    value={form.payment_status}
                                    onChange={(e) => setForm({ ...form, payment_status: e.target.value })}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                >
                                    <option value="">All payments</option>
                                    {Object.entries(paymentStatuses).map(([value, label]) => (
                                        <option key={value} value={value}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Package
                                </label>
                                <select
                                    value={form.tour_package_id}
                                    onChange={(e) => setForm({ ...form, tour_package_id: e.target.value })}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                >
                                    <option value="">All packages</option>
                                    {tourPackages.map((tourPackage) => (
                                        <option key={tourPackage.id} value={tourPackage.id}>
                                            {tourPackage.title}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    From
                                </label>
                                <input
                                    type="date"
                                    value={form.date_from}
                                    onChange={(e) => setForm({ ...form, date_from: e.target.value })}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                />
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    To
                                </label>
                                <input
                                    type="date"
                                    value={form.date_to}
                                    onChange={(e) => setForm({ ...form, date_to: e.target.value })}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                />
                            </div>

                            <div className="flex gap-2 md:col-span-3 lg:col-span-6">
                                <button
                                    type="submit"
                                    className="rounded-xl bg-gray-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-gray-800"
                                >
                                    Filter
                                </button>

                                <button
                                    type="button"
                                    onClick={reset}
                                    className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                                >
                                    Reset
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-100">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Customer
                                        </th>
                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Package
                                        </th>
                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Travel Date
                                        </th>
                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Guests
                                        </th>
                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Status
                                        </th>
                                        <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Payment
                                        </th>
                                        <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100 bg-white">
                                    {tourBookings.data.length > 0 ? (
                                        tourBookings.data.map((booking) => (
                                            <tr key={booking.uuid} className="hover:bg-gray-50">
                                                <td className="px-4 py-4">
                                                    <div className="font-semibold text-gray-900">
                                                        {booking.customer_name}
                                                    </div>
                                                    <div className="text-sm text-gray-500">
                                                        {booking.email}
                                                    </div>
                                                    <div className="text-xs text-gray-400">
                                                        {booking.phone || 'No phone'} {booking.country ? `• ${booking.country}` : ''}
                                                    </div>
                                                </td>

                                                <td className="px-4 py-4">
                                                    <div className="text-sm font-semibold text-gray-900">
                                                        {booking.tour_package?.title || 'Package removed'}
                                                    </div>
                                                    {booking.offer && (
                                                        <div className="text-xs text-amber-700">
                                                            Offer: {booking.offer.title}
                                                        </div>
                                                    )}
                                                </td>

                                                <td className="px-4 py-4 text-sm text-gray-600">
                                                    <div className="inline-flex items-center gap-2">
                                                        <CalendarDays className="h-4 w-4 text-gray-400" />
                                                        <span>
                                                            {booking.travel_start_date || 'Not set'}
                                                        </span>
                                                    </div>
                                                    {booking.travel_end_date && (
                                                        <div className="mt-1 text-xs text-gray-400">
                                                            to {booking.travel_end_date}
                                                        </div>
                                                    )}
                                                </td>

                                                <td className="px-4 py-4 text-sm text-gray-600">
                                                    {booking.adults} adults
                                                    <br />
                                                    {booking.children} children
                                                </td>

                                                <td className="px-4 py-4">
                                                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${bookingStatusClass(booking.booking_status)}`}>
                                                        {bookingStatuses[booking.booking_status] || booking.booking_status}
                                                    </span>
                                                </td>

                                                <td className="px-4 py-4">
                                                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${paymentStatusClass(booking.payment_status)}`}>
                                                        {paymentStatuses[booking.payment_status] || booking.payment_status}
                                                    </span>
                                                </td>

                                                <td className="px-4 py-4 text-right">
                                                    <div className="flex justify-end gap-2">
                                                        {can(user, 'edit tour bookings') && (
                                                            <Link
                                                                href={route('admin.tour-bookings.edit', booking.uuid)}
                                                                className="inline-flex items-center rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-50 hover:text-amber-700"
                                                            >
                                                                <Edit className="h-4 w-4" />
                                                            </Link>
                                                        )}

                                                        {can(user, 'delete tour bookings') && (
                                                            <button
                                                                type="button"
                                                                onClick={() => destroy(booking)}
                                                                className="inline-flex items-center rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-red-50 hover:text-red-700"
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
                                            <td colSpan="7" className="px-4 py-12 text-center text-sm text-gray-500">
                                                No booking requests found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {tourBookings.links?.length > 3 && (
                            <div className="border-t border-gray-100 px-4 py-4">
                                <div className="flex flex-wrap gap-2">
                                    {tourBookings.links.map((link, index) => (
                                        <Link
                                            key={index}
                                            href={link.url || '#'}
                                            className={`rounded-lg px-3 py-1.5 text-sm ${
                                                link.active
                                                    ? 'bg-amber-600 text-white'
                                                    : link.url
                                                        ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                                        : 'cursor-not-allowed bg-gray-50 text-gray-400'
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
