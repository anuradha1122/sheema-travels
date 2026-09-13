import { Link } from '@inertiajs/react';
import {
    ArrowLeft,
    FileText,
    Image as ImageIcon,
    Save,
    Trash2,
} from 'lucide-react';

export default function Form({
    data,
    setData,
    errors,
    processing,
    onSubmit,
    submitLabel,
    categoryOptions = {},
    statusOptions = {},
    travelResource = null,
}) {
    const imagePreview =
        data.featured_image instanceof File
            ? URL.createObjectURL(data.featured_image)
            : travelResource?.featured_image
                ? `/storage/${travelResource.featured_image}`
                : null;

    return (
        <form onSubmit={onSubmit} className="space-y-6">
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                            Resource Details
                        </h3>
                        <p className="text-sm text-gray-500">
                            Add downloadable guides, PDFs, packing lists, and travel documents.
                        </p>
                    </div>

                    <Link
                        href={route('admin.travel-resources.index')}
                        className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back
                    </Link>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    <Input
                        label="Title"
                        value={data.title}
                        onChange={(value) => setData('title', value)}
                        error={errors.title}
                        required
                    />

                    <Input
                        label="Slug"
                        value={data.slug}
                        onChange={(value) => setData('slug', value)}
                        error={errors.slug}
                        placeholder="sri-lanka-packing-guide"
                    />

                    <Select
                        label="Category"
                        value={data.category}
                        onChange={(value) => setData('category', value)}
                        options={categoryOptions}
                        error={errors.category}
                        required
                    />

                    <Select
                        label="Status"
                        value={data.status}
                        onChange={(value) => setData('status', value)}
                        options={statusOptions}
                        error={errors.status}
                        required
                    />

                    <Input
                        label="Sort Order"
                        type="number"
                        value={data.sort_order}
                        onChange={(value) => setData('sort_order', value)}
                        error={errors.sort_order}
                    />
                </div>

                <div className="mt-6">
                    <Textarea
                        label="Short Description"
                        value={data.short_description}
                        onChange={(value) => setData('short_description', value)}
                        error={errors.short_description}
                        rows={3}
                    />
                </div>

                <div className="mt-6">
                    <Textarea
                        label="Description"
                        value={data.description}
                        onChange={(value) => setData('description', value)}
                        error={errors.description}
                        rows={8}
                    />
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
                        Mark as featured resource
                    </label>
                </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                <h3 className="mb-4 text-lg font-semibold text-gray-900">
                    Downloadable File
                </h3>

                {travelResource?.file_path && (
                    <div className="mb-4 rounded-2xl bg-slate-50 p-4">
                        <div className="flex items-center gap-3">
                            <FileText className="h-6 w-6 text-amber-600" />
                            <div>
                                <p className="font-semibold text-gray-900">
                                    {travelResource.file_original_name || 'Uploaded file'}
                                </p>
                                <p className="text-sm text-gray-500">
                                    Current downloadable document
                                </p>
                            </div>
                        </div>

                        <label className="mt-3 flex items-center gap-2 text-sm text-red-600">
                            <input
                                type="checkbox"
                                checked={Boolean(data.remove_file)}
                                onChange={(e) => setData('remove_file', e.target.checked)}
                                className="rounded border-gray-300 text-red-600 shadow-sm focus:ring-red-500"
                            />
                            <Trash2 className="h-4 w-4" />
                            Remove current file
                        </label>
                    </div>
                )}

                <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => setData('file', e.target.files[0])}
                    className="block w-full rounded-xl border border-gray-300 text-sm file:mr-4 file:border-0 file:bg-amber-600 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-amber-700"
                />

                <p className="mt-2 text-xs text-gray-500">
                    Allowed: PDF, DOC, DOCX. Maximum size: 20 MB.
                </p>

                {errors.file && (
                    <p className="mt-1 text-sm text-red-600">{errors.file}</p>
                )}
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                <h3 className="mb-4 text-lg font-semibold text-gray-900">
                    Featured Image
                </h3>

                <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 p-6 text-center hover:border-amber-400">
                    {imagePreview ? (
                        <img
                            src={imagePreview}
                            alt="Featured preview"
                            className="h-56 w-full rounded-xl object-cover"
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
                        onChange={(e) => setData('featured_image', e.target.files[0])}
                    />
                </label>

                {travelResource?.featured_image && (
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

            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                <h3 className="mb-4 text-lg font-semibold text-gray-900">
                    SEO
                </h3>

                <div className="grid gap-6 md:grid-cols-2">
                    <Input
                        label="SEO Title"
                        value={data.meta_title}
                        onChange={(value) => setData('meta_title', value)}
                        error={errors.meta_title}
                    />

                    <Textarea
                        label="SEO Description"
                        value={data.meta_description}
                        onChange={(value) => setData('meta_description', value)}
                        error={errors.meta_description}
                        rows={3}
                    />
                </div>
            </div>

            <div className="flex justify-end gap-3">
                <Link
                    href={route('admin.travel-resources.index')}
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

function Input({
    label,
    value,
    onChange,
    error,
    type = 'text',
    placeholder = '',
    required = false,
}) {
    return (
        <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
                {label} {required && <span className="text-red-500">*</span>}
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

function Select({ label, value, onChange, options, error, required = false }) {
    return (
        <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
                {label} {required && <span className="text-red-500">*</span>}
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

function Textarea({ label, value, onChange, error, rows = 4 }) {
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
