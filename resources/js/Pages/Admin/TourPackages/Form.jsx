import { Link } from '@inertiajs/react';
import { ArrowLeft, Save, Upload } from 'lucide-react';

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

function ImageInput({ label, currentImage, error, onChange }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
                {label}
            </label>

            {currentImage && (
                <div className="mb-3">
                    <img
                        src={`/storage/${currentImage}`}
                        alt={label}
                        className="h-36 w-full rounded-xl border border-slate-200 object-cover"
                    />
                </div>
            )}

            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-5 text-sm font-medium text-slate-600 hover:bg-slate-100">
                <Upload className="h-4 w-4" />
                Upload Image
                <input
                    type="file"
                    accept="image/*"
                    onChange={onChange}
                    className="hidden"
                />
            </label>

            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
    );
}

export default function Form({
    data,
    setData,
    errors,
    processing,
    onSubmit,
    categories,
    destinations,
    themes = [],
    statusOptions,
    tourTypeOptions,
    difficultyOptions,
    tourPackage = null,
    submitLabel = 'Save Package',
}) {
    const toggleDestination = (destinationId) => {
        const id = Number(destinationId);
        const currentIds = (data.destination_ids ?? []).map(Number);

        if (currentIds.includes(id)) {
            setData(
                'destination_ids',
                currentIds.filter((currentId) => currentId !== id)
            );
            return;
        }

        setData('destination_ids', [...currentIds, id]);
    };

    const toggleTheme = (themeId) => {
        const id = Number(themeId);
        const currentIds = (data.theme_ids ?? []).map(Number);

        if (currentIds.includes(id)) {
            setData(
                'theme_ids',
                currentIds.filter((currentId) => currentId !== id)
            );
            return;
        }

        setData('theme_ids', [...currentIds, id]);
    };

    return (
        <form onSubmit={onSubmit} className="space-y-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    Package Information
                </h2>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <Input
                        label="Package Title"
                        value={data.title}
                        onChange={(e) => setData('title', e.target.value)}
                        error={errors.title}
                        placeholder="Example: Sri Lanka Highlights Tour"
                    />

                    <Input
                        label="Slug"
                        value={data.slug}
                        onChange={(e) => setData('slug', e.target.value)}
                        error={errors.slug}
                        placeholder="Auto generated if empty"
                    />

                    <Select
                        label="Tour Category"
                        value={data.tour_category_id ?? ''}
                        onChange={(e) => setData('tour_category_id', e.target.value)}
                        error={errors.tour_category_id}
                    >
                        <option value="">Select Category</option>
                        {categories.map((category) => (
                            <option key={category.id} value={category.id}>
                                {category.name}
                            </option>
                        ))}
                    </Select>

                    <Select
                        label="Tour Type"
                        value={data.tour_type ?? ''}
                        onChange={(e) => setData('tour_type', e.target.value)}
                        error={errors.tour_type}
                    >
                        <option value="">Select Type</option>
                        {Object.entries(tourTypeOptions).map(([value, label]) => (
                            <option key={value} value={value}>
                                {label}
                            </option>
                        ))}
                    </Select>

                    <div className="md:col-span-2">
                        <Textarea
                            label="Short Description"
                            rows="3"
                            value={data.short_description}
                            onChange={(e) =>
                                setData('short_description', e.target.value)
                            }
                            error={errors.short_description}
                            placeholder="Short summary shown on package cards"
                        />
                    </div>

                    <div className="md:col-span-2">
                        <Textarea
                            label="Full Description"
                            rows="8"
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            error={errors.description}
                            placeholder="Full package overview"
                        />
                    </div>
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    Destinations
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Select destinations included in this package. Selected order will be saved based on your click order.
                </p>

                {errors.destination_ids && (
                    <p className="mt-2 text-sm text-red-600">
                        {errors.destination_ids}
                    </p>
                )}

                <div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                    {destinations.map((destination) => {
                        const checked = (data.destination_ids ?? [])
                            .map(Number)
                            .includes(Number(destination.id));

                        return (
                            <label
                                key={destination.id}
                                className={`cursor-pointer rounded-xl border p-4 transition ${
                                    checked
                                        ? 'border-teal-600 bg-teal-50'
                                        : 'border-slate-200 bg-white hover:bg-slate-50'
                                }`}
                            >
                                <div className="flex items-start gap-3">
                                    <input
                                        type="checkbox"
                                        checked={checked}
                                        onChange={() => toggleDestination(destination.id)}
                                        className="mt-1 rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                                    />

                                    <div>
                                        <p className="font-semibold text-slate-800">
                                            {destination.name}
                                        </p>
                                        <p className="text-xs text-slate-500">
                                            {destination.district || '-'} · {destination.province || '-'}
                                        </p>
                                    </div>
                                </div>
                            </label>
                        );
                    })}
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    Package Themes
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Select travel themes for this package, such as honeymoon, wildlife, culture, beach, family or luxury.
                </p>

                {errors.theme_ids && (
                    <p className="mt-2 text-sm text-red-600">
                        {errors.theme_ids}
                    </p>
                )}

                <div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                    {themes.length > 0 ? (
                        themes.map((theme) => {
                            const checked = (data.theme_ids ?? [])
                                .map(Number)
                                .includes(Number(theme.id));

                            return (
                                <label
                                    key={theme.id}
                                    className={`cursor-pointer rounded-xl border p-4 transition ${
                                        checked
                                            ? 'border-teal-600 bg-teal-50'
                                            : 'border-slate-200 bg-white hover:bg-slate-50'
                                    }`}
                                >
                                    <div className="flex items-start gap-3">
                                        <input
                                            type="checkbox"
                                            checked={checked}
                                            onChange={() => toggleTheme(theme.id)}
                                            className="mt-1 rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                                        />

                                        <div>
                                            <p className="font-semibold text-slate-800">
                                                {theme.name}
                                            </p>

                                            {theme.slug && (
                                                <p className="text-xs text-slate-500">
                                                    {theme.slug}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </label>
                            );
                        })
                    ) : (
                        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-sm text-slate-500 md:col-span-2 lg:col-span-3">
                            No active package themes found. Create package themes first.
                        </div>
                    )}
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    Duration & Pricing
                </h2>

                <div className="mt-6 grid gap-6 md:grid-cols-4">
                    <Input
                        label="Duration Days"
                        type="number"
                        min="1"
                        value={data.duration_days}
                        onChange={(e) => setData('duration_days', e.target.value)}
                        error={errors.duration_days}
                    />

                    <Input
                        label="Duration Nights"
                        type="number"
                        min="0"
                        value={data.duration_nights}
                        onChange={(e) => setData('duration_nights', e.target.value)}
                        error={errors.duration_nights}
                    />

                    <Input
                        label="Starting Price"
                        type="number"
                        min="0"
                        step="0.01"
                        value={data.starting_price}
                        onChange={(e) => setData('starting_price', e.target.value)}
                        error={errors.starting_price}
                        placeholder="649"
                    />

                    <Input
                        label="Currency"
                        value={data.currency}
                        onChange={(e) => setData('currency', e.target.value)}
                        error={errors.currency}
                        placeholder="USD"
                    />

                    <Select
                        label="Difficulty"
                        value={data.difficulty_level ?? ''}
                        onChange={(e) => setData('difficulty_level', e.target.value)}
                        error={errors.difficulty_level}
                    >
                        <option value="">Select Difficulty</option>
                        {Object.entries(difficultyOptions).map(([value, label]) => (
                            <option key={value} value={value}>
                                {label}
                            </option>
                        ))}
                    </Select>

                    <Input
                        label="Pickup Location"
                        value={data.pickup_location}
                        onChange={(e) => setData('pickup_location', e.target.value)}
                        error={errors.pickup_location}
                        placeholder="Bandaranaike International Airport"
                    />

                    <Input
                        label="Dropoff Location"
                        value={data.dropoff_location}
                        onChange={(e) => setData('dropoff_location', e.target.value)}
                        error={errors.dropoff_location}
                        placeholder="Colombo"
                    />
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    Map Coordinates
                </h2>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <Input
                        label="Latitude"
                        type="number"
                        step="0.0000001"
                        value={data.latitude}
                        onChange={(e) => setData('latitude', e.target.value)}
                        error={errors.latitude}
                    />

                    <Input
                        label="Longitude"
                        type="number"
                        step="0.0000001"
                        value={data.longitude}
                        onChange={(e) => setData('longitude', e.target.value)}
                        error={errors.longitude}
                    />
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    Images
                </h2>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <ImageInput
                        label="Cover Image"
                        currentImage={tourPackage?.cover_image}
                        error={errors.cover_image}
                        onChange={(e) => setData('cover_image', e.target.files[0])}
                    />

                    <ImageInput
                        label="Banner Image"
                        currentImage={tourPackage?.banner_image}
                        error={errors.banner_image}
                        onChange={(e) => setData('banner_image', e.target.files[0])}
                    />
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    Publishing
                </h2>

                <div className="mt-6 grid gap-6 md:grid-cols-3">
                    <Select
                        label="Status"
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

                    <Input
                        label="Sort Order"
                        type="number"
                        min="0"
                        value={data.sort_order}
                        onChange={(e) => setData('sort_order', e.target.value)}
                        error={errors.sort_order}
                    />

                    <div className="space-y-3">
                        <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700">
                            <input
                                type="checkbox"
                                checked={data.is_featured}
                                onChange={(e) => setData('is_featured', e.target.checked)}
                                className="rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                            />
                            Featured Package
                        </label>

                        <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700">
                            <input
                                type="checkbox"
                                checked={data.is_popular}
                                onChange={(e) => setData('is_popular', e.target.checked)}
                                className="rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                            />
                            Popular Package
                        </label>
                    </div>
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    SEO
                </h2>

                <div className="mt-6 grid gap-6">
                    <Input
                        label="Meta Title"
                        value={data.meta_title}
                        onChange={(e) => setData('meta_title', e.target.value)}
                        error={errors.meta_title}
                    />

                    <Textarea
                        label="Meta Description"
                        rows="3"
                        value={data.meta_description}
                        onChange={(e) => setData('meta_description', e.target.value)}
                        error={errors.meta_description}
                    />
                </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                    href={route('admin.tour-packages.index')}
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
                    {processing ? 'Saving...' : submitLabel}
                </button>
            </div>
        </form>
    );
}
