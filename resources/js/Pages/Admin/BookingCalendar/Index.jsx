import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    CalendarDays,
    ChevronLeft,
    ChevronRight,
    Clock,
    CreditCard,
    FileText,
    Filter,
    MessageSquareText,
    Plane,
    RefreshCcw,
    Search,
    Truck,
} from 'lucide-react';
import { useMemo, useState } from 'react';

export default function Index({
    filters = {},
    calendar = {},
    events = [],
    eventsByDate = {},
    selectedDateEvents = [],
    summary = {},
    eventTypes = {},
    bookingStatuses = {},
    packages = [],
    monthOptions = {},
    yearOptions = {},
}) {
    const { props } = usePage();
    const user = props.auth?.user;

    const [form, setForm] = useState({
        month: filters.month || '',
        year: filters.year || '',
        event_type: filters.event_type || '',
        booking_status: filters.booking_status || '',
        package_id: filters.package_id || '',
        selected_date: filters.selected_date || calendar.start_date || '',
    });

    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    const selectedDateLabel = useMemo(() => {
        if (!form.selected_date) return 'Selected day';

        return new Intl.DateTimeFormat('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        }).format(new Date(`${form.selected_date}T00:00:00`));
    }, [form.selected_date]);

    const submit = (event) => {
        event.preventDefault();

        router.get(route('admin.booking-calendar.index'), form, {
            preserveScroll: true,
            preserveState: true,
            replace: true,
        });
    };

    const reset = () => {
        router.get(route('admin.booking-calendar.index'), {}, {
            preserveScroll: true,
            replace: true,
        });
    };

    const selectDate = (date) => {
        const nextForm = {
            ...form,
            selected_date: date,
        };

        setForm(nextForm);

        router.get(route('admin.booking-calendar.index'), nextForm, {
            preserveScroll: true,
            preserveState: true,
            replace: true,
        });
    };

    const goToMonth = (direction) => {
        const month = Number(form.month || calendar.month);
        const year = Number(form.year || calendar.year);

        const current = new Date(year, month - 1, 1);
        current.setMonth(current.getMonth() + direction);

        const nextForm = {
            ...form,
            month: current.getMonth() + 1,
            year: current.getFullYear(),
            selected_date: formatDate(current),
        };

        setForm(nextForm);

        router.get(route('admin.booking-calendar.index'), nextForm, {
            preserveScroll: true,
            preserveState: true,
            replace: true,
        });
    };

    const summaryCards = [
        {
            label: 'Total Events',
            value: summary.total_events || 0,
            icon: CalendarDays,
            color: 'from-slate-600 to-slate-900',
        },
        {
            label: 'Travel Dates',
            value: summary.booking_travel_dates || 0,
            icon: Plane,
            color: 'from-indigo-500 to-violet-500',
        },
        {
            label: 'Pickups',
            value: summary.pickup_dates || 0,
            icon: Truck,
            color: 'from-emerald-500 to-teal-500',
        },
        {
            label: 'Payments',
            value: summary.payments || 0,
            icon: CreditCard,
            color: 'from-amber-500 to-orange-500',
        },
        {
            label: 'Documents',
            value: summary.documents || 0,
            icon: FileText,
            color: 'from-blue-500 to-cyan-500',
        },
        {
            label: 'Follow-ups',
            value: summary.follow_ups || 0,
            icon: MessageSquareText,
            color: 'from-purple-500 to-fuchsia-500',
        },
    ];

    return (
        <AdminLayout
            user={user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Booking Calendar / Operations Calendar
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        View bookings, pickups, payments, documents and follow-ups in one operational calendar.
                    </p>
                </div>
            }
        >
            <Head title="Booking Calendar" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-cyan-900 p-6 text-white shadow-xl">
                        <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-cyan-400/20 blur-3xl" />
                        <div className="absolute -bottom-20 left-10 h-52 w-52 rounded-full bg-indigo-400/20 blur-3xl" />

                        <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                            <div>
                                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/80">
                                    <CalendarDays className="h-4 w-4" />
                                    Operations view
                                </div>

                                <h1 className="mt-4 text-2xl font-bold">
                                    {calendar.month_name} {calendar.year}
                                </h1>

                                <p className="mt-2 max-w-2xl text-sm text-gray-200">
                                    Track travel dates, pickups, payments, documents and follow-ups without opening
                                    six screens like a desperate air-traffic controller.
                                </p>
                            </div>

                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    onClick={() => goToMonth(-1)}
                                    className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-gray-100"
                                >
                                    <ChevronLeft className="h-4 w-4" />
                                    Previous
                                </button>

                                <button
                                    type="button"
                                    onClick={() => goToMonth(1)}
                                    className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-gray-100"
                                >
                                    Next
                                    <ChevronRight className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
                        {summaryCards.map((card) => {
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

                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                        <form onSubmit={submit} className="grid gap-4 md:grid-cols-6">
                            <SelectField
                                label="Month"
                                value={form.month}
                                onChange={(value) => setForm({ ...form, month: value })}
                                options={monthOptions}
                            />

                            <SelectField
                                label="Year"
                                value={form.year}
                                onChange={(value) => setForm({ ...form, year: value })}
                                options={yearOptions}
                            />

                            <SelectField
                                label="Event Type"
                                value={form.event_type}
                                onChange={(value) => setForm({ ...form, event_type: value })}
                                options={eventTypes}
                                emptyLabel="All Event Types"
                            />

                            <SelectField
                                label="Booking Status"
                                value={form.booking_status}
                                onChange={(value) => setForm({ ...form, booking_status: value })}
                                options={bookingStatuses}
                                emptyLabel="All Statuses"
                            />

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Package
                                </label>
                                <select
                                    value={form.package_id}
                                    onChange={(event) => setForm({ ...form, package_id: event.target.value })}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                >
                                    <option value="">All Packages</option>
                                    {packages.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.title}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="flex items-end gap-2">
                                <button
                                    type="submit"
                                    className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-700"
                                >
                                    <Search className="h-4 w-4" />
                                    Filter
                                </button>

                                <button
                                    type="button"
                                    onClick={reset}
                                    className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50"
                                >
                                    <RefreshCcw className="h-4 w-4" />
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className="grid gap-6 xl:grid-cols-3">
                        <div className="xl:col-span-2">
                            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                                <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
                                    <div>
                                        <h3 className="text-base font-semibold text-gray-900">
                                            Month View
                                        </h3>
                                        <p className="mt-1 text-sm text-gray-500">
                                            Click a day to view operation details.
                                        </p>
                                    </div>
                                    <Filter className="h-5 w-5 text-gray-400" />
                                </div>

                                <div className="grid grid-cols-7 border-b border-gray-100 bg-gray-50">
                                    {weekdays.map((day) => (
                                        <div
                                            key={day}
                                            className="px-3 py-2 text-center text-xs font-semibold uppercase tracking-wide text-gray-500"
                                        >
                                            {day}
                                        </div>
                                    ))}
                                </div>

                                <div className="grid grid-cols-7">
                                    {calendar.days?.map((day) => {
                                        const dayEvents = eventsByDate[day.date] || [];
                                        const selected = form.selected_date === day.date;

                                        return (
                                            <button
                                                key={day.date}
                                                type="button"
                                                onClick={() => selectDate(day.date)}
                                                className={`min-h-32 border-b border-r border-gray-100 p-2 text-left transition hover:bg-indigo-50 ${
                                                    !day.is_current_month ? 'bg-gray-50 text-gray-400' : 'bg-white'
                                                } ${selected ? 'ring-2 ring-inset ring-indigo-500' : ''}`}
                                            >
                                                <div className="mb-2 flex items-center justify-between">
                                                    <span
                                                        className={`flex h-7 w-7 items-center justify-center rounded-full text-sm font-semibold ${
                                                            day.is_today
                                                                ? 'bg-indigo-600 text-white'
                                                                : selected
                                                                    ? 'bg-indigo-100 text-indigo-700'
                                                                    : 'text-gray-700'
                                                        }`}
                                                    >
                                                        {day.day}
                                                    </span>

                                                    {dayEvents.length > 0 && (
                                                        <span className="rounded-full bg-gray-900 px-2 py-0.5 text-xs font-semibold text-white">
                                                            {dayEvents.length}
                                                        </span>
                                                    )}
                                                </div>

                                                <div className="space-y-1">
                                                    {dayEvents.slice(0, 3).map((event) => (
                                                        <div
                                                            key={event.id}
                                                            className={`truncate rounded-md px-2 py-1 text-xs font-semibold ${badgeClass(event.color)}`}
                                                            title={`${event.title} - ${event.customer_name}`}
                                                        >
                                                            {event.title}
                                                        </div>
                                                    ))}

                                                    {dayEvents.length > 3 && (
                                                        <div className="text-xs font-semibold text-gray-400">
                                                            +{dayEvents.length - 3} more
                                                        </div>
                                                    )}
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
                                <div className="border-b border-gray-100 px-5 py-4">
                                    <h3 className="text-base font-semibold text-gray-900">
                                        {selectedDateLabel}
                                    </h3>
                                    <p className="mt-1 text-sm text-gray-500">
                                        {selectedDateEvents.length} event(s) scheduled.
                                    </p>
                                </div>

                                <div className="max-h-[620px] space-y-3 overflow-y-auto p-5">
                                    {selectedDateEvents.length > 0 ? (
                                        selectedDateEvents.map((event) => (
                                            <CalendarEventCard key={event.id} event={event} />
                                        ))
                                    ) : (
                                        <div className="rounded-2xl bg-gray-50 p-6 text-center text-sm text-gray-500">
                                            No events for this day. A rare moment where the calendar is not screaming.
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                                <h3 className="text-base font-semibold text-gray-900">
                                    Legend
                                </h3>

                                <div className="mt-4 space-y-2">
                                    {Object.entries(eventTypes).map(([type, label]) => (
                                        <div key={type} className="flex items-center gap-2 text-sm text-gray-600">
                                            <span className={`h-3 w-3 rounded-full ${legendColor(type)}`} />
                                            {label}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                        <div className="border-b border-gray-100 px-5 py-4">
                            <h3 className="text-base font-semibold text-gray-900">
                                Full Event List
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">
                                All filtered operations for this month.
                            </p>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-100 text-sm">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <Th>Date</Th>
                                        <Th>Event</Th>
                                        <Th>Customer</Th>
                                        <Th>Package</Th>
                                        <Th>Status</Th>
                                        <Th className="text-right">Action</Th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 bg-white">
                                    {events.length > 0 ? (
                                        events.map((event) => (
                                            <tr key={event.id}>
                                                <Td>
                                                    <div className="font-medium text-gray-900">
                                                        {event.date}
                                                    </div>
                                                    {event.time && (
                                                        <div className="flex items-center gap-1 text-xs text-gray-500">
                                                            <Clock className="h-3 w-3" />
                                                            {event.time}
                                                        </div>
                                                    )}
                                                </Td>
                                                <Td>
                                                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${badgeClass(event.color)}`}>
                                                        {event.event_type_label}
                                                    </span>
                                                    <div className="mt-1 font-medium text-gray-900">
                                                        {event.title}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        {event.subtitle || '-'}
                                                    </div>
                                                </Td>
                                                <Td>
                                                    <div className="font-medium text-gray-900">
                                                        {event.customer_name || '-'}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        {event.customer_email || event.customer_phone || '-'}
                                                    </div>
                                                </Td>
                                                <Td>{event.package_title || '-'}</Td>
                                                <Td>{formatLabel(event.status)}</Td>
                                                <Td className="text-right">
                                                    {event.url ? (
                                                        <Link
                                                            href={event.url}
                                                            className="rounded-lg bg-gray-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-gray-700"
                                                        >
                                                            Open
                                                        </Link>
                                                    ) : (
                                                        <span className="text-xs text-gray-400">-</span>
                                                    )}
                                                </Td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="6" className="px-4 py-10 text-center text-sm text-gray-500">
                                                No calendar events found for selected filters.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}

function CalendarEventCard({ event }) {
    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${badgeClass(event.color)}`}>
                        {event.event_type_label}
                    </span>

                    <h4 className="mt-2 font-semibold text-gray-900">
                        {event.title}
                    </h4>

                    <p className="mt-1 text-sm text-gray-500">
                        {event.subtitle || '-'}
                    </p>
                </div>

                {event.url && (
                    <Link
                        href={event.url}
                        className="rounded-lg bg-gray-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-gray-700"
                    >
                        Open
                    </Link>
                )}
            </div>

            <div className="mt-4 space-y-1 text-sm text-gray-600">
                <p>
                    <strong>Customer:</strong> {event.customer_name || '-'}
                </p>
                <p>
                    <strong>Contact:</strong> {event.customer_email || event.customer_phone || '-'}
                </p>
                <p>
                    <strong>Package:</strong> {event.package_title || '-'}
                </p>
                <p>
                    <strong>Status:</strong> {formatLabel(event.status)}
                </p>
                {event.time && (
                    <p>
                        <strong>Time:</strong> {event.time}
                    </p>
                )}
                {event.amount !== null && event.amount !== undefined && (
                    <p>
                        <strong>Amount:</strong> {event.currency || 'USD'} {Number(event.amount || 0).toLocaleString()}
                    </p>
                )}
            </div>
        </div>
    );
}

function SelectField({
    label,
    value,
    onChange,
    options = {},
    emptyLabel = null,
}) {
    return (
        <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
                {label}
            </label>
            <select
                value={value || ''}
                onChange={(event) => onChange(event.target.value)}
                className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            >
                {emptyLabel && <option value="">{emptyLabel}</option>}
                {Object.entries(options).map(([key, label]) => (
                    <option key={key} value={key}>
                        {label}
                    </option>
                ))}
            </select>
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

function badgeClass(color) {
    const classes = {
        indigo: 'bg-indigo-50 text-indigo-700',
        emerald: 'bg-emerald-50 text-emerald-700',
        amber: 'bg-amber-50 text-amber-700',
        blue: 'bg-blue-50 text-blue-700',
        rose: 'bg-rose-50 text-rose-700',
        purple: 'bg-purple-50 text-purple-700',
    };

    return classes[color] || 'bg-gray-100 text-gray-700';
}

function legendColor(type) {
    const classes = {
        booking_travel_date: 'bg-indigo-500',
        booking_plan_pickup_date: 'bg-emerald-500',
        payment_date: 'bg-amber-500',
        document_issue_date: 'bg-blue-500',
        document_valid_until_date: 'bg-rose-500',
        communication_follow_up_date: 'bg-purple-500',
    };

    return classes[type] || 'bg-gray-400';
}

function formatLabel(value) {
    if (!value) return '-';

    return String(value).replaceAll('_', ' ');
}

function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}
