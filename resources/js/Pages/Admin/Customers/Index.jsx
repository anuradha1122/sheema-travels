import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    RefreshCcw,
    Search,
    Users,
    Eye,
    Globe2,
    Repeat2,
    UserCheck,
    Activity,
} from 'lucide-react';
import { useState } from 'react';

export default function Index({
    customers = {},
    filters = {},
    countries = [],
    stats = {},
    canSync = false,
}) {
    const { props } = usePage();
    const user = props.auth?.user;

    const [form, setForm] = useState({
        search: filters.search || '',
        repeat_only: filters.repeat_only || false,
        country: filters.country || '',
    });

    const submit = (event) => {
        event.preventDefault();

        router.get(route('admin.customers.index'), form, {
            preserveScroll: true,
            preserveState: true,
            replace: true,
        });
    };

    const reset = () => {
        router.get(route('admin.customers.index'), {}, {
            preserveScroll: true,
            replace: true,
        });
    };

    const syncCustomers = () => {
        router.post(route('admin.customers.sync'), {}, {
            preserveScroll: true,
        });
    };

    const statCards = [
        {
            label: 'Total Customers',
            value: stats.total_customers || 0,
            icon: Users,
            color: 'from-sky-500 to-cyan-500',
        },
        {
            label: 'Repeat Customers',
            value: stats.repeat_customers || 0,
            icon: Repeat2,
            color: 'from-violet-500 to-purple-500',
        },
        {
            label: 'Active Customers',
            value: stats.active_customers || 0,
            icon: UserCheck,
            color: 'from-emerald-500 to-teal-500',
        },
        {
            label: 'Countries',
            value: stats.countries_count || 0,
            icon: Globe2,
            color: 'from-amber-500 to-orange-500',
        },
    ];

    return (
        <AdminLayout
            user={user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Customer CRM
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        View repeat customer history from bookings, payments, enquiries and communications.
                    </p>
                </div>
            }
        >
            <Head title="Customer CRM" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-cyan-900 p-6 text-white shadow-xl">
                        <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-cyan-400/20 blur-3xl" />
                        <div className="absolute -bottom-20 left-10 h-52 w-52 rounded-full bg-indigo-400/20 blur-3xl" />

                        <div className="relative flex flex-col justify-between gap-4 md:flex-row md:items-center">
                            <div>
                                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/80">
                                    <Activity className="h-4 w-4" />
                                    Customer intelligence
                                </div>

                                <h1 className="mt-4 text-2xl font-bold">
                                    Customer CRM / Repeat Customer History
                                </h1>

                                <p className="mt-2 max-w-2xl text-sm text-gray-200">
                                    One place to understand who booked, who paid, who asked questions,
                                    and who keeps coming back. Revolutionary, apparently.
                                </p>
                            </div>

                            {canSync && (
                                <button
                                    type="button"
                                    onClick={syncCustomers}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-gray-100"
                                >
                                    <RefreshCcw className="h-4 w-4" />
                                    Sync Customers
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {statCards.map((card) => {
                            const Icon = card.icon;

                            return (
                                <div
                                    key={card.label}
                                    className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
                                >
                                    <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${card.color}`} />
                                    <div className="flex items-center justify-between">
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
                        <form onSubmit={submit} className="grid gap-4 md:grid-cols-4">
                            <div className="md:col-span-2">
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Search
                                </label>
                                <input
                                    type="text"
                                    value={form.search}
                                    onChange={(event) => setForm({ ...form, search: event.target.value })}
                                    placeholder="Name, email, phone or country"
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                />
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Country
                                </label>
                                <select
                                    value={form.country}
                                    onChange={(event) => setForm({ ...form, country: event.target.value })}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                >
                                    <option value="">All Countries</option>
                                    {countries.map((country) => (
                                        <option key={country} value={country}>
                                            {country}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="flex items-end gap-2">
                                <label className="inline-flex items-center gap-2 rounded-xl border border-gray-300 px-3 py-2 text-sm text-gray-700">
                                    <input
                                        type="checkbox"
                                        checked={form.repeat_only}
                                        onChange={(event) => setForm({ ...form, repeat_only: event.target.checked })}
                                        className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                    />
                                    Repeat only
                                </label>
                            </div>

                            <div className="flex gap-2 md:col-span-4">
                                <button
                                    type="submit"
                                    className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-700"
                                >
                                    <Search className="h-4 w-4" />
                                    Search
                                </button>

                                <button
                                    type="button"
                                    onClick={reset}
                                    className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50"
                                >
                                    <RefreshCcw className="h-4 w-4" />
                                    Reset
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                        <div className="border-b border-gray-100 px-5 py-4">
                            <h3 className="text-base font-semibold text-gray-900">
                                Customers
                            </h3>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-100 text-sm">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <Th>Customer</Th>
                                        <Th>Country</Th>
                                        <Th>Source</Th>
                                        <Th>Touchpoints</Th>
                                        <Th>Repeat</Th>
                                        <Th>Last Activity</Th>
                                        <Th className="text-right">Action</Th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100 bg-white">
                                    {customers.data?.length > 0 ? (
                                        customers.data.map((customer) => (
                                            <tr key={customer.uuid}>
                                                <Td>
                                                    <div className="font-medium text-gray-900">
                                                        {customer.name || 'Unknown Customer'}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        {customer.email || customer.phone || 'No contact'}
                                                    </div>
                                                </Td>
                                                <Td>{customer.country || '-'}</Td>
                                                <Td>{formatLabel(customer.source)}</Td>
                                                <Td>{customer.total_touchpoints || 0}</Td>
                                                <Td>
                                                    {customer.is_repeat_customer ? (
                                                        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                                                            Repeat
                                                        </span>
                                                    ) : (
                                                        <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-600">
                                                            New
                                                        </span>
                                                    )}
                                                </Td>
                                                <Td>{customer.last_activity_at || '-'}</Td>
                                                <Td className="text-right">
                                                    <Link
                                                        href={customer.show_url}
                                                        className="inline-flex items-center gap-1 rounded-lg bg-gray-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-gray-700"
                                                    >
                                                        <Eye className="h-3.5 w-3.5" />
                                                        View
                                                    </Link>
                                                </Td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="7" className="px-4 py-10 text-center text-sm text-gray-500">
                                                No customers found. Click Sync Customers if records already exist.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {customers.links && (
                            <div className="flex flex-wrap gap-2 border-t border-gray-100 px-5 py-4">
                                {customers.links.map((link, index) => (
                                    <Link
                                        key={index}
                                        href={link.url || '#'}
                                        preserveScroll
                                        className={`rounded-lg px-3 py-1.5 text-sm ${
                                            link.active
                                                ? 'bg-gray-900 text-white'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        } ${!link.url ? 'pointer-events-none opacity-50' : ''}`}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AdminLayout>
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

function formatLabel(value) {
    if (!value) return '-';

    return String(value).replaceAll('_', ' ');
}
