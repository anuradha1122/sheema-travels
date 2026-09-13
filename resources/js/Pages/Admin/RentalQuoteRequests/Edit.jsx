import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import {
    ArrowLeft,
    CalendarDays,
    Car,
    Mail,
    MapPin,
    Phone,
    Save,
    User,
} from 'lucide-react';

const statusClasses = {
    new: 'bg-blue-50 text-blue-700',
    contacted: 'bg-amber-50 text-amber-700',
    quoted: 'bg-purple-50 text-purple-700',
    confirmed: 'bg-emerald-50 text-emerald-700',
    cancelled: 'bg-red-50 text-red-700',
};

export default function Edit({
    rentalQuoteRequest,
    statusOptions = {},
}) {
    const { data, setData, put, processing, errors } = useForm({
        status: rentalQuoteRequest.status || 'new',
        admin_note: rentalQuoteRequest.admin_note || '',
    });

    const submit = (e) => {
        e.preventDefault();

        put(route('admin.rental-quote-requests.update', rentalQuoteRequest.uuid), {
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-xl font-bold text-slate-900">
                        Rental Quote Request
                    </h1>
                    <p className="text-sm text-slate-500">
                        Process request {rentalQuoteRequest.quote_reference}.
                    </p>
                </div>
            }
        >
            <Head title={`Rental Request ${rentalQuoteRequest.quote_reference}`} />

            <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
                <div className="space-y-6">
                    <Card title="Customer Details" icon={User}>
                        <Info label="Name" value={rentalQuoteRequest.customer_name} />
                        <Info
                            label="Email"
                            value={rentalQuoteRequest.customer_email || '-'}
                            icon={Mail}
                        />
                        <Info
                            label="Phone"
                            value={`${rentalQuoteRequest.country_code || ''} ${rentalQuoteRequest.customer_phone || ''}`}
                            icon={Phone}
                        />
                    </Card>

                    <Card title="Rental Details" icon={MapPin}>
                        <Info
                            label="Vehicle"
                            value={rentalQuoteRequest.rental_vehicle?.name || 'Not selected'}
                            icon={Car}
                        />
                        <Info
                            label="Route"
                            value={`${rentalQuoteRequest.pickup_location} → ${rentalQuoteRequest.dropoff_location}`}
                            icon={MapPin}
                        />
                        <Info
                            label="Pickup"
                            value={`${rentalQuoteRequest.pickup_date} • ${rentalQuoteRequest.pickup_time}`}
                            icon={CalendarDays}
                        />
                        <Info
                            label="Dropoff"
                            value={`${rentalQuoteRequest.dropoff_date || '-'} • ${rentalQuoteRequest.dropoff_time || '-'}`}
                            icon={CalendarDays}
                        />

                        {rentalQuoteRequest.special_request && (
                            <div className="rounded-2xl bg-slate-50 p-4">
                                <p className="text-xs font-black uppercase tracking-wide text-slate-500">
                                    Special Request
                                </p>
                                <p className="mt-2 text-sm font-semibold leading-6 text-slate-700">
                                    {rentalQuoteRequest.special_request}
                                </p>
                            </div>
                        )}
                    </Card>
                </div>

                <form onSubmit={submit} className="space-y-6">
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="flex items-start justify-between gap-3">
                            <div>
                                <p className="text-xs font-black uppercase tracking-wide text-slate-500">
                                    Reference
                                </p>
                                <h2 className="mt-1 text-xl font-black text-slate-950">
                                    {rentalQuoteRequest.quote_reference}
                                </h2>
                            </div>

                            <span
                                className={`rounded-full px-3 py-1 text-xs font-black uppercase ${
                                    statusClasses[rentalQuoteRequest.status] ||
                                    'bg-slate-100 text-slate-700'
                                }`}
                            >
                                {statusOptions[rentalQuoteRequest.status] || rentalQuoteRequest.status}
                            </span>
                        </div>

                        <div className="mt-6">
                            <label className="mb-2 block text-sm font-bold text-slate-700">
                                Status
                            </label>

                            <select
                                value={data.status}
                                onChange={(e) => setData('status', e.target.value)}
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                            >
                                {Object.entries(statusOptions).map(([value, label]) => (
                                    <option key={value} value={value}>
                                        {label}
                                    </option>
                                ))}
                            </select>

                            {errors.status && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.status}
                                </p>
                            )}
                        </div>

                        <div className="mt-6">
                            <label className="mb-2 block text-sm font-bold text-slate-700">
                                Admin Note
                            </label>

                            <textarea
                                rows="8"
                                value={data.admin_note}
                                onChange={(e) => setData('admin_note', e.target.value)}
                                placeholder="Example: Quoted USD 180 for 2 days with driver."
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                            />

                            {errors.admin_note && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.admin_note}
                                </p>
                            )}
                        </div>

                        <div className="mt-6 flex flex-wrap justify-between gap-3">
                            <Link
                                href={route('admin.rental-quote-requests.index')}
                                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                Back
                            </Link>

                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center gap-2 rounded-xl bg-teal-800 px-6 py-3 text-sm font-bold text-white hover:bg-teal-700 disabled:opacity-50"
                            >
                                <Save className="h-4 w-4" />
                                {processing ? 'Saving...' : 'Update Request'}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}

function Card({ title, icon: Icon, children }) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <Icon className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-black text-slate-950">
                    {title}
                </h2>
            </div>

            <div className="space-y-4">
                {children}
            </div>
        </div>
    );
}

function Info({ label, value, icon: Icon = null }) {
    return (
        <div className="rounded-2xl bg-slate-50 p-4">
            <div className="flex items-center gap-2">
                {Icon && <Icon className="h-4 w-4 text-teal-700" />}
                <p className="text-xs font-black uppercase tracking-wide text-slate-500">
                    {label}
                </p>
            </div>
            <p className="mt-2 text-sm font-semibold leading-6 text-slate-800">
                {value}
            </p>
        </div>
    );
}
