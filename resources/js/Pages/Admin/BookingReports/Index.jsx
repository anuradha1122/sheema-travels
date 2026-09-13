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
    FileSpreadsheet,
    FileText,
    Filter,
    Plane,
    RefreshCcw,
    Sparkles,
    Star,
    TrendingUp,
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
        return 'bg-emerald-50 text-emerald-700 ring-emerald-200';
    }

    if (['pending', 'new', 'draft', 'submitted', 'reviewed'].includes(value)) {
        return 'bg-amber-50 text-amber-700 ring-amber-200';
    }

    if (['cancelled', 'rejected', 'failed', 'expired'].includes(value)) {
        return 'bg-rose-50 text-rose-700 ring-rose-200';
    }

    return 'bg-slate-100 text-slate-700 ring-slate-200';
}

function StatCard({ title, value, subtitle, icon: Icon, color }) {
    return (
        <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${color}`} />

            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-sm font-medium text-gray-500">{title}</p>
                    <p className="mt-2 text-2xl font-bold text-gray-900">{value}</p>

                    {subtitle ? (
                        <p className="mt-1 text-xs font-semibold text-gray-400">
                            {subtitle}
                        </p>
                    ) : null}
                </div>

                <div className={`rounded-2xl bg-gradient-to-br ${color} p-3 text-white shadow-sm`}>
                    <Icon className="h-5 w-5" />
                </div>
            </div>
        </div>
    );
}

function MiniBarList({
    title,
    items,
    labelKey = 'label',
    valueKey = 'total',
    emptyText = 'No data available.',
    color = 'from-indigo-500 to-cyan-500',
}) {
    const max = Math.max(...items.map((item) => Number(item[valueKey] || 0)), 0);

    return (
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className={`h-1 bg-gradient-to-r ${color}`} />

            <div className="p-5">
                <h3 className="text-base font-semibold text-gray-900">{title}</h3>

                <div className="mt-5 space-y-4">
                    {items.length ? (
                        items.map((item, index) => {
                            const value = Number(item[valueKey] || 0);
                            const width = max > 0 ? Math.max((value / max) * 100, 5) : 0;

                            return (
                                <div key={`${item[labelKey]}-${index}`}>
                                    <div className="mb-1 flex items-center justify-between gap-3 text-sm">
                                        <span className="font-semibold text-gray-700">
                                            {item[labelKey]}
                                        </span>
                                        <span className="font-bold text-gray-900">
                                            {formatNumber(value)}
                                        </span>
                                    </div>

                                    <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                                        <div
                                            className={`h-full rounded-full bg-gradient-to-r ${color}`}
                                            style={{ width: `${width}%` }}
                                        />
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <p className="rounded-2xl bg-gray-50 p-4 text-sm font-semibold text-gray-500">
                            {emptyText}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}

function SectionHeader({ icon: Icon, title, description, color = 'from-slate-700 to-slate-950' }) {
    return (
        <div className="mb-4 flex items-start gap-3">
            <div className={`rounded-2xl bg-gradient-to-br ${color} p-3 text-white shadow-sm`}>
                <Icon className="h-5 w-5" />
            </div>

            <div>
                <h2 className="text-lg font-bold text-gray-900">{title}</h2>

                {description ? (
                    <p className="mt-1 text-sm font-medium text-gray-500">
                        {description}
                    </p>
                ) : null}
            </div>
        </div>
    );
}

export default function Index({
    filters = {},
    summary = {},
    statusOptions = [],
    paymentStatusOptions = [],
    packages = [],
    bookingStatusCounts = [],
    paymentStatusCounts = [],
    documentStatusCounts = [],
    monthlyBookings = [],
    packagePerformance = [],
    recentBookings = [],
    upcomingTours = [],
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
            replace: true,
        });
    };

    const resetFilters = () => {
        router.get(route('admin.booking-reports.index'), {}, {
            preserveScroll: true,
            replace: true,
        });
    };

    const exportUrl = (routeName) => {
        const params = new URLSearchParams();

        const exportFilters = {
            date_from: data.date_from,
            date_to: data.date_to,
            booking_status: data.status,
            payment_status: data.payment_status,
            tour_package_id: data.tour_package_id,
        };

        Object.entries(exportFilters).forEach(([key, value]) => {
            if (value !== null && value !== undefined && value !== '') {
                params.append(key, value);
            }
        });

        const query = params.toString();

        return query ? `${route(routeName)}?${query}` : route(routeName);
    };

    const cards = [
        {
            title: 'Total Bookings',
            value: formatNumber(summary.total_bookings),
            subtitle: 'Filtered booking count',
            icon: Plane,
            color: 'from-indigo-500 to-cyan-600',
        },
        {
            title: 'Confirmed',
            value: formatNumber(summary.confirmed_bookings),
            subtitle: 'Bookings marked confirmed',
            icon: CheckCircle2,
            color: 'from-emerald-500 to-teal-600',
        },
        {
            title: 'Pending / New',
            value: formatNumber(summary.pending_bookings),
            subtitle: 'Needs admin attention',
            icon: Clock3,
            color: 'from-amber-500 to-orange-600',
        },
        {
            title: 'Cancelled / Rejected',
            value: formatNumber(summary.cancelled_bookings),
            subtitle: 'Lost or rejected bookings',
            icon: XCircle,
            color: 'from-red-500 to-rose-600',
        },
        {
            title: 'Expected Revenue',
            value: formatMoney(summary.expected_revenue, summary.currency),
            subtitle: 'From booking final price',
            icon: Wallet,
            color: 'from-violet-500 to-purple-700',
        },
        {
            title: 'Received Payments',
            value: formatMoney(summary.received_payments, summary.currency),
            subtitle: 'Paid / completed payments',
            icon: CreditCard,
            color: 'from-sky-500 to-blue-700',
        },
        {
            title: 'Outstanding Balance',
            value: formatMoney(summary.outstanding_balance, summary.currency),
            subtitle: 'Amount still due',
            icon: AlertTriangle,
            color: 'from-yellow-500 to-amber-700',
        },
        {
            title: 'Average Feedback',
            value: `${summary.average_feedback_rating || 0}/5`,
            subtitle: `${formatNumber(summary.feedback_count)} feedback entries`,
            icon: Star,
            color: 'from-pink-500 to-rose-600',
        },
    ];

    return (
        <AdminLayout
            user={props.auth?.user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Booking Reports Dashboard
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Operational overview for bookings, payments, documents, upcoming tours, and feedback.
                    </p>
                </div>
            }
        >
            <Head title="Booking Reports Dashboard" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-cyan-900 p-6 text-white shadow-xl">
                        <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-cyan-400/20 blur-3xl" />
                        <div className="absolute -bottom-20 left-10 h-52 w-52 rounded-full bg-indigo-400/20 blur-3xl" />

                        <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                            <div>
                                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/80">
                                    <BarChart3 className="h-4 w-4" />
                                    Booking intelligence
                                </div>

                                <h1 className="mt-4 text-2xl font-bold">
                                    Booking Operations Report
                                </h1>

                                <p className="mt-2 max-w-2xl text-sm text-gray-200">
                                    Track bookings, revenue, payments, documents, and upcoming tours in one place,
                                    because opening seven admin pages to understand business health is how software
                                    quietly insults its owner.
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                <a
                                    href={exportUrl('admin.reports.bookings.export.excel')}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-400"
                                >
                                    <FileSpreadsheet className="h-4 w-4" />
                                    Export Excel
                                </a>

                                <a
                                    href={exportUrl('admin.reports.bookings.export.pdf')}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-red-400"
                                >
                                    <FileText className="h-4 w-4" />
                                    Export PDF
                                </a>

                                <button
                                    type="button"
                                    onClick={() => window.print()}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-gray-100"
                                >
                                    <Download className="h-4 w-4" />
                                    Print
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {cards.map((card) => (
                            <StatCard
                                key={card.title}
                                title={card.title}
                                value={card.value}
                                subtitle={card.subtitle}
                                icon={card.icon}
                                color={card.color}
                            />
                        ))}
                    </div>

                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                        <form onSubmit={submit} className="grid gap-4 md:grid-cols-5">
                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    From
                                </label>
                                <input
                                    type="date"
                                    value={data.date_from}
                                    onChange={(event) => setData('date_from', event.target.value)}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                />
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    To
                                </label>
                                <input
                                    type="date"
                                    value={data.date_to}
                                    onChange={(event) => setData('date_to', event.target.value)}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                />
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Booking Status
                                </label>
                                <select
                                    value={data.status}
                                    onChange={(event) => setData('status', event.target.value)}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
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
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Payment Status
                                </label>
                                <select
                                    value={data.payment_status}
                                    onChange={(event) => setData('payment_status', event.target.value)}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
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
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Package
                                </label>
                                <select
                                    value={data.tour_package_id}
                                    onChange={(event) => setData('tour_package_id', event.target.value)}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                >
                                    <option value="">All packages</option>
                                    {packages.map((tourPackage) => (
                                        <option key={tourPackage.id} value={tourPackage.id}>
                                            {tourPackage.title}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="flex gap-2 md:col-span-5">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-700 disabled:opacity-60"
                                >
                                    <Filter className="h-4 w-4" />
                                    Filter
                                </button>

                                <button
                                    type="button"
                                    onClick={resetFilters}
                                    className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50"
                                >
                                    <RefreshCcw className="h-4 w-4" />
                                    Reset
                                </button>

                                <a
                                    href={exportUrl('admin.reports.bookings.export.excel')}
                                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
                                >
                                    <FileSpreadsheet className="h-4 w-4" />
                                    Excel
                                </a>

                                <a
                                    href={exportUrl('admin.reports.bookings.export.pdf')}
                                    className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700"
                                >
                                    <FileText className="h-4 w-4" />
                                    PDF
                                </a>
                            </div>
                        </form>
                    </div>

                    <div className="grid gap-5 xl:grid-cols-3">
                        <MiniBarList
                            title="Booking Status"
                            items={bookingStatusCounts}
                            color="from-indigo-500 to-cyan-500"
                        />

                        <MiniBarList
                            title="Payment Status"
                            items={paymentStatusCounts}
                            color="from-emerald-500 to-teal-500"
                        />

                        <MiniBarList
                            title="Document Status"
                            items={documentStatusCounts}
                            color="from-amber-500 to-orange-500"
                        />
                    </div>

                    <div className="grid gap-5 xl:grid-cols-2">
                        <MiniBarList
                            title="Monthly Bookings"
                            items={monthlyBookings}
                            color="from-violet-500 to-fuchsia-500"
                        />

                        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                            <div className="h-1 bg-gradient-to-r from-sky-500 to-blue-700" />

                            <div className="p-5">
                                <SectionHeader
                                    icon={TrendingUp}
                                    title="Package Performance"
                                    description="Top packages by booking count and value."
                                    color="from-sky-500 to-blue-700"
                                />

                                <div className="overflow-x-auto">
                                    <table className="min-w-full divide-y divide-gray-200 text-sm">
                                        <thead>
                                            <tr className="text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                                                <th className="py-3 pr-4">Package</th>
                                                <th className="py-3 pr-4">Bookings</th>
                                                <th className="py-3 pr-4 text-right">Value</th>
                                            </tr>
                                        </thead>

                                        <tbody className="divide-y divide-gray-100">
                                            {packagePerformance.length ? (
                                                packagePerformance.map((item) => (
                                                    <tr key={item.package_title}>
                                                        <td className="py-3 pr-4 font-semibold text-gray-800">
                                                            {item.package_title}
                                                        </td>
                                                        <td className="py-3 pr-4 font-bold text-gray-900">
                                                            {formatNumber(item.total_bookings)}
                                                        </td>
                                                        <td className="py-3 pr-4 text-right font-bold text-gray-900">
                                                            {formatMoney(item.total_value, summary.currency)}
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="3" className="py-6 text-center font-semibold text-gray-500">
                                                        No package performance data available.
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                        <div className="h-1 bg-gradient-to-r from-emerald-500 to-cyan-500" />

                        <div className="p-5">
                            <SectionHeader
                                icon={CalendarDays}
                                title="Upcoming Tours"
                                description="Next customer tours based on travel date."
                                color="from-emerald-500 to-cyan-600"
                            />

                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200 text-sm">
                                    <thead>
                                        <tr className="text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                                            <th className="py-3 pr-4">Date</th>
                                            <th className="py-3 pr-4">Customer</th>
                                            <th className="py-3 pr-4">Package</th>
                                            <th className="py-3 pr-4">Booking</th>
                                            <th className="py-3 pr-4">Payment</th>
                                            <th className="py-3 pr-4 text-right">Value</th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-gray-100">
                                        {upcomingTours.length ? (
                                            upcomingTours.map((booking) => (
                                                <tr key={booking.uuid || booking.id}>
                                                    <td className="py-3 pr-4 font-bold text-gray-900">
                                                        {booking.booking_date || '-'}
                                                    </td>

                                                    <td className="py-3 pr-4">
                                                        <p className="font-semibold text-gray-800">
                                                            {booking.customer_name}
                                                        </p>
                                                        <p className="text-xs font-medium text-gray-500">
                                                            {booking.customer_email || booking.customer_phone || '-'}
                                                        </p>
                                                    </td>

                                                    <td className="py-3 pr-4 font-semibold text-gray-700">
                                                        {booking.package_title}
                                                    </td>

                                                    <td className="py-3 pr-4">
                                                        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${statusClass(booking.status)}`}>
                                                            {booking.status || 'N/A'}
                                                        </span>
                                                    </td>

                                                    <td className="py-3 pr-4">
                                                        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${statusClass(booking.payment_status)}`}>
                                                            {booking.payment_status || 'N/A'}
                                                        </span>
                                                    </td>

                                                    <td className="py-3 pr-4 text-right font-bold text-gray-900">
                                                        {formatMoney(booking.final_price, booking.currency)}
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="6" className="py-8 text-center text-sm font-semibold text-gray-500">
                                                    No upcoming tours found.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                        <div className="h-1 bg-gradient-to-r from-violet-500 to-fuchsia-600" />

                        <div className="p-5">
                            <SectionHeader
                                icon={FileText}
                                title="Recent Bookings"
                                description="Latest booking records matching the current filters."
                                color="from-violet-500 to-fuchsia-600"
                            />

                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200 text-sm">
                                    <thead>
                                        <tr className="text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                                            <th className="py-3 pr-4">Reference</th>
                                            <th className="py-3 pr-4">Customer</th>
                                            <th className="py-3 pr-4">Package</th>
                                            <th className="py-3 pr-4">Date</th>
                                            <th className="py-3 pr-4">Status</th>
                                            <th className="py-3 pr-4">Balance</th>
                                            <th className="py-3 pr-4 text-right">Action</th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-gray-100">
                                        {recentBookings.length ? (
                                            recentBookings.map((booking) => (
                                                <tr key={booking.uuid || booking.id}>
                                                    <td className="py-3 pr-4 font-mono text-xs font-bold text-gray-700">
                                                        {booking.uuid || `#${booking.id}`}
                                                    </td>

                                                    <td className="py-3 pr-4">
                                                        <p className="font-semibold text-gray-800">
                                                            {booking.customer_name}
                                                        </p>
                                                        <p className="text-xs font-medium text-gray-500">
                                                            {booking.customer_email || booking.customer_phone || '-'}
                                                        </p>
                                                    </td>

                                                    <td className="py-3 pr-4 font-semibold text-gray-700">
                                                        {booking.package_title}
                                                    </td>

                                                    <td className="py-3 pr-4 font-semibold text-gray-700">
                                                        {booking.booking_date || '-'}
                                                    </td>

                                                    <td className="py-3 pr-4">
                                                        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${statusClass(booking.status)}`}>
                                                            {booking.status || 'N/A'}
                                                        </span>
                                                    </td>

                                                    <td className="py-3 pr-4 font-bold text-gray-900">
                                                        {formatMoney(booking.balance_amount, booking.currency)}
                                                    </td>

                                                    <td className="py-3 pr-4 text-right">
                                                        {booking.edit_url ? (
                                                            <Link
                                                                href={booking.edit_url}
                                                                className="inline-flex rounded-lg bg-gray-900 px-3 py-2 text-xs font-semibold text-white hover:bg-gray-700"
                                                            >
                                                                View
                                                            </Link>
                                                        ) : (
                                                            <span className="text-xs font-semibold text-gray-400">
                                                                N/A
                                                            </span>
                                                        )}
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="7" className="py-8 text-center text-sm font-semibold text-gray-500">
                                                    No recent bookings found.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    <div className="relative overflow-hidden rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 p-5 shadow-sm">
                        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-amber-300/30 blur-2xl" />

                        <div className="relative flex items-start gap-3">
                            <div className="rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 p-3 text-white shadow-sm">
                                <Sparkles className="h-5 w-5" />
                            </div>

                            <div>
                                <h3 className="font-bold text-amber-900">
                                    Report Notes
                                </h3>

                                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm font-semibold text-amber-800">
                                    <li>Expected revenue is calculated from booking price fields such as final_price or total_price.</li>
                                    <li>Received payments are calculated from paid/completed/confirmed payment records.</li>
                                    <li>Outstanding balance uses balance_amount or similar existing balance column.</li>
                                    <li>This report does not expose customer private feedback or admin notes. Miracles do occur.</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
