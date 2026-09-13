import { Link } from '@inertiajs/react';
import { ArrowLeft, ImagePlus, Save } from 'lucide-react';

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

function imageUrl(path) {
    return path ? `/storage/${path}` : null;
}

export default function Form({
    data,
    setData,
    errors,
    processing,
    statusOptions = {},
    packages = [],
    submitLabel = 'Save Article',
    onSubmit,
    blogPost = null,
}) {
    return (
        <form onSubmit={onSubmit} className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    Article Content
                </h2>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <div className="md:col-span-2">
                        <Input
                            label="Title *"
                            required
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            error={errors.title}
                            placeholder="Best Places to Visit in Sri Lanka"
                        />
                    </div>

                    <Input
                        label="Slug"
                        value={data.slug}
                        onChange={(e) => setData('slug', e.target.value)}
                        error={errors.slug}
                        placeholder="best-places-to-visit-in-sri-lanka"
                    />

                    <Input
                        label="Author"
                        value={data.author_name}
                        onChange={(e) => setData('author_name', e.target.value)}
                        error={errors.author_name}
                        placeholder="Friendly Tours Team"
                    />

                    <Input
                        label="Category"
                        value={data.category}
                        onChange={(e) => setData('category', e.target.value)}
                        error={errors.category}
                        placeholder="Travel Guide"
                    />

                    <Input
                        label="Tags"
                        value={data.tags}
                        onChange={(e) => setData('tags', e.target.value)}
                        error={errors.tags}
                        placeholder="Sri Lanka, Beaches, Wildlife"
                    />

                    <div className="md:col-span-2">
                        <Textarea
                            label="Excerpt"
                            rows="3"
                            value={data.excerpt}
                            onChange={(e) => setData('excerpt', e.target.value)}
                            error={errors.excerpt}
                            placeholder="Short article summary..."
                        />
                    </div>

                    <div className="md:col-span-2">
                        <Textarea
                            label="Content *"
                            required
                            rows="14"
                            value={data.content}
                            onChange={(e) => setData('content', e.target.value)}
                            error={errors.content}
                            placeholder="Write the full blog article..."
                        />
                    </div>
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    Featured Image
                </h2>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Upload Image
                        </label>

                        <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center hover:bg-slate-100">
                            <ImagePlus className="h-8 w-8 text-slate-400" />
                            <span className="mt-2 text-sm font-bold text-slate-700">
                                Select Featured Image
                            </span>
                            <span className="mt-1 text-xs text-slate-500">
                                JPG, PNG or WEBP up to 4MB
                            </span>

                            <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => setData('featured_image', e.target.files[0])}
                            />
                        </label>

                        {errors.featured_image && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.featured_image}
                            </p>
                        )}

                        {data.featured_image && typeof data.featured_image !== 'string' && (
                            <p className="mt-2 text-sm font-semibold text-teal-700">
                                Selected: {data.featured_image.name}
                            </p>
                        )}
                    </div>

                    <div>
                        {blogPost?.featured_image ? (
                            <div>
                                <p className="mb-2 text-sm font-semibold text-slate-700">
                                    Current Image
                                </p>

                                <img
                                    src={imageUrl(blogPost.featured_image)}
                                    alt={blogPost.title}
                                    className="h-52 w-full rounded-2xl object-cover"
                                />

                                <label className="mt-4 flex items-center gap-2 text-sm font-semibold text-red-700">
                                    <input
                                        type="checkbox"
                                        checked={data.remove_featured_image}
                                        onChange={(e) => setData('remove_featured_image', e.target.checked)}
                                        className="rounded border-slate-300 text-red-600 focus:ring-red-500"
                                    />
                                    Remove current image
                                </label>
                            </div>
                        ) : (
                            <div className="flex h-52 items-center justify-center rounded-2xl bg-slate-50 text-sm text-slate-400">
                                No featured image uploaded
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    Publishing Settings
                </h2>

                <div className="mt-6 grid gap-6 md:grid-cols-3">
                    <Select
                        label="Related Package"
                        value={data.tour_package_id ?? ''}
                        onChange={(e) => setData('tour_package_id', e.target.value)}
                        error={errors.tour_package_id}
                    >
                        <option value="">No related package</option>
                        {packages.map((tourPackage) => (
                            <option key={tourPackage.id} value={tourPackage.id}>
                                {tourPackage.title}
                            </option>
                        ))}
                    </Select>

                    <Select
                        label="Status *"
                        required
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
                        label="Published Date"
                        type="datetime-local"
                        value={data.published_at}
                        onChange={(e) => setData('published_at', e.target.value)}
                        error={errors.published_at}
                    />

                    <Input
                        label="Sort Order"
                        type="number"
                        min="0"
                        value={data.sort_order}
                        onChange={(e) => setData('sort_order', Number(e.target.value || 0))}
                        error={errors.sort_order}
                    />

                    <div className="flex items-end">
                        <label className="flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                            <input
                                type="checkbox"
                                checked={data.is_featured}
                                onChange={(e) => setData('is_featured', e.target.checked)}
                                className="rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                            />
                            <span className="text-sm font-bold text-slate-700">
                                Featured article
                            </span>
                        </label>
                    </div>
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    SEO Settings
                </h2>

                <div className="mt-6 grid gap-6">
                    <Input
                        label="SEO Title"
                        value={data.meta_title}
                        onChange={(e) => setData('meta_title', e.target.value)}
                        error={errors.meta_title}
                    />

                    <Textarea
                        label="SEO Description"
                        rows="3"
                        value={data.meta_description}
                        onChange={(e) => setData('meta_description', e.target.value)}
                        error={errors.meta_description}
                    />
                </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                    href={route('admin.blogs.index')}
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
