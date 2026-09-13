import { Link } from '@inertiajs/react';
import {
    ArrowLeft,
    ImagePlus,
    Save,
} from 'lucide-react';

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

            {error && (
                <p className="mt-1 text-sm text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}

function Select({
    label,
    error,
    children,
    ...props
}) {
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

            {error && (
                <p className="mt-1 text-sm text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}

function Textarea({
    label,
    error,
    ...props
}) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
                {label}
            </label>

            <textarea
                {...props}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm shadow-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
            />

            {error && (
                <p className="mt-1 text-sm text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}

function imageUrl(path) {
    if (!path) {
        return null;
    }

    if (
        path.startsWith('http://')
        || path.startsWith('https://')
        || path.startsWith('/')
    ) {
        return path;
    }

    return `/storage/${path}`;
}

function ImageUpload({
    label,
    field,
    currentImage,
    removeField,
    data,
    setData,
    error,
}) {
    const selectedFile = data[field];

    const removeCurrentImage =
        Boolean(data[removeField]);

    const handleFileChange = (e) => {
        const file =
            e.target.files?.[0] || null;

        setData(field, file);

        /*
         * If a replacement image is selected,
         * cancel the "remove image" state.
         */
        if (file && removeField) {
            setData(removeField, false);
        }
    };

    const handleRemoveChange = (e) => {
        const checked = e.target.checked;

        setData(removeField, checked);

        /*
         * If user chooses to remove the current image,
         * clear any newly selected replacement.
         */
        if (checked) {
            setData(field, null);
        }
    };

    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
                {label}
            </label>

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-8 text-center transition hover:border-teal-400 hover:bg-teal-50/40">
                <ImagePlus className="h-8 w-8 text-slate-400" />

                <span className="mt-2 text-sm font-bold text-slate-700">
                    Select Image
                </span>

                <span className="mt-1 text-xs text-slate-500">
                    JPG, PNG or WEBP
                </span>

                <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={handleFileChange}
                />
            </label>

            {error && (
                <p className="mt-1 text-sm text-red-600">
                    {error}
                </p>
            )}

            {selectedFile
                && typeof selectedFile !== 'string' && (
                    <div className="mt-3 rounded-xl border border-teal-100 bg-teal-50 px-4 py-3">
                        <p className="text-sm font-semibold text-teal-800">
                            Selected:
                            {' '}
                            {selectedFile.name}
                        </p>

                        <p className="mt-1 text-xs text-teal-600">
                            This image will replace the current image when you save.
                        </p>
                    </div>
                )}

            {currentImage
                && !removeCurrentImage && (
                    <div className="mt-4">
                        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-400">
                            Current Image
                        </p>

                        <img
                            src={imageUrl(currentImage)}
                            alt={label}
                            className="h-44 w-full rounded-2xl border border-slate-200 object-cover"
                        />
                    </div>
                )}

            {currentImage && removeField && (
                <label className="mt-3 flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                    <input
                        type="checkbox"
                        checked={removeCurrentImage}
                        onChange={handleRemoveChange}
                        className="rounded border-slate-300 text-red-600 focus:ring-red-500"
                    />

                    <span className="text-sm font-semibold text-red-700">
                        Remove current image
                    </span>
                </label>
            )}

            {removeCurrentImage && (
                <p className="mt-2 text-xs font-semibold text-red-600">
                    The current image will be removed when you save.
                </p>
            )}
        </div>
    );
}

export default function Form({
    data,
    setData,
    errors,
    processing,
    statusOptions = {},
    submitLabel = 'Save Destination',
    onSubmit,
    destination = null,
}) {
    return (
        <form
            onSubmit={onSubmit}
            className="space-y-6"
        >
            {/* Destination Details */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    Destination Details
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Add the main destination content and location information.
                </p>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <Input
                        label="Destination Name *"
                        required
                        value={data.name ?? ''}
                        onChange={(e) =>
                            setData(
                                'name',
                                e.target.value
                            )
                        }
                        error={errors.name}
                        placeholder="Sigiriya"
                    />

                    <Input
                        label="Slug"
                        value={data.slug ?? ''}
                        onChange={(e) =>
                            setData(
                                'slug',
                                e.target.value
                            )
                        }
                        error={errors.slug}
                        placeholder="sigiriya"
                    />

                    <Input
                        label="Province / Region"
                        value={data.province ?? ''}
                        onChange={(e) =>
                            setData(
                                'province',
                                e.target.value
                            )
                        }
                        error={errors.province}
                        placeholder="Central Province"
                    />

                    <Input
                        label="District"
                        value={data.district ?? ''}
                        onChange={(e) =>
                            setData(
                                'district',
                                e.target.value
                            )
                        }
                        error={errors.district}
                        placeholder="Matale"
                    />

                    <Input
                        label="Best Time to Visit"
                        value={
                            data.best_time_to_visit
                            ?? ''
                        }
                        onChange={(e) =>
                            setData(
                                'best_time_to_visit',
                                e.target.value
                            )
                        }
                        error={
                            errors.best_time_to_visit
                        }
                        placeholder="December to April"
                    />

                    <div />

                    <div className="md:col-span-2">
                        <Textarea
                            label="Short Description"
                            rows="3"
                            value={
                                data.short_description
                                ?? ''
                            }
                            onChange={(e) =>
                                setData(
                                    'short_description',
                                    e.target.value
                                )
                            }
                            error={
                                errors.short_description
                            }
                            placeholder="Short summary shown on destination cards..."
                        />
                    </div>

                    <div className="md:col-span-2">
                        <Textarea
                            label="Full Description"
                            rows="10"
                            value={
                                data.description
                                ?? ''
                            }
                            onChange={(e) =>
                                setData(
                                    'description',
                                    e.target.value
                                )
                            }
                            error={
                                errors.description
                            }
                            placeholder="Detailed destination travel guide..."
                        />
                    </div>

                    <div className="md:col-span-2">
                        <Textarea
                            label="Highlights"
                            rows="5"
                            value={
                                data.highlights ?? ''
                            }
                            onChange={(e) =>
                                setData(
                                    'highlights',
                                    e.target.value
                                )
                            }
                            error={errors.highlights}
                            placeholder="Sigiriya Rock Fortress, Pidurangala, Village Safari..."
                        />

                        <p className="mt-1 text-xs text-slate-400">
                            Use comma-separated highlights.
                        </p>
                    </div>
                </div>
            </div>

            {/* Coordinates */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    Map Location
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Optional coordinates for maps and location-based features.
                </p>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <Input
                        label="Latitude"
                        type="number"
                        step="any"
                        min="-90"
                        max="90"
                        value={data.latitude ?? ''}
                        onChange={(e) =>
                            setData(
                                'latitude',
                                e.target.value
                            )
                        }
                        error={errors.latitude}
                        placeholder="7.9570"
                    />

                    <Input
                        label="Longitude"
                        type="number"
                        step="any"
                        min="-180"
                        max="180"
                        value={data.longitude ?? ''}
                        onChange={(e) =>
                            setData(
                                'longitude',
                                e.target.value
                            )
                        }
                        error={errors.longitude}
                        placeholder="80.7603"
                    />
                </div>
            </div>

            {/* Images */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    Images
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Upload destination card and banner images.
                </p>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <ImageUpload
                        label="Featured Image"
                        field="featured_image"
                        currentImage={
                            destination?.featured_image
                        }
                        removeField="remove_featured_image"
                        data={data}
                        setData={setData}
                        error={
                            errors.featured_image
                        }
                    />

                    <ImageUpload
                        label="Banner Image"
                        field="banner_image"
                        currentImage={
                            destination?.banner_image
                        }
                        removeField="remove_banner_image"
                        data={data}
                        setData={setData}
                        error={
                            errors.banner_image
                        }
                    />
                </div>
            </div>

            {/* Display Settings */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    Display Settings
                </h2>

                <div className="mt-6 grid gap-6 md:grid-cols-3">
                    <Select
                        label="Status *"
                        required
                        value={
                            data.status ?? 'active'
                        }
                        onChange={(e) =>
                            setData(
                                'status',
                                e.target.value
                            )
                        }
                        error={errors.status}
                    >
                        {Object.entries(
                            statusOptions
                        ).map(
                            ([value, label]) => (
                                <option
                                    key={value}
                                    value={value}
                                >
                                    {label}
                                </option>
                            )
                        )}
                    </Select>

                    <Input
                        label="Sort Order"
                        type="number"
                        min="0"
                        value={
                            data.sort_order ?? 0
                        }
                        onChange={(e) =>
                            setData(
                                'sort_order',
                                Number(
                                    e.target.value
                                    || 0
                                )
                            )
                        }
                        error={errors.sort_order}
                    />

                    <div className="flex items-end">
                        <label className="flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                            <input
                                type="checkbox"
                                checked={Boolean(
                                    data.is_featured
                                )}
                                onChange={(e) =>
                                    setData(
                                        'is_featured',
                                        e.target.checked
                                    )
                                }
                                className="rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                            />

                            <span className="text-sm font-bold text-slate-700">
                                Featured Destination
                            </span>
                        </label>
                    </div>
                </div>
            </div>

            {/* SEO */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    SEO Settings
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Optional search engine title and description.
                </p>

                <div className="mt-6 grid gap-6">
                    <Input
                        label="SEO Title"
                        value={
                            data.meta_title ?? ''
                        }
                        onChange={(e) =>
                            setData(
                                'meta_title',
                                e.target.value
                            )
                        }
                        error={errors.meta_title}
                        placeholder="Sigiriya Travel Guide"
                    />

                    <Textarea
                        label="SEO Description"
                        rows="3"
                        value={
                            data.meta_description
                            ?? ''
                        }
                        onChange={(e) =>
                            setData(
                                'meta_description',
                                e.target.value
                            )
                        }
                        error={
                            errors.meta_description
                        }
                        placeholder="Explore Sigiriya, Sri Lanka..."
                    />
                </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                    href={route(
                        'admin.destinations.index'
                    )}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                </Link>

                <button
                    type="submit"
                    disabled={processing}
                    className="inline-flex items-center gap-2 rounded-xl bg-teal-800 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <Save className="h-4 w-4" />

                    {processing
                        ? 'Saving...'
                        : submitLabel}
                </button>
            </div>
        </form>
    );
}
