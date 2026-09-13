import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import {
    AlertTriangle,
    BarChart3,
    CalendarDays,
    CheckCircle2,
    Clock3,
    CreditCard,
    Download,
    FileText,
    Filter,
    Plane,
    RefreshCcw,
    Star,
    Wallet,
    XCircle,
} from 'lucide-react';

function formatMoney(value, currency = 'USD') {
    const amount = Number(value || 0);

    return `${currency} ${amount.toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;
}

function formatNumber(value) {
    return Number(value || 0).toLocaleString();
}

function statusClass(status) {
    const value = String(status || '').toLowerCase();

    if (['confirmed', 'completed', 'paid', 'sent', 'issued', 'approved', 'active'].includes(value)) {
        return 'bg-emerald-100 text-emerald-700 ring-emerald-200';
    }

    if (['pending', 'new', 'draft', 'submitted', 'reviewed'].includes(value)) {
        return 'bg-amber-100 text-amber-700 ring-amber-200';
    }

    if (['cancelled', 'rejected', 'failed', 'expired'].includes(value)) {
        return 'bg-rose-100 text-rose-700 ring-rose-200';
    }

    return 'bg-slate-100 text-slate-700 ring-slate-200';
}

function StatCard({ title, value, subtitle, icon: Icon }) {
    return (
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-sm font-bold text-slate-500">{title}</p>
                    <p className="mt-2 text-3xl font-black text-slate-900">{value}</p>
                    {subtitle ? (
                        <p className="mt-1 text-xs font-semibold text-slate-500">{subtitle}</p>
                    ) : null}
                </div>

                <div className="rounded-2xl bg-slate-100 p-3 text-slate-700">
                    <Icon className="h-6 w-6" />
                </div>
            </div>
        </div>
    );
}

function MiniBarList({ title, items, labelKey = 'label', valueKey = 'total', emptyText = 'No data available.' }) {
    const max = Math.max(...items.map((item) => Number(item[valueKey] || 0)), 0);

    return (
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-base font-black text-slate-900">{title}</h3>

            <div className="mt-5 space-y-4">
                {items.length ? (
                    items.map((item, index) => {
                        const value = Number(item[valueKey] || 0);
                        const width = max > 0 ? Math.max((value / max) * 100, 5) : 0;

                        return (
                            <div key={`${item[labelKey]}-${index}`}>
                                <div className="mb-1 flex items-center justify-between gap-3 text-sm">
                                    <span className="font-bold text-slate-700">{item[labelKey]}</span>
                                    <span className="font-black text-slate-900">{formatNumber(value)}</span>
                                </div>
                                <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                                    <div
                                        className="h-full rounded-full bg-slate-900"
                                        style={{ width: `${width}%` }}
                                    />
                                </div>
                            </div>
                        );
                    })
                ) : (
                    <p className="rounded-2xl bg-slate-50 p-4 text-sm font-semibold text-slate-500">
                        {emptyText}
                    </p>
                )}
            </div>
        </div>
    );
}

function SectionHeader({ icon: Icon, title, description }) {
    return (
        <div className="mb-4 flex items-start gap-3">
            <div className="rounded-2xl bg-slate-900 p-3 text-white">
                <Icon className="h-5 w-5" />
            </div>
            <div>
                <h2 className="text-lg font-black text-slate-900">{title}</h2>
                {description ? (
                    <p className="mt-1 text-sm font-semibold text-slate-500">{description}</p>
                ) : null}
            </div>
        </div>
    );
}

export default function Index({
    filters,
    summary,
    statusOptions,
    paymentStatusOptions,
    packages,
    bookingStatusCounts,
    paymentStatusCounts,
    documentStatusCounts,
    monthlyBookings,
    packagePerformance,
    recentBookings,
    upcomingTours,
}) {
    const { props } = usePage();

    const { data, setData, get, processing } = useForm({
        date_from: filters?.date_from || '',
        date_to: filters?.date_to || '',
        status: filters?.status || '',
        payment_status: filters?.payment_status || '',
        tour_package_id: filters?.tour_package_id || '',
    });

    const submit = (event) => {
        event.preventDefault();

        get(route('admin.booking-reports.index'), {
            preserveScroll: true,
            preserveState: true,
        });
    };

    const resetFilters = () => {
        router.get(route('admin.booking-reports.index'));
    };

    return (
        <AdminLayout
            user={props.auth?.user}
            header={
                <div>
                    <h2 className="text-xl font-black leading-tight text-slate-900">
                        Booking Reports Dashboard
                    </h2>
                    <p className="mt-1 text-sm font-semibold text-slate-500">
                        Operational overview for bookings, payments, documents, upcoming tours, and feedback.
                    </p>
                </div>
            }
        >
            <Head title="Booking Reports Dashboard" />

            <div className="space-y-8">
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                            <h1 className="text-2xl font-black text-slate-900">
                                Booking Operations Report
                            </h1>
                            <p className="mt-1 text-sm font-semibold text-slate-500">
                                Filter the data and review the business side without opening fifteen browser tabs like a medieval accountant.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => window.print()}
                            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 text-sm font-black text-white shadow-sm hover:bg-slate-800"
                        >
                            <Download className="h-4 w-4" />
                            Print / Save PDF
                        </button>
                    </div>

                    <form onSubmit={submit} className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-6">
                        <div>
                            <label className="mb-1 block text-xs font-black uppercase tracking-wide text-slate-500">
                                From
                            </label>
                            <input
                                type="date"
                                value={data.date_from}
                                onChange={(event) => setData('date_from', event.target.value)}
                                className="w-full rounded-2xl border-slate-200 text-sm font-semibold shadow-sm focus:border-slate-900 focus:ring-slate-900"
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-black uppercase tracking-wide text-slate-500">
                                To
                            </label>
                            <input
                                type="date"
                                value={data.date_to}
                                onChange={(event) => setData('date_to', event.target.value)}
                                className="w-full rounded-2xl border-slate-200 text-sm font-semibold shadow-sm focus:border-slate-900 focus:ring-slate-900"
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-black uppercase tracking-wide text-slate-500">
                                Booking Status
                            </label>
                            <select
                                value={data.status}
                                onChange={(event) => setData('status', event.target.value)}
                                className="w-full rounded-2xl border-slate-200 text-sm font-semibold shadow-sm focus:border-slate-900 focus:ring-slate-900"
                            >
                                <option value="">All statuses</option>
                                {statusOptions.map((option) => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-black uppercase tracking-wide text-slate-500">
                                Payment Status
                            </label>
                            <select
                                value={data.payment_status}
                                onChange={(event) => setData('payment_status', event.target.value)}
                                className="w-full rounded-2xl border-slate-200 text-sm font-semibold shadow-sm focus:border-slate-900 focus:ring-slate-900"
                            >
                                <option value="">All payment statuses</option>
                                {paymentStatusOptions.map((option) => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-black uppercase tracking-wide text-slate-500">
                                Package
                            </label>
                            <select
                                value={data.tour_package_id}
                                onChange={(event) => setData('tour_package_id', event.target.value)}
                                className="w-full rounded-2xl border-slate-200 text-sm font-semibold shadow-sm focus:border-slate-900 focus:ring-slate-900"
                            >
                                <option value="">All packages</option>
                                {packages.map((tourPackage) => (
                                    <option key={tourPackage.id} value={tourPackage.id}>
                                        {tourPackage.title}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="flex items-end gap-2">
                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-500 px-4 py-3 text-sm font-black text-white shadow-sm hover:bg-amber-600 disabled:opacity-60"
                            >
                                <Filter className="h-4 w-4" />
                                Filter
                            </button>

                            <button
                                type="button"
                                onClick={resetFilters}
                                className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-700 shadow-sm hover:bg-slate-50"
                            >
                                <RefreshCcw className="h-4 w-4" />
                            </button>
                        </div>
                    </form>
                </div>

                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                    <StatCard
                        title="Total Bookings"
                        value={formatNumber(summary.total_bookings)}
                        subtitle="Filtered booking count"
                        icon={Plane}
                    />
                    <StatCard
                        title="Confirmed"
                        value={formatNumber(summary.confirmed_bookings)}
                        subtitle="Bookings marked confirmed"
                        icon={CheckCircle2}
                    />
                    <StatCard
                        title="Pending / New"
                        value={formatNumber(summary.pending_bookings)}
                        subtitle="Needs admin attention"
                        icon={Clock3}
                    />
                    <StatCard
                        title="Cancelled / Rejected"
                        value={formatNumber(summary.cancelled_bookings)}
                        subtitle="Lost or rejected bookings"
                        icon={XCircle}
                    />
                </div>

                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                    <StatCard
                        title="Expected Revenue"
                        value={formatMoney(summary.expected_revenue, summary.currency)}
                        subtitle="From booking final price"
                        icon={Wallet}
                    />
                    <StatCard
                        title="Received Payments"
                        value={formatMoney(summary.received_payments, summary.currency)}
                        subtitle="Paid / completed payments"
                        icon={CreditCard}
                    />
                    <StatCard
                        title="Outstanding Balance"
                        value={formatMoney(summary.outstanding_balance, summary.currency)}
                        subtitle="Amount still due"
                        icon={AlertTriangle}
                    />
                    <StatCard
                        title="Average Feedback"
                        value={`${summary.average_feedback_rating || 0}/5`}
                        subtitle={`${formatNumber(summary.feedback_count)} feedback entries`}
                        icon={Star}
                    />
                </div>

                <div className="grid gap-5 xl:grid-cols-3">
                    <MiniBarList
                        title="Booking Status"
                        items={bookingStatusCounts}
                    />
                    <MiniBarList
                        title="Payment Status"
                        items={paymentStatusCounts}
                    />
                    <MiniBarList
                        title="Document Status"
                        items={documentStatusCounts}
                    />
                </div>

                <div className="grid gap-5 xl:grid-cols-2">
                    <MiniBarList
                        title="Monthly Bookings"
                        items={monthlyBookings}
                    />

                    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                        <h3 className="text-base font-black text-slate-900">Package Performance</h3>

                        <div className="mt-5 overflow-x-auto">
                            <table className="min-w-full divide-y divide-slate-200 text-sm">
                                <thead>
                                    <tr className="text-left text-xs font-black uppercase tracking-wide text-slate-500">
                                        <th className="py-3 pr-4">Package</th>
                                        <th className="py-3 pr-4">Bookings</th>
                                        <th className="py-3 pr-4 text-right">Value</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {packagePerformance.length ? (
                                        packagePerformance.map((item) => (
                                            <tr key={item.package_title}>
                                                <td className="py-3 pr-4 font-bold text-slate-800">
                                                    {item.package_title}
                                                </td>
                                                <td className="py-3 pr-4 font-black text-slate-900">
                                                    {formatNumber(item.total_bookings)}
                                                </td>
                                                <td className="py-3 pr-4 text-right font-black text-slate-900">
                                                    {formatMoney(item.total_value, summary.currency)}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="3" className="py-6 text-center font-semibold text-slate-500">
                                                No package performance data available.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                    <SectionHeader
                        icon={CalendarDays}
                        title="Upcoming Tours"
                        description="Next customer tours based on travel date."
                    />

                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-slate-200 text-sm">
                            <thead>
                                <tr className="text-left text-xs font-black uppercase tracking-wide text-slate-500">
                                    <th className="py-3 pr-4">Date</th>
                                    <th className="py-3 pr-4">Customer</th>
                                    <th className="py-3 pr-4">Package</th>
                                    <th className="py-3 pr-4">Booking</th>
                                    <th className="py-3 pr-4">Payment</th>
                                    <th className="py-3 pr-4 text-right">Value</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {upcomingTours.length ? (
                                    upcomingTours.map((booking) => (
                                        <tr key={booking.uuid || booking.id}>
                                            <td className="py-3 pr-4 font-black text-slate-900">
                                                {booking.booking_date || '-'}
                                            </td>
                                            <td className="py-3 pr-4">
                                                <p className="font-bold text-slate-800">{booking.customer_name}</p>
                                                <p className="text-xs font-semibold text-slate-500">
                                                    {booking.customer_email || booking.customer_phone || '-'}
                                                </p>
                                            </td>
                                            <td className="py-3 pr-4 font-bold text-slate-700">
                                                {booking.package_title}
                                            </td>
                                            <td className="py-3 pr-4">
                                                <span className={`rounded-full px-3 py-1 text-xs font-black ring-1 ${statusClass(booking.status)}`}>
                                                    {booking.status || 'N/A'}
                                                </span>
                                            </td>
                                            <td className="py-3 pr-4">
                                                <span className={`rounded-full px-3 py-1 text-xs font-black ring-1 ${statusClass(booking.payment_status)}`}>
                                                    {booking.payment_status || 'N/A'}
                                                </span>
                                            </td>
                                            <td className="py-3 pr-4 text-right font-black text-slate-900">
                                                {formatMoney(booking.final_price, booking.currency)}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="py-6 text-center font-semibold text-slate-500">
                                            No upcoming tours found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                    <SectionHeader
                        icon={FileText}
                        title="Recent Bookings"
                        description="Latest booking records matching the current filters."
                    />

                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-slate-200 text-sm">
                            <thead>
                                <tr className="text-left text-xs font-black uppercase tracking-wide text-slate-500">
                                    <th className="py-3 pr-4">Reference</th>
                                    <th className="py-3 pr-4">Customer</th>
                                    <th className="py-3 pr-4">Package</th>
                                    <th className="py-3 pr-4">Date</th>
                                    <th className="py-3 pr-4">Status</th>
                                    <th className="py-3 pr-4">Balance</th>
                                    <th className="py-3 pr-4 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {recentBookings.length ? (
                                    recentBookings.map((booking) => (
                                        <tr key={booking.uuid || booking.id}>
                                            <td className="py-3 pr-4 font-mono text-xs font-black text-slate-700">
                                                {booking.uuid || `#${booking.id}`}
                                            </td>
                                            <td className="py-3 pr-4">
                                                <p className="font-bold text-slate-800">{booking.customer_name}</p>
                                                <p className="text-xs font-semibold text-slate-500">
                                                    {booking.customer_email || booking.customer_phone || '-'}
                                                </p>
                                            </td>
                                            <td className="py-3 pr-4 font-bold text-slate-700">
                                                {booking.package_title}
                                            </td>
                                            <td className="py-3 pr-4 font-bold text-slate-700">
                                                {booking.booking_date || '-'}
                                            </td>
                                            <td className="py-3 pr-4">
                                                <span className={`rounded-full px-3 py-1 text-xs font-black ring-1 ${statusClass(booking.status)}`}>
                                                    {booking.status || 'N/A'}
                                                </span>
                                            </td>
                                            <td className="py-3 pr-4 font-black text-slate-900">
                                                {formatMoney(booking.balance_amount, booking.currency)}
                                            </td>
                                            <td className="py-3 pr-4 text-right">
                                                {booking.edit_url ? (
                                                    <Link
                                                        href={booking.edit_url}
                                                        className="inline-flex rounded-xl bg-slate-900 px-3 py-2 text-xs font-black text-white hover:bg-slate-800"
                                                    >
                                                        View
                                                    </Link>
                                                ) : (
                                                    <span className="text-xs font-semibold text-slate-400">N/A</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="7" className="py-6 text-center font-semibold text-slate-500">
                                            No recent bookings found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="rounded-3xl border border-amber-200 bg-amber-50 p-5">
                    <h3 className="font-black text-amber-900">Report Notes</h3>
                    <ul className="mt-3 list-disc space-y-1 pl-5 text-sm font-semibold text-amber-800">
                        <li>Expected revenue is calculated from booking price fields such as final_price or total_price.</li>
                        <li>Received payments are calculated from paid/completed/confirmed payment records.</li>
                        <li>Outstanding balance uses balance_amount or similar existing balance column.</li>
                        <li>This report does not expose customer private feedback or admin notes. Civilization survives another day.</li>
                    </ul>
                </div>
            </div>
        </AdminLayout>
    );
}
