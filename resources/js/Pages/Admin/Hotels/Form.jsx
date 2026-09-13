import { Link } from '@inertiajs/react';
import { ArrowLeft, ImageUp, Save } from 'lucide-react';
import { useMemo } from 'react';

export default function Form({
    form,
    submit,
    destinations,
    statuses,
    accommodationTypes,
    priceRanges,
    starRatings,
    hotel = null,
    submitLabel,
}) {
    const { data, setData, processing, errors } = form;

    const featuredPreview = useMemo(() => {
        if (data.featured_image instanceof File) {
            return URL.createObjectURL(data.featured_image);
        }

        if (hotel?.featured_image) {
            return `/storage/${hotel.featured_image}`;
        }

        return null;
    }, [data.featured_image, hotel]);

    return (
        <form onSubmit={submit} className="space-y-6">
            <div>
                <Link
                    href={route('admin.hotels.index')}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-amber-700"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Hotels
                </Link>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                <h3 className="text-lg font-semibold text-gray-900">
                    Basic Details
                </h3>

                <div className="mt-6 grid gap-5 md:grid-cols-2">
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Hotel Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Slug
                        </label>
                        <input
                            type="text"
                            value={data.slug}
                            onChange={(e) => setData('slug', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                            placeholder="Auto generated if empty"
                        />
                        {errors.slug && <p className="mt-1 text-sm text-red-600">{errors.slug}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Destination
                        </label>
                        <select
                            value={data.destination_id}
                            onChange={(e) => setData('destination_id', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        >
                            <option value="">No destination</option>
                            {destinations.map((destination) => (
                                <option key={destination.id} value={destination.id}>
                                    {destination.name}
                                </option>
                            ))}
                        </select>
                        {errors.destination_id && <p className="mt-1 text-sm text-red-600">{errors.destination_id}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Star Rating
                        </label>
                        <select
                            value={data.star_rating}
                            onChange={(e) => setData('star_rating', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        >
                            <option value="">Not rated</option>
                            {Object.entries(starRatings).map(([value, label]) => (
                                <option key={value} value={value}>
                                    {label}
                                </option>
                            ))}
                        </select>
                        {errors.star_rating && <p className="mt-1 text-sm text-red-600">{errors.star_rating}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Accommodation Type <span className="text-red-500">*</span>
                        </label>
                        <select
                            value={data.accommodation_type}
                            onChange={(e) => setData('accommodation_type', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        >
                            {Object.entries(accommodationTypes).map(([value, label]) => (
                                <option key={value} value={value}>
                                    {label}
                                </option>
                            ))}
                        </select>
                        {errors.accommodation_type && <p className="mt-1 text-sm text-red-600">{errors.accommodation_type}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Price Range <span className="text-red-500">*</span>
                        </label>
                        <select
                            value={data.price_range}
                            onChange={(e) => setData('price_range', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        >
                            {Object.entries(priceRanges).map(([value, label]) => (
                                <option key={value} value={value}>
                                    {label}
                                </option>
                            ))}
                        </select>
                        {errors.price_range && <p className="mt-1 text-sm text-red-600">{errors.price_range}</p>}
                    </div>

                    <div className="md:col-span-2">
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Short Description
                        </label>
                        <textarea
                            rows="3"
                            value={data.short_description}
                            onChange={(e) => setData('short_description', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.short_description && <p className="mt-1 text-sm text-red-600">{errors.short_description}</p>}
                    </div>

                    <div className="md:col-span-2">
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Description
                        </label>
                        <textarea
                            rows="6"
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
                    </div>
                </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                <h3 className="text-lg font-semibold text-gray-900">
                    Images
                </h3>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Featured Image
                        </label>

                        <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 px-6 py-10 text-center transition hover:border-amber-400 hover:bg-amber-50">
                            <ImageUp className="h-8 w-8 text-gray-400" />
                            <span className="mt-2 text-sm font-semibold text-gray-700">
                                Click to upload image
                            </span>
                            <span className="mt-1 text-xs text-gray-500">
                                JPG, PNG, WEBP up to 5MB
                            </span>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => setData('featured_image', e.target.files[0])}
                                className="hidden"
                            />
                        </label>

                        {errors.featured_image && <p className="mt-1 text-sm text-red-600">{errors.featured_image}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Preview
                        </label>

                        {featuredPreview ? (
                            <img
                                src={featuredPreview}
                                alt={data.name}
                                className="h-64 w-full rounded-2xl object-cover ring-1 ring-gray-100"
                            />
                        ) : (
                            <div className="flex h-64 w-full items-center justify-center rounded-2xl bg-gray-100 text-sm text-gray-500">
                                No image selected
                            </div>
                        )}
                    </div>

                    <div className="md:col-span-2">
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Gallery Images
                        </label>
                        <input
                            type="file"
                            multiple
                            accept="image/*"
                            onChange={(e) => setData('gallery_images', Array.from(e.target.files))}
                            className="w-full rounded-xl border border-gray-300 p-3 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        />
                        <p className="mt-1 text-xs text-gray-500">
                            Multiple images allowed. New images will be added to existing gallery images.
                        </p>
                        {errors.gallery_images && <p className="mt-1 text-sm text-red-600">{errors.gallery_images}</p>}

                        {hotel?.gallery_images?.length > 0 && (
                            <div className="mt-4 grid gap-3 sm:grid-cols-3">
                                {hotel.gallery_images.map((image, index) => (
                                    <img
                                        key={index}
                                        src={`/storage/${image}`}
                                        alt={`${hotel.name} gallery ${index + 1}`}
                                        className="h-32 w-full rounded-xl object-cover"
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                <h3 className="text-lg font-semibold text-gray-900">
                    Location & Contact
                </h3>

                <div className="mt-6 grid gap-5 md:grid-cols-2">
                    <div className="md:col-span-2">
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Address
                        </label>
                        <input
                            type="text"
                            value={data.address}
                            onChange={(e) => setData('address', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.address && <p className="mt-1 text-sm text-red-600">{errors.address}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            City
                        </label>
                        <input
                            type="text"
                            value={data.city}
                            onChange={(e) => setData('city', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.city && <p className="mt-1 text-sm text-red-600">{errors.city}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            District
                        </label>
                        <input
                            type="text"
                            value={data.district}
                            onChange={(e) => setData('district', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.district && <p className="mt-1 text-sm text-red-600">{errors.district}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Province
                        </label>
                        <input
                            type="text"
                            value={data.province}
                            onChange={(e) => setData('province', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.province && <p className="mt-1 text-sm text-red-600">{errors.province}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Contact Email
                        </label>
                        <input
                            type="email"
                            value={data.contact_email}
                            onChange={(e) => setData('contact_email', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.contact_email && <p className="mt-1 text-sm text-red-600">{errors.contact_email}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Contact Phone
                        </label>
                        <input
                            type="text"
                            value={data.contact_phone}
                            onChange={(e) => setData('contact_phone', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.contact_phone && <p className="mt-1 text-sm text-red-600">{errors.contact_phone}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Website URL
                        </label>
                        <input
                            type="url"
                            value={data.website_url}
                            onChange={(e) => setData('website_url', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                            placeholder="https://example.com"
                        />
                        {errors.website_url && <p className="mt-1 text-sm text-red-600">{errors.website_url}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Latitude
                        </label>
                        <input
                            type="number"
                            step="0.0000001"
                            value={data.latitude}
                            onChange={(e) => setData('latitude', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.latitude && <p className="mt-1 text-sm text-red-600">{errors.latitude}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Longitude
                        </label>
                        <input
                            type="number"
                            step="0.0000001"
                            value={data.longitude}
                            onChange={(e) => setData('longitude', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.longitude && <p className="mt-1 text-sm text-red-600">{errors.longitude}</p>}
                    </div>
                </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                <h3 className="text-lg font-semibold text-gray-900">
                    Facilities & Settings
                </h3>

                <div className="mt-6 grid gap-5 md:grid-cols-2">
                    <div className="md:col-span-2">
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Amenities
                        </label>
                        <textarea
                            rows="3"
                            value={data.amenities}
                            onChange={(e) => setData('amenities', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                            placeholder="Pool, WiFi, Spa, Restaurant, Airport pickup"
                        />
                        <p className="mt-1 text-xs text-gray-500">
                            Enter comma separated amenities.
                        </p>
                        {errors.amenities && <p className="mt-1 text-sm text-red-600">{errors.amenities}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Check-in Time
                        </label>
                        <input
                            type="time"
                            value={data.check_in_time}
                            onChange={(e) => setData('check_in_time', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.check_in_time && <p className="mt-1 text-sm text-red-600">{errors.check_in_time}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Check-out Time
                        </label>
                        <input
                            type="time"
                            value={data.check_out_time}
                            onChange={(e) => setData('check_out_time', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.check_out_time && <p className="mt-1 text-sm text-red-600">{errors.check_out_time}</p>}
                    </div>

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
                        {errors.status && <p className="mt-1 text-sm text-red-600">{errors.status}</p>}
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
                        {errors.sort_order && <p className="mt-1 text-sm text-red-600">{errors.sort_order}</p>}
                    </div>

                    <div className="flex items-center gap-6 md:col-span-2">
                        <label className="inline-flex items-center gap-3">
                            <input
                                type="checkbox"
                                checked={data.is_featured}
                                onChange={(e) => setData('is_featured', e.target.checked)}
                                className="rounded border-gray-300 text-amber-600 shadow-sm focus:ring-amber-500"
                            />
                            <span className="text-sm font-medium text-gray-700">
                                Featured
                            </span>
                        </label>

                        <label className="inline-flex items-center gap-3">
                            <input
                                type="checkbox"
                                checked={data.is_preferred_partner}
                                onChange={(e) => setData('is_preferred_partner', e.target.checked)}
                                className="rounded border-gray-300 text-amber-600 shadow-sm focus:ring-amber-500"
                            />
                            <span className="text-sm font-medium text-gray-700">
                                Preferred Partner
                            </span>
                        </label>
                    </div>
                </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                <h3 className="text-lg font-semibold text-gray-900">
                    SEO
                </h3>

                <div className="mt-6 grid gap-5 md:grid-cols-2">
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            SEO Title
                        </label>
                        <input
                            type="text"
                            value={data.meta_title}
                            onChange={(e) => setData('meta_title', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.meta_title && <p className="mt-1 text-sm text-red-600">{errors.meta_title}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            SEO Description
                        </label>
                        <textarea
                            rows="3"
                            value={data.meta_description}
                            onChange={(e) => setData('meta_description', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.meta_description && <p className="mt-1 text-sm text-red-600">{errors.meta_description}</p>}
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-end gap-3">
                <Link
                    href={route('admin.hotels.index')}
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
