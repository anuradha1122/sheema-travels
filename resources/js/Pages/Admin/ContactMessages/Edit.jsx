import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import {
    ArrowLeft,
    Mail,
    Phone,
    Save,
    User,
} from 'lucide-react';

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
    contactMessage,
    statusOptions = {},
}) {
    const { data, setData, put, processing, errors } = useForm({
        name: contactMessage.name ?? '',
        email: contactMessage.email ?? '',
        phone: contactMessage.phone ?? '',
        country: contactMessage.country ?? '',
        subject: contactMessage.subject ?? '',
        message: contactMessage.message ?? '',
        status: contactMessage.status ?? 'new',
        admin_note: contactMessage.admin_note ?? '',
    });

    const submit = (e) => {
        e.preventDefault();

        put(route('admin.contact-messages.update', contactMessage.uuid), {
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-xl font-bold text-slate-900">
                        Contact Message
                    </h1>
                    <p className="text-sm text-slate-500">
                        Review visitor inquiry and update status.
                    </p>
                </div>
            }
        >
            <Head title={`Contact Message - ${contactMessage.name}`} />

            <form onSubmit={submit} className="space-y-6">
                <div className="grid gap-4 md:grid-cols-3">
                    <SummaryCard
                        icon={User}
                        label="Sender"
                        value={contactMessage.name}
                    />

                    <SummaryCard
                        icon={Mail}
                        label="Email"
                        value={contactMessage.email}
                    />

                    <SummaryCard
                        icon={Phone}
                        label="Phone"
                        value={contactMessage.phone}
                    />
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="text-lg font-bold text-slate-900">
                        Sender Details
                    </h2>

                    <div className="mt-6 grid gap-6 md:grid-cols-2">
                        <Input
                            label="Name *"
                            required
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            error={errors.name}
                        />

                        <Input
                            label="Email"
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            error={errors.email}
                        />

                        <Input
                            label="Phone"
                            value={data.phone}
                            onChange={(e) => setData('phone', e.target.value)}
                            error={errors.phone}
                        />

                        <Input
                            label="Country"
                            value={data.country}
                            onChange={(e) => setData('country', e.target.value)}
                            error={errors.country}
                        />
                    </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="text-lg font-bold text-slate-900">
                        Message
                    </h2>

                    <div className="mt-6 space-y-6">
                        <Input
                            label="Subject *"
                            required
                            value={data.subject}
                            onChange={(e) => setData('subject', e.target.value)}
                            error={errors.subject}
                        />

                        <Textarea
                            label="Message *"
                            required
                            rows="8"
                            value={data.message}
                            onChange={(e) => setData('message', e.target.value)}
                            error={errors.message}
                        />
                    </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h2 className="text-lg font-bold text-slate-900">
                        Admin Management
                    </h2>

                    <div className="mt-6 grid gap-6 md:grid-cols-2">
                        <Select
                            label="Status *"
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
                                <strong>Received:</strong> {formatDateTime(contactMessage.created_at)}
                            </p>
                            <p className="mt-2">
                                <strong>Read:</strong> {formatDateTime(contactMessage.read_at)}
                            </p>
                            <p className="mt-2">
                                <strong>Replied:</strong> {formatDateTime(contactMessage.replied_at)}
                            </p>
                            <p className="mt-2">
                                <strong>Archived:</strong> {formatDateTime(contactMessage.archived_at)}
                            </p>
                        </div>

                        <div className="md:col-span-2">
                            <Textarea
                                label="Admin Note"
                                rows="5"
                                value={data.admin_note}
                                onChange={(e) => setData('admin_note', e.target.value)}
                                error={errors.admin_note}
                                placeholder="Internal note for admin team..."
                            />
                        </div>
                    </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                    <Link
                        href={route('admin.contact-messages.index')}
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
                        {processing ? 'Saving...' : 'Update Message'}
                    </button>
                </div>
            </form>
        </AdminLayout>
    );
}
