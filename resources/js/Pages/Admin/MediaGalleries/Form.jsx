import { Link } from '@inertiajs/react';
import { ArrowLeft, ImageUp, Save } from 'lucide-react';
import { useMemo } from 'react';

export default function Form({
    form,
    submit,
    categories,
    statuses,
    destinations,
    tourPackages,
    mediaGallery = null,
    submitLabel,
}) {
    const { data, setData, processing, errors } = form;

    const previewUrl = useMemo(() => {
        if (data.image instanceof File) {
            return URL.createObjectURL(data.image);
        }

        if (mediaGallery?.image_path) {
            return `/storage/${mediaGallery.image_path}`;
        }

        return null;
    }, [data.image, mediaGallery]);

    return (
        <form onSubmit={submit} className="space-y-6">
            <div className="flex items-center justify-between">
                <Link
                    href={route('admin.media-galleries.index')}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-amber-700"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Gallery
                </Link>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                <h3 className="text-lg font-semibold text-gray-900">
                    Basic Details
                </h3>

                <div className="mt-6 grid gap-5 md:grid-cols-2">
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Title <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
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
                            Category <span className="text-red-500">*</span>
                        </label>
                        <select
                            value={data.category}
                            onChange={(e) => setData('category', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        >
                            {Object.entries(categories).map(([value, label]) => (
                                <option key={value} value={value}>
                                    {label}
                                </option>
                            ))}
                        </select>
                        {errors.category && <p className="mt-1 text-sm text-red-600">{errors.category}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Status <span className="text-red-500">*</span>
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
                            Related Destination
                        </label>
                        <select
                            value={data.destination_id}
                            onChange={(e) => setData('destination_id', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        >
                            <option value="">No related destination</option>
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
                            Related Tour Package
                        </label>
                        <select
                            value={data.tour_package_id}
                            onChange={(e) => setData('tour_package_id', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        >
                            <option value="">No related package</option>
                            {tourPackages.map((tourPackage) => (
                                <option key={tourPackage.id} value={tourPackage.id}>
                                    {tourPackage.title}
                                </option>
                            ))}
                        </select>
                        {errors.tour_package_id && <p className="mt-1 text-sm text-red-600">{errors.tour_package_id}</p>}
                    </div>

                    <div className="md:col-span-2">
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Caption
                        </label>
                        <input
                            type="text"
                            value={data.caption}
                            onChange={(e) => setData('caption', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.caption && <p className="mt-1 text-sm text-red-600">{errors.caption}</p>}
                    </div>

                    <div className="md:col-span-2">
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Description
                        </label>
                        <textarea
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            rows="5"
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
                    </div>
                </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                <h3 className="text-lg font-semibold text-gray-900">
                    Image
                </h3>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Gallery Image {mediaGallery ? '' : <span className="text-red-500">*</span>}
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
                                onChange={(e) => setData('image', e.target.files[0])}
                                className="hidden"
                            />
                        </label>

                        {errors.image && <p className="mt-1 text-sm text-red-600">{errors.image}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">
                            Preview
                        </label>

                        {previewUrl ? (
                            <img
                                src={previewUrl}
                                alt={data.alt_text || data.title}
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
                            Alt Text
                        </label>
                        <input
                            type="text"
                            value={data.alt_text}
                            onChange={(e) => setData('alt_text', e.target.value)}
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                            placeholder="Describe the image for accessibility and SEO"
                        />
                        {errors.alt_text && <p className="mt-1 text-sm text-red-600">{errors.alt_text}</p>}
                    </div>
                </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                <h3 className="text-lg font-semibold text-gray-900">
                    Display & SEO
                </h3>

                <div className="mt-6 grid gap-5 md:grid-cols-2">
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

                    <div className="flex items-center pt-6">
                        <label className="inline-flex items-center gap-3">
                            <input
                                type="checkbox"
                                checked={data.is_featured}
                                onChange={(e) => setData('is_featured', e.target.checked)}
                                className="rounded border-gray-300 text-amber-600 shadow-sm focus:ring-amber-500"
                            />
                            <span className="text-sm font-medium text-gray-700">
                                Mark as featured
                            </span>
                        </label>
                        {errors.is_featured && <p className="mt-1 text-sm text-red-600">{errors.is_featured}</p>}
                    </div>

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
                            value={data.meta_description}
                            onChange={(e) => setData('meta_description', e.target.value)}
                            rows="3"
                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                        />
                        {errors.meta_description && <p className="mt-1 text-sm text-red-600">{errors.meta_description}</p>}
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-end gap-3">
                <Link
                    href={route('admin.media-galleries.index')}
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
