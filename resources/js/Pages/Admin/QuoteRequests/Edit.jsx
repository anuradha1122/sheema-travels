import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import {
    ArrowLeft,
    CalendarDays,
    Phone,
    Save,
    User,
    Users,
} from 'lucide-react';

function formatDate(value) {
    if (!value) {
        return '-';
    }

    return new Date(value).toLocaleDateString();
}

function formatDateTime(value) {
    if (!value) {
        return '-';
    }

    return new Date(value).toLocaleString();
}

function Input({ label, error, ...props }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
                {label}
            </label>

            <input
                {...props}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm shadow-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
            />

            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
    );
}

function Textarea({ label, error, ...props }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
                {label}
            </label>

            <textarea
                {...props}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm shadow-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
            />

            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
    );
}

function Select({ label, error, children, ...props }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
                {label}
            </label>

            <select
                {...props}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm shadow-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
            >
                {children}
            </select>

            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
    );
}

function SummaryCard({ icon: Icon, label, value }) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3">
                <div className="rounded-xl bg-teal-50 p-3 text-teal-800">
                    <Icon className="h-5 w-5" />
                </div>
                <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
                        {label}
                    </p>
                    <p className="mt-1 font-black text-slate-900">
                        {value || '-'}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default function Edit({
    quoteRequest,
    statusOptions = {},
    packages = [],
}) {
    const { data, setData, put, processing, errors } = useForm({
        tour_package_id: quoteRequest.tour_package_id ?? '',
        customer_name: quoteRequest.customer_name ?? '',
        customer_email: quoteRequest.customer_email ?? '',
        customer_phone: quoteRequest.customer_phone ?? '',
        customer_country: quoteRequest.customer_country ?? '',
        travel_date: quoteRequest.travel_date ?? '',
        adults: quoteRequest.adults ?? 1,
        children: quoteRequest.children ?? 0,
        message: quoteRequest.message ?? '',
        status: quoteRequest.status ?? 'new',
        admin_note: quoteRequest.admin_note ?? '',
    });

    const submit = (e) => {
        e.preventDefault();

        put(route('admin.quote-requests.update', quoteRequest.uuid), {
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-xl font-bold text-slate-900">
                        Edit Quote Request
                    </h1>
                    <p className="text-sm text-slate-500">
                        Update inquiry details, package relationship, status and admin notes.
                    </p>
                </div>
            }
        >
            <Head title={`Quote Request - ${quoteRequest.customer_name}`} />

            <form onSubmit={submit} className="space-y-6">
                <div className="grid gap-4 md:grid-cols-4">
                    <SummaryCard
                        icon={User}
                        label="Customer"
                        value={quoteRequest.customer_name}
                    />

                    <SummaryCard
                        icon={Phone}
                        label="Phone"
                        value={quoteRequest.customer_phone}
                    />

                    <SummaryCard
                        icon={CalendarDays}
                        label="Travel Date"
                        value={formatDate(quoteRequest.travel_date)}
                    />

                    <SummaryCard
                        icon={Users}
                        label="Travelers"
                        value={`${quoteRequest.adults} adult(s), ${quoteRequest.children || 0} child(ren)`}
                    />
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="text-lg font-bold text-slate-900">
                        Customer Details
                    </h2>

                    <div className="mt-6 grid gap-6 md:grid-cols-2">
                        <Input
                            label="Customer Name"
                            required
                            value={data.customer_name}
                            onChange={(e) => setData('customer_name', e.target.value)}
                            error={errors.customer_name}
                        />

                        <Input
                            label="Customer Email"
                            type="email"
                            value={data.customer_email}
                            onChange={(e) => setData('customer_email', e.target.value)}
                            error={errors.customer_email}
                        />

                        <Input
                            label="Customer Phone"
                            required
                            value={data.customer_phone}
                            onChange={(e) => setData('customer_phone', e.target.value)}
                            error={errors.customer_phone}
                        />

                        <Input
                            label="Customer Country"
                            value={data.customer_country}
                            onChange={(e) => setData('customer_country', e.target.value)}
                            error={errors.customer_country}
                        />
                    </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="text-lg font-bold text-slate-900">
                        Travel Details
                    </h2>

                    <div className="mt-6 grid gap-6 md:grid-cols-2">
                        <Select
                            label="Tour Package"
                            value={data.tour_package_id ?? ''}
                            onChange={(e) => setData('tour_package_id', e.target.value)}
                            error={errors.tour_package_id}
                        >
                            <option value="">No package selected</option>
                            {packages.map((tourPackage) => (
                                <option key={tourPackage.id} value={tourPackage.id}>
                                    {tourPackage.title}
                                </option>
                            ))}
                        </Select>

                        <Input
                            label="Travel Date"
                            type="date"
                            value={data.travel_date ?? ''}
                            onChange={(e) => setData('travel_date', e.target.value)}
                            error={errors.travel_date}
                        />

                        <Input
                            label="Adults"
                            type="number"
                            required
                            min="1"
                            value={data.adults}
                            onChange={(e) => setData('adults', Number(e.target.value || 1))}
                            error={errors.adults}
                        />

                        <Input
                            label="Children"
                            type="number"
                            min="0"
                            value={data.children}
                            onChange={(e) => setData('children', Number(e.target.value || 0))}
                            error={errors.children}
                        />

                        <div className="md:col-span-2">
                            <Textarea
                                label="Customer Message / Special Requirements"
                                rows="5"
                                value={data.message ?? ''}
                                onChange={(e) => setData('message', e.target.value)}
                                error={errors.message}
                            />
                        </div>
                    </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="text-lg font-bold text-slate-900">
                        Admin Management
                    </h2>

                    <div className="mt-6 grid gap-6 md:grid-cols-2">
                        <Select
                            label="Status"
                            required
                            value={data.status}
                            onChange={(e) => setData('status', e.target.value)}
                            error={errors.status}
                        >
                            {Object.entries(statusOptions).map(([value, label]) => (
                                <option key={value} value={value}>
                                    {label}
                                </option>
                            ))}
                        </Select>

                        <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
                            <p>
                                <span className="font-bold text-slate-800">Created:</span>{' '}
                                {formatDateTime(quoteRequest.created_at)}
                            </p>
                            <p className="mt-1">
                                <span className="font-bold text-slate-800">Updated:</span>{' '}
                                {formatDateTime(quoteRequest.updated_at)}
                            </p>
                        </div>

                        <div className="md:col-span-2">
                            <Textarea
                                label="Admin Note"
                                rows="5"
                                value={data.admin_note ?? ''}
                                onChange={(e) => setData('admin_note', e.target.value)}
                                error={errors.admin_note}
                                placeholder="Internal note for admin team..."
                            />
                        </div>
                    </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="text-lg font-bold text-slate-900">
                        Status Timeline
                    </h2>

                    <div className="mt-4 grid gap-4 md:grid-cols-4">
                        <div className="rounded-xl bg-slate-50 p-4 text-sm">
                            <p className="font-bold text-slate-800">Contacted At</p>
                            <p className="mt-1 text-slate-500">
                                {formatDateTime(quoteRequest.contacted_at)}
                            </p>
                        </div>

                        <div className="rounded-xl bg-slate-50 p-4 text-sm">
                            <p className="font-bold text-slate-800">Quoted At</p>
                            <p className="mt-1 text-slate-500">
                                {formatDateTime(quoteRequest.quoted_at)}
                            </p>
                        </div>

                        <div className="rounded-xl bg-slate-50 p-4 text-sm">
                            <p className="font-bold text-slate-800">Confirmed At</p>
                            <p className="mt-1 text-slate-500">
                                {formatDateTime(quoteRequest.confirmed_at)}
                            </p>
                        </div>

                        <div className="rounded-xl bg-slate-50 p-4 text-sm">
                            <p className="font-bold text-slate-800">Cancelled At</p>
                            <p className="mt-1 text-slate-500">
                                {formatDateTime(quoteRequest.cancelled_at)}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                    <Link
                        href={route('admin.quote-requests.index')}
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back
                    </Link>

                    <button
                        type="submit"
                        disabled={processing}
                        className="inline-flex items-center gap-2 rounded-xl bg-teal-800 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-teal-700 disabled:opacity-50"
                    >
                        <Save className="h-4 w-4" />
                        {processing ? 'Saving...' : 'Update Quote Request'}
                    </button>
                </div>
            </form>
        </AdminLayout>
    );
}
