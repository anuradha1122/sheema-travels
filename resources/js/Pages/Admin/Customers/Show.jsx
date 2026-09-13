import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    CalendarDays,
    CreditCard,
    FileText,
    Mail,
    MessageSquareText,
    Plane,
    Repeat2,
    User,
    Wallet,
} from 'lucide-react';

export default function Show({
    customer = {},
    summary = {},
    tourBookings = [],
    bookingPlans = [],
    bookingPayments = [],
    bookingDocuments = [],
    bookingCommunications = [],
    customTripEnquiries = [],
    contactMessages = [],
    currency = 'USD',
}) {
    const { props } = usePage();
    const user = props.auth?.user;

    const formatMoney = (value, selectedCurrency = currency) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: selectedCurrency || 'USD',
            minimumFractionDigits: 2,
        }).format(Number(value || 0));
    };

    const cards = [
        {
            label: 'Total Bookings',
            value: summary.total_bookings || 0,
            icon: Plane,
            color: 'from-sky-500 to-cyan-500',
        },
        {
            label: 'Confirmed Bookings',
            value: summary.confirmed_bookings || 0,
            icon: CalendarDays,
            color: 'from-emerald-500 to-teal-500',
        },
        {
            label: 'Total Paid',
            value: formatMoney(summary.total_paid_amount),
            icon: Wallet,
            color: 'from-lime-500 to-green-600',
        },
        {
            label: 'Pending Payments',
            value: formatMoney(summary.pending_payment_amount),
            icon: CreditCard,
            color: 'from-rose-500 to-pink-500',
        },
        {
            label: 'Outstanding Balance',
            value: formatMoney(summary.outstanding_balance),
            icon: FileText,
            color: 'from-fuchsia-500 to-purple-600',
        },
        {
            label: 'Touchpoints',
            value: summary.total_touchpoints || 0,
            icon: Repeat2,
            color: 'from-indigo-500 to-violet-500',
        },
    ];

    return (
        <AdminLayout
            user={user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Customer Profile
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        CRM history from bookings, payments, documents, enquiries and communications.
                    </p>
                </div>
            }
        >
            <Head title={`Customer - ${customer.name || 'Profile'}`} />

            <div className="py-6">
                <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
                    <div>
                        <Link
                            href={route('admin.customers.index')}
                            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-gray-900"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Back to Customers
                        </Link>
                    </div>

                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-cyan-900 p-6 text-white shadow-xl">
                        <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-cyan-400/20 blur-3xl" />
                        <div className="absolute -bottom-20 left-10 h-52 w-52 rounded-full bg-indigo-400/20 blur-3xl" />

                        <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                            <div className="flex items-center gap-4">
                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">
                                    <User className="h-8 w-8" />
                                </div>

                                <div>
                                    <h1 className="text-2xl font-bold">
                                        {customer.name || 'Unknown Customer'}
                                    </h1>

                                    <div className="mt-2 flex flex-wrap gap-2 text-sm text-gray-200">
                                        <span>{customer.email || 'No email'}</span>
                                        <span>•</span>
                                        <span>{customer.phone || 'No phone'}</span>
                                        <span>•</span>
                                        <span>{customer.country || 'No country'}</span>
                                    </div>
                                </div>
                            </div>

                            <div>
                                {customer.is_repeat_customer ? (
                                    <span className="inline-flex rounded-full bg-emerald-400/20 px-4 py-2 text-sm font-semibold text-emerald-100">
                                        Repeat Customer
                                    </span>
                                ) : (
                                    <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white">
                                        New Customer
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {cards.map((card) => {
                            const Icon = card.icon;

                            return (
                                <div
                                    key={card.label}
                                    className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
                                >
                                    <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${card.color}`} />

                                    <div className="flex items-center justify-between gap-3">
                                        <div>
                                            <p className="text-sm font-medium text-gray-500">
                                                {card.label}
                                            </p>
                                            <p className="mt-2 text-2xl font-bold text-gray-900">
                                                {card.value}
                                            </p>
                                        </div>
                                        <div className="rounded-2xl bg-gray-100 p-3 text-gray-700">
                                            <Icon className="h-5 w-5" />
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="grid gap-6 xl:grid-cols-2">
                        <SimpleTable title="Tour Bookings" rows={tourBookings} columns={[
                            ['Package', 'tour_package_title'],
                            ['Travel Date', 'travel_date'],
                            ['Status', 'status'],
                            ['Created', 'created_at'],
                        ]} />

                        <SimpleTable title="Booking Plans" rows={bookingPlans} columns={[
                            ['Package', 'tour_package_title'],
                            ['Pickup Date', 'pickup_date'],
                            ['Status', 'status'],
                            ['Final Price', 'final_price', 'money'],
                            ['Balance', 'balance_amount', 'money'],
                        ]} formatMoney={formatMoney} />
                    </div>

                    <div className="grid gap-6 xl:grid-cols-2">
                        <SimpleTable title="Booking Payments" rows={bookingPayments} columns={[
                            ['Type', 'payment_type'],
                            ['Status', 'status'],
                            ['Method', 'payment_method'],
                            ['Date', 'payment_date'],
                            ['Amount', 'amount', 'money'],
                        ]} formatMoney={formatMoney} />

                        <SimpleTable title="Booking Documents" rows={bookingDocuments} columns={[
                            ['Title', 'title'],
                            ['Type', 'document_type'],
                            ['Status', 'status'],
                            ['Number', 'document_number'],
                            ['Issue Date', 'issue_date'],
                        ]} />
                    </div>

                    <div className="grid gap-6 xl:grid-cols-2">
                        <SimpleTable title="Booking Communications" rows={bookingCommunications} columns={[
                            ['Subject', 'subject'],
                            ['Type', 'communication_type'],
                            ['Direction', 'direction'],
                            ['Status', 'status'],
                            ['Follow-up', 'next_follow_up_date'],
                        ]} />

                        <SimpleTable title="Custom Trip Enquiries" rows={customTripEnquiries} columns={[
                            ['Travel Start', 'travel_start_date'],
                            ['Travel End', 'travel_end_date'],
                            ['Adults', 'adults'],
                            ['Children', 'children'],
                            ['Status', 'status'],
                        ]} />
                    </div>

                    <div className="grid gap-6 xl:grid-cols-2">
                        <SimpleTable title="Contact Messages" rows={contactMessages} columns={[
                            ['Subject', 'subject'],
                            ['Status', 'status'],
                            ['Date', 'created_at'],
                        ]} icon={Mail} />

                        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                            <div className="mb-4 flex items-center gap-2">
                                <MessageSquareText className="h-5 w-5 text-gray-500" />
                                <h3 className="text-base font-semibold text-gray-900">
                                    Customer Notes
                                </h3>
                            </div>

                            <p className="text-sm leading-6 text-gray-600">
                                {customer.admin_note || 'No internal CRM note recorded yet.'}
                            </p>

                            <div className="mt-5 rounded-xl bg-gray-50 p-4 text-sm text-gray-600">
                                <strong>Latest activity:</strong>{' '}
                                {customer.last_activity_at || summary.latest_booking_date || '-'}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}

function SimpleTable({ title, rows = [], columns = [], formatMoney = (value) => value }) {
    return (
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="border-b border-gray-100 px-5 py-4">
                <h3 className="text-base font-semibold text-gray-900">
                    {title}
                </h3>
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-100 text-sm">
                    <thead className="bg-gray-50">
                        <tr>
                            {columns.map(([label]) => (
                                <Th key={label}>{label}</Th>
                            ))}
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100 bg-white">
                        {rows.length > 0 ? (
                            rows.map((row) => (
                                <tr key={row.uuid || row.id}>
                                    {columns.map(([label, key, type]) => (
                                        <Td key={`${row.id}-${key}`}>
                                            {type === 'money'
                                                ? formatMoney(row[key])
                                                : formatLabel(row[key])}
                                        </Td>
                                    ))}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={columns.length} className="px-4 py-8 text-center text-sm text-gray-500">
                                    No records found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function Th({ children }) {
    return (
        <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
            {children}
        </th>
    );
}

function Td({ children }) {
    return (
        <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-600">
            {children || '-'}
        </td>
    );
}

function formatLabel(value) {
    if (value === null || value === undefined || value === '') {
        return '-';
    }

    return String(value).replaceAll('_', ' ');
}
