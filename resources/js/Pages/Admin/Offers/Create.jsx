import { Link } from '@inertiajs/react';
import {
    ArrowLeft,
    Image as ImageIcon,
    Save,
    Tag,
    Trash2,
} from 'lucide-react';

export default function Form({
    data,
    setData,
    errors,
    processing,
    onSubmit,
    submitLabel,
    tourPackages = [],
    statusOptions = {},
    discountTypeOptions = {},
    offer = null,
}) {
    const featuredPreview =
        data.featured_image instanceof File
            ? URL.createObjectURL(data.featured_image)
            : offer?.featured_image
                ? `/storage/${offer.featured_image}`
                : null;

    const bannerPreview =
        data.banner_image instanceof File
            ? URL.createObjectURL(data.banner_image)
            : offer?.banner_image
                ? `/storage/${offer.banner_image}`
                : null;

    return (
        <form onSubmit={onSubmit} className="space-y-6">
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                            Offer Details
                        </h3>
                        <p className="text-sm text-gray-500">
                            Create discounts, seasonal deals, and package promotions.
                        </p>
                    </div>

                    <Link
                        href={route('admin.offers.index')}
                        className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back
                    </Link>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Title <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            className="w-full rounded-xl border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                            placeholder="Summer Escape Offer"
                        />
                        {errors.title && (
                            <p className="mt-1 text-sm text-red-600">{errors.title}</p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Slug
                        </label>
                        <input
                            type="text"
                            value={data.slug}
                            onChange={(e) => setData('slug', e.target.value)}
                            className="w-full rounded-xl border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                            placeholder="summer-escape-offer"
                        />
                        {errors.slug && (
                            <p className="mt-1 text-sm text-red-600">{errors.slug}</p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Related Tour Package
                        </label>
                        <select
                            value={data.tour_package_id}
                            onChange={(e) => setData('tour_package_id', e.target.value)}
                            className="w-full rounded-xl border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        >
                            <option value="">General offer</option>
                            {tourPackages.map((tourPackage) => (
                                <option key={tourPackage.id} value={tourPackage.id}>
                                    {tourPackage.title}
                                </option>
                            ))}
                        </select>
                        {errors.tour_package_id && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.tour_package_id}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Promo Code
                        </label>
                        <input
                            type="text"
                            value={data.promo_code}
                            onChange={(e) =>
                                setData('promo_code', e.target.value.toUpperCase())
                            }
                            className="w-full rounded-xl border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                            placeholder="CEYLON20"
                        />
                        {errors.promo_code && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.promo_code}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Discount Type <span className="text-red-500">*</span>
                        </label>
                        <select
                            value={data.discount_type}
                            onChange={(e) => setData('discount_type', e.target.value)}
                            className="w-full rounded-xl border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        >
                            {Object.entries(discountTypeOptions).map(([value, label]) => (
                                <option key={value} value={value}>
                                    {label}
                                </option>
                            ))}
                        </select>
                        {errors.discount_type && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.discount_type}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Discount Value
                        </label>
                        <input
                            type="number"
                            step="0.01"
                            min="0"
                            value={data.discount_value}
                            onChange={(e) => setData('discount_value', e.target.value)}
                            disabled={data.discount_type === 'none'}
                            className="w-full rounded-xl border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500 disabled:bg-gray-100"
                            placeholder="20"
                        />
                        {errors.discount_value && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.discount_value}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Start Date
                        </label>
                        <input
                            type="date"
                            value={data.start_date}
                            onChange={(e) => setData('start_date', e.target.value)}
                            className="w-full rounded-xl border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.start_date && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.start_date}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            End Date
                        </label>
                        <input
                            type="date"
                            value={data.end_date}
                            onChange={(e) => setData('end_date', e.target.value)}
                            className="w-full rounded-xl border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.end_date && (
                            <p className="mt-1 text-sm text-red-600">{errors.end_date}</p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Status <span className="text-red-500">*</span>
                        </label>
                        <select
                            value={data.status}
                            onChange={(e) => setData('status', e.target.value)}
                            className="w-full rounded-xl border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        >
                            {Object.entries(statusOptions).map(([value, label]) => (
                                <option key={value} value={value}>
                                    {label}
                                </option>
                            ))}
                        </select>
                        {errors.status && (
                            <p className="mt-1 text-sm text-red-600">{errors.status}</p>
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
                            className="w-full rounded-xl border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.sort_order && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.sort_order}
                            </p>
                        )}
                    </div>
                </div>

                <div className="mt-6">
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                        Short Description
                    </label>
                    <textarea
                        value={data.short_description}
                        onChange={(e) => setData('short_description', e.target.value)}
                        rows="3"
                        className="w-full rounded-xl border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        placeholder="Brief promotional text shown on cards."
                    />
                    {errors.short_description && (
                        <p className="mt-1 text-sm text-red-600">
                            {errors.short_description}
                        </p>
                    )}
                </div>

                <div className="mt-6">
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                        Description
                    </label>
                    <textarea
                        value={data.description}
                        onChange={(e) => setData('description', e.target.value)}
                        rows="8"
                        className="w-full rounded-xl border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        placeholder="Full offer description, conditions, package details, and travel notes."
                    />
                    {errors.description && (
                        <p className="mt-1 text-sm text-red-600">
                            {errors.description}
                        </p>
                    )}
                </div>

                <div className="mt-6 flex items-center gap-3">
                    <input
                        id="is_featured"
                        type="checkbox"
                        checked={Boolean(data.is_featured)}
                        onChange={(e) => setData('is_featured', e.target.checked)}
                        className="rounded border-gray-300 text-amber-600 shadow-sm focus:ring-amber-500"
                    />
                    <label htmlFor="is_featured" className="text-sm font-medium text-gray-700">
                        Mark as featured offer
                    </label>
                </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                <h3 className="mb-4 text-lg font-semibold text-gray-900">
                    Images
                </h3>

                <div className="grid gap-6 md:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Featured Image
                        </label>

                        <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 p-6 text-center hover:border-amber-400">
                            {featuredPreview ? (
                                <img
                                    src={featuredPreview}
                                    alt="Featured preview"
                                    className="h-44 w-full rounded-xl object-cover"
                                />
                            ) : (
                                <div className="flex flex-col items-center">
                                    <ImageIcon className="h-10 w-10 text-gray-400" />
                                    <span className="mt-2 text-sm text-gray-500">
                                        Upload featured image
                                    </span>
                                </div>
                            )}

                            <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) =>
                                    setData('featured_image', e.target.files[0])
                                }
                            />
                        </label>

                        {offer?.featured_image && (
                            <label className="mt-3 flex items-center gap-2 text-sm text-red-600">
                                <input
                                    type="checkbox"
                                    checked={Boolean(data.remove_featured_image)}
                                    onChange={(e) =>
                                        setData('remove_featured_image', e.target.checked)
                                    }
                                    className="rounded border-gray-300 text-red-600 shadow-sm focus:ring-red-500"
                                />
                                <Trash2 className="h-4 w-4" />
                                Remove current featured image
                            </label>
                        )}

                        {errors.featured_image && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.featured_image}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Banner Image
                        </label>

                        <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 p-6 text-center hover:border-amber-400">
                            {bannerPreview ? (
                                <img
                                    src={bannerPreview}
                                    alt="Banner preview"
                                    className="h-44 w-full rounded-xl object-cover"
                                />
                            ) : (
                                <div className="flex flex-col items-center">
                                    <ImageIcon className="h-10 w-10 text-gray-400" />
                                    <span className="mt-2 text-sm text-gray-500">
                                        Upload banner image
                                    </span>
                                </div>
                            )}

                            <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) =>
                                    setData('banner_image', e.target.files[0])
                                }
                            />
                        </label>

                        {offer?.banner_image && (
                            <label className="mt-3 flex items-center gap-2 text-sm text-red-600">
                                <input
                                    type="checkbox"
                                    checked={Boolean(data.remove_banner_image)}
                                    onChange={(e) =>
                                        setData('remove_banner_image', e.target.checked)
                                    }
                                    className="rounded border-gray-300 text-red-600 shadow-sm focus:ring-red-500"
                                />
                                <Trash2 className="h-4 w-4" />
                                Remove current banner image
                            </label>
                        )}

                        {errors.banner_image && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.banner_image}
                            </p>
                        )}
                    </div>
                </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                <h3 className="mb-4 text-lg font-semibold text-gray-900">
                    SEO
                </h3>

                <div className="grid gap-6 md:grid-cols-2">
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            SEO Title
                        </label>
                        <input
                            type="text"
                            value={data.meta_title}
                            onChange={(e) => setData('meta_title', e.target.value)}
                            className="w-full rounded-xl border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.meta_title && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.meta_title}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            SEO Description
                        </label>
                        <textarea
                            value={data.meta_description}
                            onChange={(e) =>
                                setData('meta_description', e.target.value)
                            }
                            rows="3"
                            className="w-full rounded-xl border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.meta_description && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.meta_description}
                            </p>
                        )}
                    </div>
                </div>
            </div>

            <div className="flex justify-end gap-3">
                <Link
                    href={route('admin.offers.index')}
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
                    {processing ? 'Saving...' : submitLabel}
                </button>
            </div>
        </form>
    );
}
