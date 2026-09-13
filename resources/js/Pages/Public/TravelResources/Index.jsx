import PublicLayout from '@/Layouts/PublicLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Download, FileText, Search } from 'lucide-react';

export default function Index({
    resources,
    featuredResources = [],
    filters = {},
    categoryOptions = {},
}) {
    const imageUrl = (path) => (path ? `/storage/${path}` : null);

    const updateCategory = (category) => {
        router.get(
            route('public.travel-resources.index'),
            { category },
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            }
        );
    };

    return (
        <PublicLayout>
            <Head title="Travel Resources" />

            <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-600/30 via-slate-950 to-emerald-900/30" />

                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-amber-200 ring-1 ring-white/20">
                            <FileText className="h-4 w-4" />
                            Free Travel Guides
                        </div>

                        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
                            Travel Resources
                        </h1>

                        <p className="mt-6 text-lg leading-8 text-slate-200">
                            Download Sri Lanka travel guides, packing lists, itinerary ideas,
                            destination tips, visa information, culture guides, and safety notes.
                        </p>
                    </div>
                </div>
            </section>

            {featuredResources.length > 0 && (
                <section className="bg-white py-16">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mb-10">
                            <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">
                                Featured
                            </p>
                            <h2 className="mt-2 text-3xl font-bold text-slate-900">
                                Recommended Guides
                            </h2>
                        </div>

                        <div className="grid gap-8 md:grid-cols-3">
                            {featuredResources.map((resource) => (
                                <ResourceCard
                                    key={resource.id}
                                    resource={resource}
                                    categoryOptions={categoryOptions}
                                    imageUrl={imageUrl}
                                />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <section className="bg-slate-50 py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">
                                Library
                            </p>
                            <h2 className="mt-2 text-3xl font-bold text-slate-900">
                                All Resources
                            </h2>
                        </div>

                        <div className="w-full md:w-72">
                            <label className="mb-1 block text-sm font-semibold text-slate-700">
                                Filter by category
                            </label>
                            <select
                                value={filters.category ?? ''}
                                onChange={(e) => updateCategory(e.target.value)}
                                className="w-full rounded-2xl border-slate-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                            >
                                <option value="">All categories</option>
                                {Object.entries(categoryOptions).map(([key, label]) => (
                                    <option key={key} value={key}>
                                        {label}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {resources.data.length > 0 ? (
                        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {resources.data.map((resource) => (
                                <ResourceCard
                                    key={resource.id}
                                    resource={resource}
                                    categoryOptions={categoryOptions}
                                    imageUrl={imageUrl}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-3xl bg-white p-12 text-center shadow-sm ring-1 ring-slate-100">
                            <Search className="mx-auto h-12 w-12 text-slate-300" />
                            <h3 className="mt-4 text-xl font-bold text-slate-900">
                                No resources found
                            </h3>
                            <p className="mt-2 text-slate-500">
                                Try another category.
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}

function ResourceCard({ resource, categoryOptions, imageUrl }) {
    return (
        <Link
            href={route('public.travel-resources.show', resource.slug)}
            className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-xl"
        >
            <div className="relative h-56 overflow-hidden bg-slate-100">
                {imageUrl(resource.featured_image) ? (
                    <img
                        src={imageUrl(resource.featured_image)}
                        alt={resource.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-amber-100">
                        <FileText className="h-12 w-12 text-amber-600" />
                    </div>
                )}

                <div className="absolute left-4 top-4 rounded-full bg-slate-950 px-4 py-2 text-xs font-bold uppercase tracking-wide text-white">
                    {categoryOptions[resource.category] ?? resource.category}
                </div>
            </div>

            <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-700">
                    {resource.title}
                </h3>

                <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
                    {resource.short_description}
                </p>

                <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-amber-700">
                    <Download className="h-4 w-4" />
                    View / Download
                </div>
            </div>
        </Link>
    );
}
