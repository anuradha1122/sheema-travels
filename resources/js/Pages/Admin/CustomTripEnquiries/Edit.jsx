import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { ArrowLeft, Save } from 'lucide-react';

export default function Edit({
    enquiry,
    statusOptions,
    travelStyleOptions,
    accommodationTypeOptions,
    budgetRangeOptions,
}) {
    const { props } = usePage();

    const { data, setData, put, processing, errors } = useForm({
        customer_name: enquiry.customer_name ?? '',
        email: enquiry.email ?? '',
        phone: enquiry.phone ?? '',
        country: enquiry.country ?? '',
        preferred_destinations: enquiry.preferred_destinations ?? [],
        travel_start_date: enquiry.travel_start_date ?? '',
        travel_end_date: enquiry.travel_end_date ?? '',
        adults: enquiry.adults ?? 1,
        children: enquiry.children ?? 0,
        budget_range: enquiry.budget_range ?? '',
        accommodation_type: enquiry.accommodation_type ?? '',
        travel_style: enquiry.travel_style ?? '',
        message: enquiry.message ?? '',
        status: enquiry.status ?? 'new',
        admin_note: enquiry.admin_note ?? '',
    });

    const submit = (e) => {
        e.preventDefault();

        put(route('admin.custom-trip-enquiries.update', enquiry.uuid), {
            preserveScroll: true,
        });
    };

    const setDestinationsFromText = (value) => {
        setData(
            'preferred_destinations',
            value
                .split(',')
                .map((item) => item.trim())
                .filter(Boolean)
        );
    };

    return (
        <AdminLayout
            user={props.auth?.user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Edit Custom Trip Enquiry
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Review traveller details, update status, and add admin notes.
                    </p>
                </div>
            }
        >
            <Head title={`Edit Enquiry - ${enquiry.customer_name}`} />

            <div className="py-6">
                <div className="mx-auto max-w-5xl sm:px-6 lg:px-8">
                    <form onSubmit={submit} className="space-y-6">
                        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                            <div className="mb-6 flex items-center justify-between">
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        Customer Details
                                    </h3>
                                    <p className="text-sm text-gray-500">
                                        Submitted on {enquiry.created_at}
                                    </p>
                                </div>

                                <Link
                                    href={route('admin.custom-trip-enquiries.index')}
                                    className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                                >
                                    <ArrowLeft className="h-4 w-4" />
                                    Back
                                </Link>
                            </div>

                            <div className="grid gap-5 md:grid-cols-2">
                                <Input
                                    label="Customer Name"
                                    value={data.customer_name}
                                    onChange={(value) => setData('customer_name', value)}
                                    error={errors.customer_name}
                                />

                                <Input
                                    label="Email"
                                    type="email"
                                    value={data.email}
                                    onChange={(value) => setData('email', value)}
                                    error={errors.email}
                                />

                                <Input
                                    label="Phone"
                                    value={data.phone}
                                    onChange={(value) => setData('phone', value)}
                                    error={errors.phone}
                                />

                                <Input
                                    label="Country"
                                    value={data.country}
                                    onChange={(value) => setData('country', value)}
                                    error={errors.country}
                                />
                            </div>
                        </div>

                        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                            <h3 className="mb-6 text-lg font-semibold text-gray-900">
                                Trip Details
                            </h3>

                            <div className="grid gap-5 md:grid-cols-2">
                                <Input
                                    label="Preferred Destinations"
                                    value={data.preferred_destinations.join(', ')}
                                    onChange={setDestinationsFromText}
                                    error={errors.preferred_destinations}
                                    placeholder="Sigiriya, Kandy, Ella"
                                />

                                <Select
                                    label="Status"
                                    value={data.status}
                                    onChange={(value) => setData('status', value)}
                                    options={statusOptions}
                                    error={errors.status}
                                />

                                <Input
                                    label="Travel Start Date"
                                    type="date"
                                    value={data.travel_start_date}
                                    onChange={(value) =>
                                        setData('travel_start_date', value)
                                    }
                                    error={errors.travel_start_date}
                                />

                                <Input
                                    label="Travel End Date"
                                    type="date"
                                    value={data.travel_end_date}
                                    onChange={(value) => setData('travel_end_date', value)}
                                    error={errors.travel_end_date}
                                />

                                <Input
                                    label="Adults"
                                    type="number"
                                    value={data.adults}
                                    onChange={(value) => setData('adults', value)}
                                    error={errors.adults}
                                />

                                <Input
                                    label="Children"
                                    type="number"
                                    value={data.children}
                                    onChange={(value) => setData('children', value)}
                                    error={errors.children}
                                />

                                <Select
                                    label="Budget Range"
                                    value={data.budget_range}
                                    onChange={(value) => setData('budget_range', value)}
                                    options={budgetRangeOptions}
                                    error={errors.budget_range}
                                />

                                <Select
                                    label="Accommodation Type"
                                    value={data.accommodation_type}
                                    onChange={(value) =>
                                        setData('accommodation_type', value)
                                    }
                                    options={accommodationTypeOptions}
                                    error={errors.accommodation_type}
                                />

                                <Select
                                    label="Travel Style"
                                    value={data.travel_style}
                                    onChange={(value) => setData('travel_style', value)}
                                    options={travelStyleOptions}
                                    error={errors.travel_style}
                                />
                            </div>

                            <div className="mt-5">
                                <Textarea
                                    label="Special Requirements / Message"
                                    value={data.message}
                                    onChange={(value) => setData('message', value)}
                                    error={errors.message}
                                />
                            </div>
                        </div>

                        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                            <Textarea
                                label="Admin Note"
                                value={data.admin_note}
                                onChange={(value) => setData('admin_note', value)}
                                error={errors.admin_note}
                                rows={5}
                            />
                        </div>

                        <div className="flex justify-end gap-3">
                            <Link
                                href={route('admin.custom-trip-enquiries.index')}
                                className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                            >
                                Cancel
                            </Link>

                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-amber-700 disabled:opacity-60"
                            >
                                <Save className="h-4 w-4" />
                                {processing ? 'Saving...' : 'Update Enquiry'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}

function Input({
    label,
    value,
    onChange,
    error,
    type = 'text',
    placeholder = '',
}) {
    return (
        <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
                {label}
            </label>
            <input
                type={type}
                value={value}
                placeholder={placeholder}
                onChange={(e) => onChange(e.target.value)}
                className="w-full rounded-xl border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
            />
            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
    );
}

function Select({ label, value, onChange, options, error }) {
    return (
        <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
                {label}
            </label>
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full rounded-xl border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
            >
                <option value="">Select option</option>
                {Object.entries(options).map(([key, label]) => (
                    <option key={key} value={key}>
                        {label}
                    </option>
                ))}
            </select>
            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
    );
}

function Textarea({ label, value, onChange, error, rows = 6 }) {
    return (
        <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
                {label}
            </label>
            <textarea
                value={value}
                rows={rows}
                onChange={(e) => onChange(e.target.value)}
                className="w-full rounded-xl border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
            />
            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
    );
}
