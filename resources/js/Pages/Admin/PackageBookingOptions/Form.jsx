import { Link } from '@inertiajs/react';
import { ArrowLeft, Save } from 'lucide-react';

export default function Form({
    form,
    submit,
    tourPackages = [],
    types = {},
    priceTypes = {},
    statuses = {},
    submitLabel,
}) {
    const { data, setData, processing, errors } = form;

    return (
        <form onSubmit={submit} className="space-y-6">
            <div>
                <Link
                    href={route('admin.package-booking-options.index')}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-amber-700"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Booking Options
                </Link>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                <h3 className="text-lg font-semibold text-gray-900">
                    Option Details
                </h3>

                <div className="mt-6 grid gap-5 md:grid-cols-2">
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Tour Package <span className="text-red-500">*</span>
                        </label>
                        <select
                            value={data.tour_package_id}
                            onChange={(e) => setData('tour_package_id', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        >
                            <option value="">Select package</option>
                            {tourPackages.map((packageItem) => (
                                <option key={packageItem.id} value={packageItem.id}>
                                    {packageItem.title}
                                </option>
                            ))}
                        </select>
                        {errors.tour_package_id && (
                            <p className="mt-1 text-sm text-red-600">{errors.tour_package_id}</p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Option Type <span className="text-red-500">*</span>
                        </label>
                        <select
                            value={data.type}
                            onChange={(e) => setData('type', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        >
                            {Object.entries(types).map(([value, label]) => (
                                <option key={value} value={value}>
                                    {label}
                                </option>
                            ))}
                        </select>
                        {errors.type && (
                            <p className="mt-1 text-sm text-red-600">{errors.type}</p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Title <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                            placeholder="3-Star Standard"
                        />
                        {errors.title && (
                            <p className="mt-1 text-sm text-red-600">{errors.title}</p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Subtitle
                        </label>
                        <input
                            type="text"
                            value={data.subtitle}
                            onChange={(e) => setData('subtitle', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                            placeholder="Selected mid-range hotels across all locations"
                        />
                        {errors.subtitle && (
                            <p className="mt-1 text-sm text-red-600">{errors.subtitle}</p>
                        )}
                    </div>

                    <div className="md:col-span-2">
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Description
                        </label>
                        <textarea
                            rows="4"
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.description && (
                            <p className="mt-1 text-sm text-red-600">{errors.description}</p>
                        )}
                    </div>
                </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                <h3 className="text-lg font-semibold text-gray-900">
                    Display & Pricing
                </h3>

                <div className="mt-6 grid gap-5 md:grid-cols-2">
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Star Rating
                        </label>
                        <select
                            value={data.star_rating}
                            onChange={(e) => setData('star_rating', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        >
                            <option value="">Not applicable</option>
                            {[1, 2, 3, 4, 5].map((rating) => (
                                <option key={rating} value={rating}>
                                    {rating} Star
                                </option>
                            ))}
                        </select>
                        {errors.star_rating && (
                            <p className="mt-1 text-sm text-red-600">{errors.star_rating}</p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Capacity
                        </label>
                        <input
                            type="number"
                            min="1"
                            value={data.capacity}
                            onChange={(e) => setData('capacity', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                            placeholder="Example: 3"
                        />
                        {errors.capacity && (
                            <p className="mt-1 text-sm text-red-600">{errors.capacity}</p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Price Type <span className="text-red-500">*</span>
                        </label>
                        <select
                            value={data.price_type}
                            onChange={(e) => setData('price_type', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        >
                            {Object.entries(priceTypes).map(([value, label]) => (
                                <option key={value} value={value}>
                                    {label}
                                </option>
                            ))}
                        </select>
                        {errors.price_type && (
                            <p className="mt-1 text-sm text-red-600">{errors.price_type}</p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Extra Price
                        </label>
                        <input
                            type="number"
                            min="0"
                            step="0.01"
                            value={data.extra_price}
                            onChange={(e) => setData('extra_price', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.extra_price && (
                            <p className="mt-1 text-sm text-red-600">{errors.extra_price}</p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Currency <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={data.currency}
                            onChange={(e) => setData('currency', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                            placeholder="USD"
                        />
                        {errors.currency && (
                            <p className="mt-1 text-sm text-red-600">{errors.currency}</p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Sort Order
                        </label>
                        <input
                            type="number"
                            min="0"
                            value={data.sort_order}
                            onChange={(e) => setData('sort_order', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.sort_order && (
                            <p className="mt-1 text-sm text-red-600">{errors.sort_order}</p>
                        )}
                    </div>
                </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                <h3 className="text-lg font-semibold text-gray-900">
                    Status
                </h3>

                <div className="mt-6 grid gap-5 md:grid-cols-2">
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Status
                        </label>
                        <select
                            value={data.status}
                            onChange={(e) => setData('status', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        >
                            {Object.entries(statuses).map(([value, label]) => (
                                <option key={value} value={value}>
                                    {label}
                                </option>
                            ))}
                        </select>
                        {errors.status && (
                            <p className="mt-1 text-sm text-red-600">{errors.status}</p>
                        )}
                    </div>

                    <div className="flex items-center pt-7">
                        <label className="inline-flex items-center gap-3">
                            <input
                                type="checkbox"
                                checked={data.is_default}
                                onChange={(e) => setData('is_default', e.target.checked)}
                                className="rounded border-gray-300 text-amber-600 shadow-sm focus:ring-amber-500"
                            />
                            <span className="text-sm font-medium text-gray-700">
                                Default selected option
                            </span>
                        </label>
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-end gap-3">
                <Link
                    href={route('admin.package-booking-options.index')}
                    className="rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                    Cancel
                </Link>

                <button
                    type="submit"
                    disabled={processing}
                    className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    <Save className="h-4 w-4" />
                    {processing ? 'Saving...' : submitLabel}
                </button>
            </div>
        </form>
    );
}
