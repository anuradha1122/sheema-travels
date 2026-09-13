import PublicLayout from '@/Layouts/PublicLayout';
import { Head, Link } from '@inertiajs/react';
import { ArrowRight, Download, FileText } from 'lucide-react';

export default function Show({
    resource,
    relatedResources = [],
    categoryOptions = {},
}) {
    const imageUrl = (path) => (path ? `/storage/${path}` : null);

    const pageTitle = resource.meta_title || resource.title;
    const pageDescription = resource.meta_description || resource.short_description;

    return (
        <PublicLayout>
            <Head title={pageTitle}>
                {pageDescription && (
                    <meta name="description" content={pageDescription} />
                )}
            </Head>

            <section className="relative overflow-hidden bg-slate-950 py-28 text-white">
                {imageUrl(resource.featured_image) && (
                    <img
                        src={imageUrl(resource.featured_image)}
                        alt={resource.title}
                        className="absolute inset-0 h-full w-full object-cover opacity-35"
                    />
                )}

                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/40" />

                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-amber-500 px-4 py-2 text-sm font-bold text-white shadow">
                            <FileText className="h-4 w-4" />
                            {categoryOptions[resource.category] ?? resource.category}
                        </div>

                        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
                            {resource.title}
                        </h1>

                        {resource.short_description && (
                            <p className="mt-6 text-lg leading-8 text-slate-200">
                                {resource.short_description}
                            </p>
                        )}

                        {resource.file_path && (
                            <a
                                href={route(
                                    'public.travel-resources.download',
                                    resource.slug
                                )}
                                className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-amber-600 px-6 py-4 text-sm font-bold text-white shadow-lg hover:bg-amber-700"
                            >
                                <Download className="h-4 w-4" />
                                Download Guide
                            </a>
                        )}
                    </div>
                </div>
            </section>

            <section className="bg-white py-16">
                <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
                    <div className="lg:col-span-2">
                        <div className="prose prose-slate max-w-none">
                            <h2>About This Resource</h2>

                            {resource.description ? (
                                resource.description
                                    .split('\n')
                                    .filter(Boolean)
                                    .map((paragraph, index) => (
                                        <p key={index}>{paragraph}</p>
                                    ))
                            ) : (
                                <p>
                                    This resource is prepared to help you plan your Sri Lanka trip.
                                </p>
                            )}
                        </div>
                    </div>

                    <aside className="lg:col-span-1">
                        <div className="sticky top-24 rounded-3xl bg-slate-50 p-6 shadow-sm ring-1 ring-slate-100">
                            <h3 className="text-xl font-bold text-slate-900">
                                Resource Details
                            </h3>

                            <div className="mt-6 space-y-4 rounded-2xl bg-white p-5 shadow-sm">
                                <div>
                                    <p className="text-sm font-semibold text-slate-500">
                                        Category
                                    </p>
                                    <p className="mt-1 font-bold text-slate-900">
                                        {categoryOptions[resource.category] ??
                                            resource.category}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm font-semibold text-slate-500">
                                        Downloads
                                    </p>
                                    <p className="mt-1 font-bold text-slate-900">
                                        {resource.download_count}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm font-semibold text-slate-500">
                                        File
                                    </p>
                                    <p className="mt-1 text-sm text-slate-700">
                                        {resource.file_original_name || 'No file attached'}
                                    </p>
                                </div>
                            </div>

                            {resource.file_path ? (
                                <a
                                    href={route(
                                        'public.travel-resources.download',
                                        resource.slug
                                    )}
                                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-600 px-5 py-3 text-sm font-bold text-white shadow-lg hover:bg-amber-700"
                                >
                                    <Download className="h-4 w-4" />
                                    Download
                                </a>
                            ) : (
                                <div className="mt-6 rounded-2xl bg-white p-5 text-sm text-slate-500">
                                    No downloadable file is attached yet.
                                </div>
                            )}
                        </div>
                    </aside>
                </div>
            </section>

            {relatedResources.length > 0 && (
                <section className="bg-slate-50 py-16">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mb-10">
                            <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">
                                Related
                            </p>
                            <h2 className="mt-2 text-3xl font-bold text-slate-900">
                                More Resources
                            </h2>
                        </div>

                        <div className="grid gap-8 md:grid-cols-3">
                            {relatedResources.map((item) => (
                                <Link
                                    key={item.id}
                                    href={route('public.travel-resources.show', item.slug)}
                                    className="group rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-xl"
                                >
                                    <FileText className="h-10 w-10 text-amber-600" />
                                    <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-amber-700">
                                        {item.title}
                                    </h3>
                                    <p className="mt-3 line-clamp-2 text-sm text-slate-600">
                                        {item.short_description}
                                    </p>
                                    <div className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-amber-700">
                                        View Resource
                                        <ArrowRight className="h-4 w-4" />
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </PublicLayout>
    );
}
