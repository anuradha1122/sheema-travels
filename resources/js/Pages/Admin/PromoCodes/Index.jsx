import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    BadgePercent,
    CheckCircle2,
    Clock3,
    Gift,
    Plus,
    RefreshCcw,
    Search,
    Trash2,
    XCircle,
} from 'lucide-react';
import { useState } from 'react';

function formatNumber(value) {
    return Number(value || 0).toLocaleString();
}

function formatDiscount(promoCode) {
    if (promoCode.discount_type === 'percentage') {
        return `${promoCode.discount_value}%`;
    }

    return `${promoCode.discount_value}`;
}

function statusClass(status) {
    const classes = {
        active: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
        inactive: 'bg-amber-50 text-amber-700 ring-amber-200',
        expired: 'bg-rose-50 text-rose-700 ring-rose-200',
    };

    return classes[status] || 'bg-gray-100 text-gray-700 ring-gray-200';
}

function discountClass(type) {
    const classes = {
        percentage: 'bg-indigo-50 text-indigo-700 ring-indigo-200',
        fixed: 'bg-cyan-50 text-cyan-700 ring-cyan-200',
    };

    return classes[type] || 'bg-gray-100 text-gray-700 ring-gray-200';
}

function formatLabel(value) {
    if (!value) return '-';

    return String(value).replaceAll('_', ' ');
}

function StatCard({ title, value, subtitle, icon: Icon, color }) {
    return (
        <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${color}`} />

            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-sm font-medium text-gray-500">
                        {title}
                    </p>
                    <p className="mt-2 text-2xl font-bold text-gray-900">
                        {value}
                    </p>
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

export default function Index({
    promoCodes = {},
    filters = {},
    summary = {},
    discountTypes = {},
    statuses = {},
    packages = [],
    can = {},
}) {
    const { props } = usePage();
    const user = props.auth?.user;

    const [form, setForm] = useState({
        search: filters.search || '',
        discount_type: filters.discount_type || '',
        status: filters.status || '',
        tour_package_id: filters.tour_package_id || '',
    });

    const submit = (event) => {
        event.preventDefault();

        router.get(route('admin.promo-codes.index'), form, {
            preserveScroll: true,
            preserveState: true,
            replace: true,
        });
    };

    const reset = () => {
        router.get(route('admin.promo-codes.index'), {}, {
            preserveScroll: true,
            replace: true,
        });
    };

    const destroy = (promoCode) => {
        if (!confirm('Delete this promo code?')) {
            return;
        }

        router.delete(route('admin.promo-codes.destroy', promoCode.uuid), {
            preserveScroll: true,
        });
    };

    const cards = [
        {
            title: 'Total Codes',
            value: formatNumber(summary.total),
            subtitle: 'Filtered promo codes',
            icon: BadgePercent,
            color: 'from-indigo-500 to-cyan-600',
        },
        {
            title: 'Active',
            value: formatNumber(summary.active),
            subtitle: 'Can be used now',
            icon: CheckCircle2,
            color: 'from-emerald-500 to-teal-600',
        },
        {
            title: 'Inactive',
            value: formatNumber(summary.inactive),
            subtitle: 'Paused codes',
            icon: Clock3,
            color: 'from-amber-500 to-orange-600',
        },
        {
            title: 'Expired',
            value: formatNumber(summary.expired),
            subtitle: 'No longer valid',
            icon: XCircle,
            color: 'from-red-500 to-rose-600',
        },
        {
            title: 'Total Used',
            value: formatNumber(summary.total_used),
            subtitle: 'Usage count',
            icon: Gift,
            color: 'from-violet-500 to-fuchsia-600',
        },
    ];

    return (
        <AdminLayout
            user={user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Promo Codes
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage customer booking discount codes.
                    </p>
                </div>
            }
        >
            <Head title="Promo Codes" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-cyan-900 p-6 text-white shadow-xl">
                        <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-cyan-400/20 blur-3xl" />
                        <div className="absolute -bottom-20 left-10 h-52 w-52 rounded-full bg-indigo-400/20 blur-3xl" />

                        <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                            <div>
                                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/80">
                                    <BadgePercent className="h-4 w-4" />
                                    Discount control
                                </div>

                                <h1 className="mt-4 text-2xl font-bold">
                                    Promo Codes
                                </h1>

                                <p className="mt-2 max-w-2xl text-sm text-gray-200">
                                    Create and manage booking discount codes. Because apparently “SALE10” has more emotional power than a reasonable pricing policy.
                                </p>
                            </div>

                            {can.create && (
                                <Link
                                    href={route('admin.promo-codes.create')}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-gray-100"
                                >
                                    <Plus className="h-4 w-4" />
                                    Add Promo Code
                                </Link>
                            )}
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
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
                            <div className="md:col-span-2">
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Search
                                </label>
                                <input
                                    type="text"
                                    value={form.search}
                                    onChange={(event) => setForm({ ...form, search: event.target.value })}
                                    placeholder="Code, title, email"
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                />
                            </div>

                            <SelectField
                                label="Discount Type"
                                value={form.discount_type}
                                onChange={(value) => setForm({ ...form, discount_type: value })}
                                options={discountTypes}
                                emptyLabel="All Types"
                            />

                            <SelectField
                                label="Status"
                                value={form.status}
                                onChange={(value) => setForm({ ...form, status: value })}
                                options={statuses}
                                emptyLabel="All Statuses"
                            />

                            <SelectField
                                label="Package"
                                value={form.tour_package_id}
                                onChange={(value) => setForm({ ...form, tour_package_id: value })}
                                options={packages.reduce((items, item) => {
                                    items[item.id] = item.title;
                                    return items;
                                }, {})}
                                emptyLabel="All Packages"
                            />

                            <div className="flex gap-2 md:col-span-5">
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
                                    Reset
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                        <div className="h-1 bg-gradient-to-r from-indigo-500 to-cyan-600" />

                        <div className="border-b border-gray-100 px-5 py-4">
                            <h3 className="text-base font-semibold text-gray-900">
                                Promo Code List
                            </h3>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 text-sm">
                                <thead>
                                    <tr className="text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                                        <th className="px-5 py-3">Code</th>
                                        <th className="px-5 py-3">Title</th>
                                        <th className="px-5 py-3">Discount</th>
                                        <th className="px-5 py-3">Package</th>
                                        <th className="px-5 py-3">Usage</th>
                                        <th className="px-5 py-3">Validity</th>
                                        <th className="px-5 py-3">Status</th>
                                        <th className="px-5 py-3 text-right">Actions</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">
                                    {promoCodes.data?.length > 0 ? (
                                        promoCodes.data.map((promoCode) => (
                                            <tr key={promoCode.uuid}>
                                                <td className="px-5 py-4">
                                                    <span className="rounded-xl bg-gray-900 px-3 py-1.5 font-mono text-xs font-bold text-white">
                                                        {promoCode.code}
                                                    </span>
                                                </td>

                                                <td className="px-5 py-4">
                                                    <p className="font-semibold text-gray-900">
                                                        {promoCode.title}
                                                    </p>

                                                    <div className="mt-1 space-y-0.5 text-xs font-medium text-gray-500">
                                                        {promoCode.restricted_customer_email && (
                                                            <p>Email: {promoCode.restricted_customer_email}</p>
                                                        )}

                                                        {promoCode.created_by && (
                                                            <p>By: {promoCode.created_by}</p>
                                                        )}
                                                    </div>
                                                </td>

                                                <td className="px-5 py-4">
                                                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ring-1 ${discountClass(promoCode.discount_type)}`}>
                                                        {formatLabel(promoCode.discount_type)} - {formatDiscount(promoCode)}
                                                    </span>
                                                </td>

                                                <td className="px-5 py-4 font-semibold text-gray-700">
                                                    {promoCode.package_title || 'All Packages'}
                                                </td>

                                                <td className="px-5 py-4 font-semibold text-gray-700">
                                                    {promoCode.used_count || 0}
                                                    {promoCode.usage_limit ? ` / ${promoCode.usage_limit}` : ' / Unlimited'}
                                                </td>

                                                <td className="px-5 py-4 text-xs font-semibold text-gray-600">
                                                    <p>From: {promoCode.valid_from || '-'}</p>
                                                    <p>Until: {promoCode.valid_until || '-'}</p>
                                                </td>

                                                <td className="px-5 py-4">
                                                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ring-1 ${statusClass(promoCode.status)}`}>
                                                        {formatLabel(promoCode.status)}
                                                    </span>
                                                </td>

                                                <td className="px-5 py-4">
                                                    <div className="flex flex-wrap justify-end gap-2">
                                                        {can.edit && (
                                                            <Link
                                                                href={promoCode.edit_url}
                                                                className="inline-flex rounded-lg bg-gray-900 px-3 py-2 text-xs font-semibold text-white hover:bg-gray-700"
                                                            >
                                                                Edit
                                                            </Link>
                                                        )}

                                                        {can.delete && (
                                                            <button
                                                                type="button"
                                                                onClick={() => destroy(promoCode)}
                                                                className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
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
                                            <td colSpan="8" className="px-5 py-12 text-center text-sm font-semibold text-gray-500">
                                                No promo codes found. Customers will have to suffer full price, the horror.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {promoCodes.links && (
                            <div className="flex flex-wrap gap-2 border-t border-gray-100 px-5 py-4">
                                {promoCodes.links.map((link, index) => (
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
