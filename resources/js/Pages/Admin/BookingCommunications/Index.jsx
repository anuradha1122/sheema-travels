import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { can } from '@/Utils/can';
import {
    Edit,
    MessageSquareText,
    Paperclip,
    Plus,
    Search,
    Trash2,
} from 'lucide-react';

export default function Index({
    communications = {},
    filters = {},
    communicationTypes = {},
    directions = {},
    statuses = {},
    users = [],
}) {
    const { props } = usePage();
    const user = props.auth?.user;
    const data = communications?.data ?? [];

    const submitFilters = (event) => {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        router.get(route('admin.booking-communications.index'), {
            search: formData.get('search') || '',
            communication_type: formData.get('communication_type') || '',
            direction: formData.get('direction') || '',
            status: formData.get('status') || '',
            handled_by: formData.get('handled_by') || '',
        }, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const deleteCommunication = (communication) => {
        if (!window.confirm('Delete this communication log?')) return;

        router.delete(route('admin.booking-communications.destroy', communication.uuid), {
            preserveScroll: true,
        });
    };

    const statusClass = (status) => {
        const classes = {
            draft: 'bg-gray-100 text-gray-700',
            sent: 'bg-blue-100 text-blue-700',
            received: 'bg-green-100 text-green-700',
            failed: 'bg-red-100 text-red-700',
            completed: 'bg-emerald-100 text-emerald-700',
            archived: 'bg-purple-100 text-purple-700',
        };

        return classes[status] ?? 'bg-gray-100 text-gray-700';
    };

    const directionClass = (direction) => {
        const classes = {
            incoming: 'bg-orange-100 text-orange-700',
            outgoing: 'bg-indigo-100 text-indigo-700',
            internal: 'bg-slate-100 text-slate-700',
        };

        return classes[direction] ?? 'bg-gray-100 text-gray-700';
    };

    return (
        <AdminLayout
            user={user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Customer Communication Logs
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Track emails, calls, WhatsApp messages, meetings and internal notes.
                    </p>
                </div>
            }
        >
            <Head title="Customer Communication Logs" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl space-y-6 sm:px-6 lg:px-8">
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                            <div>
                                <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
                                    <MessageSquareText className="h-5 w-5 text-indigo-600" />
                                    Communication History
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Keep every customer conversation attached to the correct booking.
                                </p>
                            </div>

                            {can(user, 'create booking communications') && (
                                <Link
                                    href={route('admin.booking-communications.create')}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
                                >
                                    <Plus className="h-4 w-4" />
                                    Add Communication
                                </Link>
                            )}
                        </div>

                        <form onSubmit={submitFilters} className="mt-6 grid gap-4 md:grid-cols-5">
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
                                        placeholder="Subject, customer, package..."
                                        className="w-full rounded-xl border-gray-300 pl-9 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    />
                                </div>
                            </div>

                            <SelectFilter label="Type" name="communication_type" value={filters.communication_type} options={communicationTypes} />
                            <SelectFilter label="Direction" name="direction" value={filters.direction} options={directions} />
                            <SelectFilter label="Status" name="status" value={filters.status} options={statuses} />

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Handled By
                                </label>
                                <select
                                    name="handled_by"
                                    defaultValue={filters.handled_by ?? ''}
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

                            <div className="md:col-span-5">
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
                                        <th className="px-4 py-3 text-left font-semibold text-gray-600">Communication</th>
                                        <th className="px-4 py-3 text-left font-semibold text-gray-600">Customer</th>
                                        <th className="px-4 py-3 text-left font-semibold text-gray-600">Package</th>
                                        <th className="px-4 py-3 text-left font-semibold text-gray-600">Date / Follow Up</th>
                                        <th className="px-4 py-3 text-left font-semibold text-gray-600">Handled By</th>
                                        <th className="px-4 py-3 text-left font-semibold text-gray-600">Status</th>
                                        <th className="px-4 py-3 text-right font-semibold text-gray-600">Actions</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100 bg-white">
                                    {data.length === 0 && (
                                        <tr>
                                            <td colSpan="7" className="px-4 py-10 text-center text-gray-500">
                                                No communication logs found. Everyone is suspiciously quiet.
                                            </td>
                                        </tr>
                                    )}

                                    {data.map((communication) => {
                                        const booking = communication.tour_booking;
                                        const tourPackage = booking?.tour_package;

                                        return (
                                            <tr key={communication.id} className="hover:bg-gray-50">
                                                <td className="px-4 py-4">
                                                    <div className="font-semibold text-gray-900">
                                                        {communication.subject || 'No subject'}
                                                    </div>
                                                    <div className="mt-1 flex flex-wrap gap-1">
                                                        <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-semibold text-gray-700">
                                                            {communicationTypes[communication.communication_type] ?? communication.communication_type}
                                                        </span>
                                                        <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${directionClass(communication.direction)}`}>
                                                            {directions[communication.direction] ?? communication.direction}
                                                        </span>
                                                        {communication.attachment_url && (
                                                            <a
                                                                href={communication.attachment_url}
                                                                target="_blank"
                                                                rel="noreferrer"
                                                                className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700"
                                                            >
                                                                <Paperclip className="h-3 w-3" />
                                                                Attachment
                                                            </a>
                                                        )}
                                                    </div>
                                                </td>

                                                <td className="px-4 py-4">
                                                    <div className="font-medium text-gray-900">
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
                                                    <div className="text-gray-900">
                                                        {communication.communication_date
                                                            ? String(communication.communication_date).replace('T', ' ')
                                                            : '-'}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        Follow up: {communication.next_follow_up_date ?? '-'}
                                                    </div>
                                                </td>

                                                <td className="px-4 py-4">
                                                    {communication.handled_by_user?.name ?? '-'}
                                                </td>

                                                <td className="px-4 py-4">
                                                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusClass(communication.status)}`}>
                                                        {statuses[communication.status] ?? communication.status}
                                                    </span>
                                                </td>

                                                <td className="px-4 py-4 text-right">
                                                    <div className="flex justify-end gap-2">
                                                        {can(user, 'edit booking communications') && (
                                                            <Link
                                                                href={route('admin.booking-communications.edit', communication.uuid)}
                                                                className="inline-flex rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-100"
                                                            >
                                                                <Edit className="h-4 w-4" />
                                                            </Link>
                                                        )}

                                                        {can(user, 'delete booking communications') && (
                                                            <button
                                                                type="button"
                                                                onClick={() => deleteCommunication(communication)}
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

                        {communications?.links?.length > 0 && (
                            <div className="border-t border-gray-100 px-4 py-4">
                                <div className="flex flex-wrap gap-2">
                                    {communications.links.map((link, index) => (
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
