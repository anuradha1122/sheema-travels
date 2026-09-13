import { Link } from '@inertiajs/react';
import { ArrowLeft, Save, Upload, X } from 'lucide-react';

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

function previewFile(file) {
    if (!file) return null;
    return URL.createObjectURL(file);
}

export default function Form({
    data,
    setData,
    errors,
    processing,
    onSubmit,
    statusOptions,
    vehicleTypeOptions,
    rentalVehicle = null,
    submitLabel = 'Save Vehicle',
}) {
    const selectedPreview = data.image ? previewFile(data.image) : null;
    const currentImage = rentalVehicle?.image_url;

    const setImage = (file) => {
        if (!file) return;
        setData('image', file);
        setData('remove_image', false);
    };

    return (
        <form onSubmit={onSubmit} className="space-y-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    Vehicle Details
                </h2>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <Input
                        label="Vehicle Name"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        error={errors.name}
                        placeholder="Van / KDH"
                    />

                    <Input
                        label="Slug"
                        value={data.slug}
                        onChange={(e) => setData('slug', e.target.value)}
                        error={errors.slug}
                        placeholder="Leave empty to auto-generate"
                    />

                    <Select
                        label="Vehicle Type"
                        value={data.vehicle_type}
                        onChange={(e) => setData('vehicle_type', e.target.value)}
                        error={errors.vehicle_type}
                    >
                        <option value="">Select Type</option>
                        {Object.entries(vehicleTypeOptions).map(([value, label]) => (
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

                    <div className="md:col-span-2">
                        <Textarea
                            label="Short Description"
                            rows="3"
                            value={data.short_description}
                            onChange={(e) => setData('short_description', e.target.value)}
                            error={errors.short_description}
                            placeholder="Comfortable vehicle for families and groups."
                        />
                    </div>

                    <div className="md:col-span-2">
                        <Textarea
                            label="Description"
                            rows="6"
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            error={errors.description}
                        />
                    </div>
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    Capacity & Features
                </h2>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <Input
                        label="Passenger Capacity"
                        type="number"
                        min="1"
                        value={data.passenger_capacity}
                        onChange={(e) => setData('passenger_capacity', e.target.value)}
                        error={errors.passenger_capacity}
                    />

                    <Input
                        label="Luggage Capacity"
                        type="number"
                        min="0"
                        value={data.luggage_capacity}
                        onChange={(e) => setData('luggage_capacity', e.target.value)}
                        error={errors.luggage_capacity}
                    />

                    <Input
                        label="Transmission"
                        value={data.transmission}
                        onChange={(e) => setData('transmission', e.target.value)}
                        error={errors.transmission}
                        placeholder="Automatic"
                    />

                    <Input
                        label="Fuel Type"
                        value={data.fuel_type}
                        onChange={(e) => setData('fuel_type', e.target.value)}
                        error={errors.fuel_type}
                        placeholder="Petrol / Diesel"
                    />

                    <label className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-4">
                        <input
                            type="checkbox"
                            checked={Boolean(data.has_ac)}
                            onChange={(e) => setData('has_ac', e.target.checked)}
                            className="rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                        />
                        <span className="text-sm font-bold text-slate-700">
                            Air Conditioned
                        </span>
                    </label>

                    <label className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-4">
                        <input
                            type="checkbox"
                            checked={Boolean(data.is_featured)}
                            onChange={(e) => setData('is_featured', e.target.checked)}
                            className="rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                        />
                        <span className="text-sm font-bold text-slate-700">
                            Featured Vehicle
                        </span>
                    </label>
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    Pricing & Status
                </h2>

                <div className="mt-6 grid gap-6 md:grid-cols-3">
                    <Input
                        label="Base Price"
                        type="number"
                        min="0"
                        step="0.01"
                        value={data.base_price}
                        onChange={(e) => setData('base_price', e.target.value)}
                        error={errors.base_price}
                        placeholder="90"
                    />

                    <Input
                        label="Currency"
                        value={data.currency}
                        onChange={(e) => setData('currency', e.target.value)}
                        error={errors.currency}
                        placeholder="USD"
                    />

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
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    Vehicle Image
                </h2>

                {(selectedPreview || (currentImage && !data.remove_image)) && (
                    <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-4">
                        <img
                            src={selectedPreview || currentImage}
                            alt="Vehicle"
                            className="mx-auto max-h-64 w-full object-contain"
                        />
                    </div>
                )}

                <div className="mt-5 flex flex-wrap gap-3">
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-3 text-sm font-bold text-slate-600 hover:bg-slate-100">
                        <Upload className="h-4 w-4" />
                        Upload Image
                        <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={(e) => setImage(e.target.files?.[0])}
                            className="hidden"
                        />
                    </label>

                    {(selectedPreview || currentImage) && (
                        <button
                            type="button"
                            onClick={() => {
                                setData('image', null);
                                setData('remove_image', true);
                            }}
                            className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-bold text-red-700 hover:bg-red-100"
                        >
                            <X className="h-4 w-4" />
                            Remove Image
                        </button>
                    )}
                </div>

                {errors.image && (
                    <p className="mt-2 text-sm text-red-600">
                        {errors.image}
                    </p>
                )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                    href={route('admin.rental-vehicles.index')}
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
