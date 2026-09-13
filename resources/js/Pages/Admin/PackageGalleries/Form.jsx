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

function ImageInput({ label, currentImage, error, onChange, required = false }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
                {label}
                {required && <span className="text-red-600"> *</span>}
            </label>

            {currentImage && (
                <div className="mb-3">
                    <img
                        src={`/storage/${currentImage}`}
                        alt={label}
                        className="h-64 w-full rounded-xl border border-slate-200 object-cover"
                    />
                </div>
            )}

            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-sm font-medium text-slate-600 hover:bg-slate-100">
                <Upload className="h-4 w-4" />
                Upload Gallery Image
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
    tourPackages,
    statusOptions,
    packageGallery = null,
    submitLabel = 'Save Gallery Image',
}) {
    return (
        <form onSubmit={onSubmit} className="space-y-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    Gallery Image Details
                </h2>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <Select
                        label="Tour Package"
                        value={data.tour_package_id}
                        onChange={(e) => setData('tour_package_id', e.target.value)}
                        error={errors.tour_package_id}
                    >
                        <option value="">Select Package</option>
                        {tourPackages.map((tourPackage) => (
                            <option key={tourPackage.id} value={tourPackage.id}>
                                {tourPackage.title} ({tourPackage.duration_days}D/{tourPackage.duration_nights}N)
                            </option>
                        ))}
                    </Select>

                    <Input
                        label="Caption"
                        value={data.caption}
                        onChange={(e) => setData('caption', e.target.value)}
                        error={errors.caption}
                        placeholder="Example: Sigiriya Rock Fortress view"
                    />

                    <Input
                        label="Sort Order"
                        type="number"
                        min="0"
                        value={data.sort_order}
                        onChange={(e) => setData('sort_order', e.target.value)}
                        error={errors.sort_order}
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

                    <div className="md:col-span-2">
                        <ImageInput
                            label="Gallery Image"
                            currentImage={packageGallery?.image}
                            error={errors.image}
                            required={!packageGallery}
                            onChange={(e) => setData('image', e.target.files[0])}
                        />
                    </div>
                </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                    href={route('admin.package-galleries.index')}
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
