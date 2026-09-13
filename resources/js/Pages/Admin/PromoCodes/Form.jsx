import { Link } from '@inertiajs/react';
import {
    ArrowLeft,
    BadgePercent,
    CalendarDays,
    Save,
} from 'lucide-react';

export default function Form({
    mode = 'create',
    form,
    discountTypes = {},
    statuses = {},
    packages = [],
    onSubmit,
}) {
    const { data, setData, processing, errors } = form;

    const packageOptions = packages.reduce((items, item) => {
        items[item.id] = item.title;
        return items;
    }, {});

    return (
        <form onSubmit={onSubmit} className="space-y-6">
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <div className="mb-5 flex items-start gap-3">
                    <div className="rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-600 p-3 text-white shadow-sm">
                        <BadgePercent className="h-5 w-5" />
                    </div>

                    <div>
                        <h3 className="text-lg font-bold text-gray-900">
                            Promo Code Details
                        </h3>
                        <p className="text-sm font-medium text-gray-500">
                            Create a booking discount code for customers.
                        </p>
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <TextInput
                        label="Promo Code"
                        value={data.code}
                        onChange={(value) => setData('code', value.toUpperCase())}
                        error={errors.code}
                        placeholder="CEYLON10"
                        required
                    />

                    <TextInput
                        label="Title"
                        value={data.title}
                        onChange={(value) => setData('title', value)}
                        error={errors.title}
                        placeholder="Ceylon Summer Discount"
                        required
                    />

                    <SelectInput
                        label="Discount Type"
                        value={data.discount_type}
                        onChange={(value) => setData('discount_type', value)}
                        error={errors.discount_type}
                        options={discountTypes}
                        required
                    />

                    <TextInput
                        label={data.discount_type === 'percentage' ? 'Discount Percentage' : 'Discount Amount'}
                        type="number"
                        step="0.01"
                        value={data.discount_value}
                        onChange={(value) => setData('discount_value', value)}
                        error={errors.discount_value}
                        required
                    />

                    <TextInput
                        label="Minimum Booking Amount"
                        type="number"
                        step="0.01"
                        value={data.minimum_booking_amount}
                        onChange={(value) => setData('minimum_booking_amount', value)}
                        error={errors.minimum_booking_amount}
                        placeholder="Optional"
                    />

                    <TextInput
                        label="Maximum Discount Amount"
                        type="number"
                        step="0.01"
                        value={data.maximum_discount_amount}
                        onChange={(value) => setData('maximum_discount_amount', value)}
                        error={errors.maximum_discount_amount}
                        placeholder="Optional"
                    />

                    <TextInput
                        label="Usage Limit"
                        type="number"
                        value={data.usage_limit}
                        onChange={(value) => setData('usage_limit', value)}
                        error={errors.usage_limit}
                        placeholder="Optional"
                    />

                    <SelectInput
                        label="Status"
                        value={data.status}
                        onChange={(value) => setData('status', value)}
                        error={errors.status}
                        options={statuses}
                        required
                    />

                    <SelectInput
                        label="Tour Package"
                        value={data.tour_package_id}
                        onChange={(value) => setData('tour_package_id', value)}
                        error={errors.tour_package_id}
                        options={packageOptions}
                        emptyLabel="All Packages"
                    />

                    <TextInput
                        label="Restricted Customer Email"
                        type="email"
                        value={data.restricted_customer_email}
                        onChange={(value) => setData('restricted_customer_email', value)}
                        error={errors.restricted_customer_email}
                        placeholder="Optional"
                    />
                </div>

                <div className="mt-4">
                    <TextareaInput
                        label="Description"
                        value={data.description}
                        onChange={(value) => setData('description', value)}
                        error={errors.description}
                    />
                </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <div className="mb-5 flex items-start gap-3">
                    <div className="rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 p-3 text-white shadow-sm">
                        <CalendarDays className="h-5 w-5" />
                    </div>

                    <div>
                        <h3 className="text-lg font-bold text-gray-900">
                            Validity Period
                        </h3>
                        <p className="text-sm font-medium text-gray-500">
                            Control when this promo code can be used.
                        </p>
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <TextInput
                        label="Valid From"
                        type="date"
                        value={data.valid_from}
                        onChange={(value) => setData('valid_from', value)}
                        error={errors.valid_from}
                    />

                    <TextInput
                        label="Valid Until"
                        type="date"
                        value={data.valid_until}
                        onChange={(value) => setData('valid_until', value)}
                        error={errors.valid_until}
                    />
                </div>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 shadow-sm">
                <TextareaInput
                    label="Admin Note"
                    value={data.admin_note}
                    onChange={(value) => setData('admin_note', value)}
                    error={errors.admin_note}
                    placeholder="Internal note. Not visible to customers."
                />
            </div>

            <div className="flex flex-wrap items-center gap-3">
                <button
                    type="submit"
                    disabled={processing}
                    className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-700 disabled:opacity-60"
                >
                    <Save className="h-4 w-4" />
                    {mode === 'create' ? 'Create Promo Code' : 'Update Promo Code'}
                </button>

                <Link
                    href={route('admin.promo-codes.index')}
                    className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                </Link>
            </div>
        </form>
    );
}

function TextInput({
    label,
    value,
    onChange,
    error,
    type = 'text',
    step,
    placeholder = '',
    required = false,
}) {
    return (
        <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
                {label}
                {required && <span className="text-red-500"> *</span>}
            </label>

            <input
                type={type}
                step={step}
                value={value || ''}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />

            {error && (
                <p className="mt-1 text-sm font-semibold text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}

function SelectInput({
    label,
    value,
    onChange,
    error,
    options = {},
    emptyLabel = null,
    required = false,
}) {
    return (
        <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
                {label}
                {required && <span className="text-red-500"> *</span>}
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

            {error && (
                <p className="mt-1 text-sm font-semibold text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}

function TextareaInput({
    label,
    value,
    onChange,
    error,
    placeholder = '',
}) {
    return (
        <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
                {label}
            </label>

            <textarea
                value={value || ''}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                rows="4"
                className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />

            {error && (
                <p className="mt-1 text-sm font-semibold text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}
