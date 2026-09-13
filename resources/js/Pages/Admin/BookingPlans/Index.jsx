import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { can } from '@/Utils/can';
import {
    ClipboardList,
    Edit,
    Plus,
    Search,
    Trash2,
} from 'lucide-react';

export default function Index({
    plans = {},
    filters = {},
    statuses = {},
    users = [],
}) {
    const { props } = usePage();
    const user = props.auth?.user;

    const data = plans?.data ?? [];

    const submitFilters = (event) => {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        router.get(route('admin.booking-plans.index'), {
            search: formData.get('search') || '',
            status: formData.get('status') || '',
            assigned_user_id: formData.get('assigned_user_id') || '',
        }, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const deletePlan = (plan) => {
        if (!window.confirm('Delete this booking plan?')) return;

        router.delete(route('admin.booking-plans.destroy', plan.uuid), {
            preserveScroll: true,
        });
    };

    const badgeClass = (status) => {
        const classes = {
            draft: 'bg-gray-100 text-gray-700',
            planning: 'bg-blue-100 text-blue-700',
            quoted: 'bg-purple-100 text-purple-700',
            confirmed: 'bg-green-100 text-green-700',
            cancelled: 'bg-red-100 text-red-700',
            completed: 'bg-emerald-100 text-emerald-700',
        };

        return classes[status] ?? 'bg-gray-100 text-gray-700';
    };

    return (
        <AdminLayout
            user={user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Booking Plans
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage internal trip planning for submitted tour bookings.
                    </p>
                </div>
            }
        >
            <Head title="Booking Plans" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl space-y-6 sm:px-6 lg:px-8">
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                            <div>
                                <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
                                    <ClipboardList className="h-5 w-5 text-indigo-600" />
                                    Internal Trip Plans
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Create quotations, checklist notes, pickup plans, hotel notes and internal arrangements.
                                </p>
                            </div>

                            {can(user, 'create booking plans') && (
                                <Link
                                    href={route('admin.booking-plans.create')}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
                                >
                                    <Plus className="h-4 w-4" />
                                    Create Plan
                                </Link>
                            )}
                        </div>

                        <form onSubmit={submitFilters} className="mt-6 grid gap-4 md:grid-cols-4">
                            <div className="md:col-span-2">
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Search
                                </label>
                                <div className="relative">
                                    <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                                    <input
                                        type="text"
                                        name="search"
                                        defaultValue={filters.search ?? ''}
                                        placeholder="Customer, phone, package, location..."
                                        className="w-full rounded-xl border-gray-300 pl-9 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Status
                                </label>
                                <select
                                    name="status"
                                    defaultValue={filters.status ?? ''}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                >
                                    <option value="">All statuses</option>
                                    {Object.entries(statuses).map(([value, label]) => (
                                        <option key={value} value={value}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Assigned Admin
                                </label>
                                <select
                                    name="assigned_user_id"
                                    defaultValue={filters.assigned_user_id ?? ''}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                >
                                    <option value="">All users</option>
                                    {users.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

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
                                        <th className="px-4 py-3 text-left font-semibold text-gray-600">
                                            Customer
                                        </th>
                                        <th className="px-4 py-3 text-left font-semibold text-gray-600">
                                            Package
                                        </th>
                                        <th className="px-4 py-3 text-left font-semibold text-gray-600">
                                            Pickup
                                        </th>
                                        <th className="px-4 py-3 text-left font-semibold text-gray-600">
                                            Price
                                        </th>
                                        <th className="px-4 py-3 text-left font-semibold text-gray-600">
                                            Assigned
                                        </th>
                                        <th className="px-4 py-3 text-left font-semibold text-gray-600">
                                            Status
                                        </th>
                                        <th className="px-4 py-3 text-right font-semibold text-gray-600">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100 bg-white">
                                    {data.length === 0 && (
                                        <tr>
                                            <td colSpan="7" className="px-4 py-10 text-center text-gray-500">
                                                No booking plans found. The silence is very professional.
                                            </td>
                                        </tr>
                                    )}

                                    {data.map((plan) => {
                                        const booking = plan.tour_booking;
                                        const tourPackage = booking?.tour_package;

                                        return (
                                            <tr key={plan.id} className="hover:bg-gray-50">
                                                <td className="px-4 py-4">
                                                    <div className="font-semibold text-gray-900">
                                                        {booking?.customer_name ?? 'Customer'}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        {booking?.customer_email}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        {booking?.customer_phone}
                                                    </div>
                                                </td>

                                                <td className="px-4 py-4">
                                                    <div className="font-medium text-gray-900">
                                                        {tourPackage?.title ?? '-'}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        {booking?.adults ?? 0} adults, {booking?.children ?? 0} children
                                                    </div>
                                                </td>

                                                <td className="px-4 py-4">
                                                    <div className="text-gray-900">
                                                        {plan.pickup_date ?? '-'} {plan.pickup_time ? String(plan.pickup_time).slice(0, 5) : ''}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        {plan.pickup_location ?? '-'}
                                                    </div>
                                                </td>

                                                <td className="px-4 py-4">
                                                    <div className="font-semibold text-gray-900">
                                                        {plan.final_price ? `${plan.currency} ${plan.final_price}` : '-'}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        Deposit: {plan.deposit_amount ? `${plan.currency} ${plan.deposit_amount}` : '-'}
                                                    </div>
                                                </td>

                                                <td className="px-4 py-4">
                                                    {plan.assigned_user?.name ?? '-'}
                                                </td>

                                                <td className="px-4 py-4">
                                                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${badgeClass(plan.status)}`}>
                                                        {statuses[plan.status] ?? plan.status}
                                                    </span>
                                                </td>

                                                <td className="px-4 py-4 text-right">
                                                    <div className="flex justify-end gap-2">
                                                        {can(user, 'edit booking plans') && (
                                                            <Link
                                                                href={route('admin.booking-plans.edit', plan.uuid)}
                                                                className="inline-flex rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-100"
                                                            >
                                                                <Edit className="h-4 w-4" />
                                                            </Link>
                                                        )}

                                                        {can(user, 'delete booking plans') && (
                                                            <button
                                                                type="button"
                                                                onClick={() => deletePlan(plan)}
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

                        {plans?.links?.length > 0 && (
                            <div className="border-t border-gray-100 px-4 py-4">
                                <div className="flex flex-wrap gap-2">
                                    {plans.links.map((link, index) => (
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
