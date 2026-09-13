import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    CalendarClock,
    CheckCircle2,
    ClipboardList,
    CreditCard,
    DollarSign,
    FileText,
    Hotel,
    LayoutDashboard,
    Mail,
    MapPin,
    MessageSquareText,
    Package,
    Plane,
    PlusCircle,
    Receipt,
    TrendingUp,
    Wallet,
} from 'lucide-react';

export default function Dashboard({
    cards = {},
    recentBookings = [],
    recentPayments = [],
    upcomingFollowUps = [],
    popularPackages = [],
    latestContactMessages = [],
    latestCustomTripEnquiries = [],
    permissions = {},
    charts = {},
    currency = 'USD',
}) {
    const { props } = usePage();
    const user = props.auth?.user;

    const formatNumber = (value) => {
        if (value === null || value === undefined) {
            return 'Hidden';
        }

        return new Intl.NumberFormat('en-US').format(Number(value || 0));
    };

    const formatMoney = (value, selectedCurrency = currency) => {
        if (value === null || value === undefined) {
            return 'Hidden';
        }

        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: selectedCurrency || 'USD',
            minimumFractionDigits: 2,
        }).format(Number(value || 0));
    };

    const statCards = [
        {
            label: 'Total Tour Packages',
            value: formatNumber(cards.total_tour_packages),
            icon: Package,
            permission: permissions.can_view_packages,
            href: safeRoute('admin.tour-packages.index'),
            hint: 'All tour packages',
            color: 'from-sky-500 to-cyan-500',
            softColor: 'bg-sky-50 text-sky-700',
        },
        {
            label: 'Active Tour Packages',
            value: formatNumber(cards.active_tour_packages),
            icon: Plane,
            permission: permissions.can_view_packages,
            href: safeRoute('admin.tour-packages.index'),
            hint: 'Active or published packages',
            color: 'from-emerald-500 to-teal-500',
            softColor: 'bg-emerald-50 text-emerald-700',
        },
        {
            label: 'Total Bookings',
            value: formatNumber(cards.total_bookings),
            icon: ClipboardList,
            permission: permissions.can_view_bookings,
            href: safeRoute('admin.tour-bookings.index'),
            hint: 'All submitted booking records',
            color: 'from-indigo-500 to-violet-500',
            softColor: 'bg-indigo-50 text-indigo-700',
        },
        {
            label: 'New / Pending Bookings',
            value: formatNumber(cards.new_pending_bookings),
            icon: CalendarClock,
            permission: permissions.can_view_bookings,
            href: safeRoute('admin.tour-bookings.index'),
            hint: 'Bookings needing attention',
            color: 'from-amber-500 to-orange-500',
            softColor: 'bg-amber-50 text-amber-700',
        },
        {
            label: 'Confirmed Bookings',
            value: formatNumber(cards.confirmed_bookings),
            icon: CheckCircle2,
            permission: permissions.can_view_bookings,
            href: safeRoute('admin.tour-bookings.index'),
            hint: 'Confirmed or approved bookings',
            color: 'from-green-500 to-emerald-500',
            softColor: 'bg-green-50 text-green-700',
        },
        {
            label: 'Booking Plans',
            value: formatNumber(cards.total_booking_plans),
            icon: FileText,
            permission: permissions.can_view_plans,
            href: safeRoute('admin.booking-plans.index'),
            hint: 'Internal trip plans',
            color: 'from-slate-600 to-slate-800',
            softColor: 'bg-slate-100 text-slate-700',
        },
        {
            label: 'Revenue Received',
            value: formatMoney(cards.total_revenue_received),
            icon: DollarSign,
            permission: permissions.can_view_payments,
            href: safeRoute('admin.booking-payments.index'),
            hint: 'Received + verified payments',
            color: 'from-lime-500 to-green-600',
            softColor: 'bg-lime-50 text-lime-700',
        },
        {
            label: 'Verified Payments',
            value: formatMoney(cards.verified_payments_total),
            icon: Wallet,
            permission: permissions.can_view_payments,
            href: safeRoute('admin.booking-payments.index'),
            hint: 'Verified payment total',
            color: 'from-teal-500 to-cyan-600',
            softColor: 'bg-teal-50 text-teal-700',
        },
        {
            label: 'Pending Payment Amount',
            value: formatMoney(cards.pending_payment_amount),
            icon: CreditCard,
            permission: permissions.can_view_payments,
            href: safeRoute('admin.booking-payments.index'),
            hint: 'Payments still pending',
            color: 'from-rose-500 to-pink-500',
            softColor: 'bg-rose-50 text-rose-700',
        },
        {
            label: 'Outstanding Balance',
            value: formatMoney(cards.outstanding_balance),
            icon: TrendingUp,
            permission: permissions.can_view_plans,
            href: safeRoute('admin.booking-plans.index'),
            hint: 'Total plan balance amount',
            color: 'from-fuchsia-500 to-purple-600',
            softColor: 'bg-fuchsia-50 text-fuchsia-700',
        },
        {
            label: 'New Contact Messages',
            value: formatNumber(cards.unread_new_contact_messages),
            icon: Mail,
            permission: permissions.can_view_contacts,
            href: safeRoute('admin.contact-messages.index'),
            hint: 'Unread or new messages',
            color: 'from-blue-500 to-indigo-600',
            softColor: 'bg-blue-50 text-blue-700',
        },
        {
            label: 'Pending Custom Trips',
            value: formatNumber(cards.pending_custom_trip_enquiries),
            icon: MapPin,
            permission: permissions.can_view_custom_trips,
            href: safeRoute('admin.custom-trip-enquiries.index'),
            hint: 'Custom enquiries needing work',
            color: 'from-orange-500 to-red-500',
            softColor: 'bg-orange-50 text-orange-700',
        },
        {
            label: 'Pending Follow-ups',
            value: formatNumber(cards.pending_follow_ups),
            icon: MessageSquareText,
            permission: permissions.can_view_communications,
            href: safeRoute('admin.booking-communications.index'),
            hint: 'Due communication follow-ups',
            color: 'from-violet-500 to-purple-600',
            softColor: 'bg-violet-50 text-violet-700',
        },
    ].filter((item) => item.permission);

    const quickActions = [
        {
            label: 'Create Tour Package',
            href: safeRoute('admin.tour-packages.create'),
            icon: PlusCircle,
            permission: permissions.can_view_packages,
        },
        {
            label: 'View Bookings',
            href: safeRoute('admin.tour-bookings.index'),
            icon: ClipboardList,
            permission: permissions.can_view_bookings,
        },
        {
            label: 'Create Booking Plan',
            href: safeRoute('admin.booking-plans.create'),
            icon: FileText,
            permission: permissions.can_view_plans,
        },
        {
            label: 'Add Payment',
            href: safeRoute('admin.booking-payments.create'),
            icon: Receipt,
            permission: permissions.can_view_payments,
        },
        {
            label: 'Reports',
            href: safeRoute('admin.booking-reports.index'),
            icon: LayoutDashboard,
            permission: permissions.can_view_bookings || permissions.can_view_payments,
        },
    ].filter((item) => item.permission && item.href);

    return (
        <AdminLayout
            user={user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Admin Dashboard
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Live summary of bookings, revenue, customer enquiries and follow-ups.
                    </p>
                </div>
            }
        >
            <Head title="Admin Dashboard" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
                    <div className="relative overflow-hidden rounded-3xl border border-indigo-900/20 bg-gradient-to-br from-indigo-950 via-slate-900 to-cyan-900 p-6 text-white shadow-xl">
                        <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-cyan-400/20 blur-3xl" />
                        <div className="absolute -bottom-24 left-10 h-60 w-60 rounded-full bg-indigo-500/20 blur-3xl" />

                        <div className="relative">
                            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                                <div>
                                    <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/80">
                                        <LayoutDashboard className="h-4 w-4" />
                                        Friendly Tours Control Room
                                    </div>

                                    <h1 className="mt-4 text-2xl font-bold sm:text-3xl">
                                        Welcome back, {user?.name || 'Admin'}
                                    </h1>

                                    <p className="mt-2 max-w-2xl text-sm text-gray-200">
                                        Operational pulse of your tourism business with revenue, bookings,
                                        follow-ups and enquiry insights in one place.
                                    </p>
                                </div>

                                {quickActions.length > 0 && (
                                    <div className="flex flex-wrap gap-2">
                                        {quickActions.map((action) => {
                                            const Icon = action.icon;

                                            return (
                                                <Link
                                                    key={action.label}
                                                    href={action.href}
                                                    className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-gray-100"
                                                >
                                                    <Icon className="h-4 w-4" />
                                                    {action.label}
                                                </Link>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {statCards.map((card) => {
                            const Icon = card.icon;

                            return (
                                <Link
                                    key={card.label}
                                    href={card.href || '#'}
                                    className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
                                >
                                    <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${card.color}`} />

                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <p className="text-sm font-medium text-gray-500">
                                                {card.label}
                                            </p>
                                            <p className="mt-2 text-2xl font-bold text-gray-900">
                                                {card.value}
                                            </p>
                                            <p className="mt-1 text-xs text-gray-400">
                                                {card.hint}
                                            </p>
                                        </div>

                                        <div className={`rounded-2xl p-3 ${card.softColor}`}>
                                            <Icon className="h-5 w-5" />
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>

                    <div className="grid gap-6 xl:grid-cols-3">
                        <div className="xl:col-span-2">
                            <BarChartCard
                                title="Monthly Revenue"
                                description="Revenue received during the last six months"
                                data={charts.monthly_revenue || []}
                                valueFormatter={(value) => formatMoney(value)}
                                barClassName="bg-gradient-to-t from-emerald-500 to-teal-300"
                            />
                        </div>

                        <DonutChartCard
                            title="Booking Status"
                            description="Current booking status breakdown"
                            data={charts.booking_status_breakdown || []}
                        />
                    </div>

                    <div className="grid gap-6 xl:grid-cols-2">
                        <BarChartCard
                            title="Popular Packages"
                            description="Top packages by booking count"
                            data={charts.popular_packages_chart || []}
                            valueFormatter={(value) => formatNumber(value)}
                            barClassName="bg-gradient-to-t from-indigo-500 to-sky-400"
                        />

                        <DonutChartCard
                            title="Payment Status"
                            description="Payment records grouped by status"
                            data={charts.payment_status_breakdown || []}
                        />
                    </div>

                    <div className="grid gap-6 xl:grid-cols-2">
                        <DashboardTable title="Recent Tour Bookings">
                            <thead className="bg-gray-50">
                                <tr>
                                    <Th>Customer</Th>
                                    <Th>Package</Th>
                                    <Th>Travel Date</Th>
                                    <Th>Status</Th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 bg-white">
                                {recentBookings.length > 0 ? (
                                    recentBookings.map((booking) => (
                                        <tr key={booking.id}>
                                            <Td>
                                                <div className="font-medium text-gray-900">
                                                    {booking.customer_name || 'Unknown Customer'}
                                                </div>
                                                <div className="text-xs text-gray-500">
                                                    {booking.customer_email || booking.customer_phone || 'No contact'}
                                                </div>
                                            </Td>
                                            <Td>{booking.tour_package_title || '-'}</Td>
                                            <Td>{booking.travel_date || '-'}</Td>
                                            <Td>
                                                <StatusBadge value={booking.status} />
                                            </Td>
                                        </tr>
                                    ))
                                ) : (
                                    <EmptyRow colSpan={4} />
                                )}
                            </tbody>
                        </DashboardTable>

                        <DashboardTable title="Recent Payments">
                            <thead className="bg-gray-50">
                                <tr>
                                    <Th>Customer</Th>
                                    <Th>Type</Th>
                                    <Th>Status</Th>
                                    <Th className="text-right">Amount</Th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 bg-white">
                                {recentPayments.length > 0 ? (
                                    recentPayments.map((payment) => (
                                        <tr key={payment.id}>
                                            <Td>
                                                <div className="font-medium text-gray-900">
                                                    {payment.customer_name || 'Unknown Customer'}
                                                </div>
                                                <div className="text-xs text-gray-500">
                                                    {payment.payment_date || '-'}
                                                </div>
                                            </Td>
                                            <Td>{payment.payment_type || '-'}</Td>
                                            <Td>
                                                <StatusBadge value={payment.status} />
                                            </Td>
                                            <Td className="text-right font-semibold text-gray-900">
                                                {formatMoney(payment.amount, payment.currency || currency)}
                                            </Td>
                                        </tr>
                                    ))
                                ) : (
                                    <EmptyRow colSpan={4} />
                                )}
                            </tbody>
                        </DashboardTable>
                    </div>

                    <div className="grid gap-6 xl:grid-cols-2">
                        <DashboardTable title="Upcoming Follow-ups">
                            <thead className="bg-gray-50">
                                <tr>
                                    <Th>Customer</Th>
                                    <Th>Subject</Th>
                                    <Th>Type</Th>
                                    <Th>Follow-up</Th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 bg-white">
                                {upcomingFollowUps.length > 0 ? (
                                    upcomingFollowUps.map((item) => (
                                        <tr key={item.id}>
                                            <Td>
                                                <div className="font-medium text-gray-900">
                                                    {item.customer_name || 'Unknown Customer'}
                                                </div>
                                                <div className="text-xs text-gray-500">
                                                    {item.tour_package_title || '-'}
                                                </div>
                                            </Td>
                                            <Td>{item.subject || '-'}</Td>
                                            <Td>{item.communication_type || '-'}</Td>
                                            <Td>{item.next_follow_up_date || '-'}</Td>
                                        </tr>
                                    ))
                                ) : (
                                    <EmptyRow colSpan={4} />
                                )}
                            </tbody>
                        </DashboardTable>

                        <DashboardTable title="Popular Packages by Bookings">
                            <thead className="bg-gray-50">
                                <tr>
                                    <Th>Package</Th>
                                    <Th className="text-right">Bookings</Th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 bg-white">
                                {popularPackages.length > 0 ? (
                                    popularPackages.map((item) => (
                                        <tr key={item.id}>
                                            <Td>
                                                <div className="flex items-center gap-2">
                                                    <Hotel className="h-4 w-4 text-gray-400" />
                                                    <span className="font-medium text-gray-900">
                                                        {item.title}
                                                    </span>
                                                </div>
                                            </Td>
                                            <Td className="text-right font-semibold text-gray-900">
                                                {item.bookings_count}
                                            </Td>
                                        </tr>
                                    ))
                                ) : (
                                    <EmptyRow colSpan={2} />
                                )}
                            </tbody>
                        </DashboardTable>
                    </div>

                    <div className="grid gap-6 xl:grid-cols-2">
                        <DashboardTable title="Latest Contact Messages">
                            <thead className="bg-gray-50">
                                <tr>
                                    <Th>Name</Th>
                                    <Th>Subject</Th>
                                    <Th>Status</Th>
                                    <Th>Date</Th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 bg-white">
                                {latestContactMessages.length > 0 ? (
                                    latestContactMessages.map((message) => (
                                        <tr key={message.id}>
                                            <Td>
                                                <div className="font-medium text-gray-900">
                                                    {message.name || '-'}
                                                </div>
                                                <div className="text-xs text-gray-500">
                                                    {message.email || message.phone || '-'}
                                                </div>
                                            </Td>
                                            <Td>{message.subject || '-'}</Td>
                                            <Td>
                                                <StatusBadge value={message.status} />
                                            </Td>
                                            <Td>{message.created_at || '-'}</Td>
                                        </tr>
                                    ))
                                ) : (
                                    <EmptyRow colSpan={4} />
                                )}
                            </tbody>
                        </DashboardTable>

                        <DashboardTable title="Latest Custom Trip Enquiries">
                            <thead className="bg-gray-50">
                                <tr>
                                    <Th>Customer</Th>
                                    <Th>Travel Date</Th>
                                    <Th>Budget</Th>
                                    <Th>Status</Th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 bg-white">
                                {latestCustomTripEnquiries.length > 0 ? (
                                    latestCustomTripEnquiries.map((item) => (
                                        <tr key={item.id}>
                                            <Td>
                                                <div className="font-medium text-gray-900">
                                                    {item.customer_name || '-'}
                                                </div>
                                                <div className="text-xs text-gray-500">
                                                    {item.customer_email || item.customer_phone || '-'}
                                                </div>
                                            </Td>
                                            <Td>
                                                {item.travel_start_date || '-'}
                                                {item.travel_end_date ? ` to ${item.travel_end_date}` : ''}
                                            </Td>
                                            <Td>{item.budget_range || '-'}</Td>
                                            <Td>
                                                <StatusBadge value={item.status} />
                                            </Td>
                                        </tr>
                                    ))
                                ) : (
                                    <EmptyRow colSpan={4} />
                                )}
                            </tbody>
                        </DashboardTable>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}

function BarChartCard({
    title,
    description,
    data = [],
    valueFormatter = (value) => value,
    barClassName = 'bg-gradient-to-t from-indigo-500 to-sky-400',
}) {
    const maxValue = Math.max(...data.map((item) => Number(item.value || 0)), 0);

    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="mb-5">
                <h3 className="text-base font-semibold text-gray-900">
                    {title}
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                    {description}
                </p>
            </div>

            {data.length > 0 ? (
                <div className="flex h-64 items-end gap-3 rounded-2xl bg-gray-50 px-4 pb-4 pt-6">
                    {data.map((item) => {
                        const value = Number(item.value || 0);
                        const height = maxValue > 0
                            ? Math.max((value / maxValue) * 100, 8)
                            : 8;

                        return (
                            <div
                                key={item.label}
                                className="flex min-w-0 flex-1 flex-col items-center justify-end gap-2"
                            >
                                <div className="text-xs font-semibold text-gray-700">
                                    {valueFormatter(value)}
                                </div>

                                <div className="flex h-44 w-full items-end">
                                    <div
                                        className={`w-full rounded-t-xl shadow-sm ${barClassName}`}
                                        style={{ height: `${height}%` }}
                                        title={`${item.label}: ${valueFormatter(value)}`}
                                    />
                                </div>

                                <div
                                    className="w-full truncate text-center text-xs text-gray-500"
                                    title={item.label}
                                >
                                    {item.label}
                                </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <ChartEmpty />
            )}
        </div>
    );
}

function DonutChartCard({ title, description, data = [] }) {
    const total = data.reduce((sum, item) => sum + Number(item.value || 0), 0);

    const colors = [
        '#2563eb',
        '#10b981',
        '#f59e0b',
        '#ef4444',
        '#8b5cf6',
        '#06b6d4',
        '#ec4899',
    ];

    let current = 0;

    const gradient = total > 0
        ? data.map((item, index) => {
            const value = Number(item.value || 0);
            const start = current;
            const end = current + (value / total) * 100;
            current = end;

            return `${colors[index % colors.length]} ${start}% ${end}%`;
        }).join(', ')
        : '#e5e7eb 0% 100%';

    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="mb-5">
                <h3 className="text-base font-semibold text-gray-900">
                    {title}
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                    {description}
                </p>
            </div>

            {data.length > 0 && total > 0 ? (
                <div className="flex flex-col items-center gap-5 sm:flex-row">
                    <div
                        className="relative h-44 w-44 shrink-0 rounded-full"
                        style={{ background: `conic-gradient(${gradient})` }}
                    >
                        <div className="absolute inset-6 flex flex-col items-center justify-center rounded-full bg-white shadow-inner">
                            <span className="text-2xl font-bold text-gray-900">
                                {total}
                            </span>
                            <span className="text-xs text-gray-500">
                                Total
                            </span>
                        </div>
                    </div>

                    <div className="w-full space-y-3">
                        {data.map((item, index) => {
                            const value = Number(item.value || 0);
                            const percentage = total > 0
                                ? Math.round((value / total) * 100)
                                : 0;

                            return (
                                <div
                                    key={item.label}
                                    className="flex items-center justify-between gap-3"
                                >
                                    <div className="flex min-w-0 items-center gap-2">
                                        <span
                                            className="h-3 w-3 shrink-0 rounded-full"
                                            style={{ backgroundColor: colors[index % colors.length] }}
                                        />
                                        <span className="truncate text-sm font-medium text-gray-700">
                                            {item.label}
                                        </span>
                                    </div>

                                    <div className="text-sm font-semibold text-gray-900">
                                        {value}{' '}
                                        <span className="text-xs text-gray-400">
                                            ({percentage}%)
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            ) : (
                <ChartEmpty />
            )}
        </div>
    );
}

function ChartEmpty() {
    return (
        <div className="flex h-64 items-center justify-center rounded-2xl bg-gray-50 text-sm text-gray-500">
            No chart data available yet.
        </div>
    );
}

function DashboardTable({ title, children }) {
    return (
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
                <h3 className="text-base font-semibold text-gray-900">
                    {title}
                </h3>
                <ArrowRight className="h-4 w-4 text-gray-300" />
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-100 text-sm">
                    {children}
                </table>
            </div>
        </div>
    );
}

function Th({ children, className = '' }) {
    return (
        <th className={`whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500 ${className}`}>
            {children}
        </th>
    );
}

function Td({ children, className = '' }) {
    return (
        <td className={`whitespace-nowrap px-4 py-3 text-sm text-gray-600 ${className}`}>
            {children}
        </td>
    );
}

function EmptyRow({ colSpan, message = 'No records found.' }) {
    return (
        <tr>
            <td colSpan={colSpan} className="px-4 py-8 text-center text-sm text-gray-500">
                {message}
            </td>
        </tr>
    );
}

function StatusBadge({ value }) {
    const label = value || 'unknown';

    return (
        <span className="inline-flex rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold capitalize text-gray-700">
            {String(label).replaceAll('_', ' ')}
        </span>
    );
}

function safeRoute(name, params = undefined) {
    try {
        if (params !== undefined) {
            return route(name, params);
        }

        return route(name);
    } catch {
        return null;
    }
}
