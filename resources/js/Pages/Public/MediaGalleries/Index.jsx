import PublicLayout from '@/Layouts/PublicLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Camera, Filter, Image } from 'lucide-react';
import { useState } from 'react';

export default function Index({
    featuredGalleries,
    mediaGalleries,
    filters,
    categories,
    destinations,
    tourPackages,
    seo,
}) {
    const [form, setForm] = useState({
        category: filters.category || '',
        destination_id: filters.destination_id || '',
        tour_package_id: filters.tour_package_id || '',
    });

    const submit = (e) => {
        e.preventDefault();

        router.get(route('public.media-galleries.index'), form, {
            preserveScroll: true,
            preserveState: true,
        });
    };

    const reset = () => {
        router.get(route('public.media-galleries.index'));
    };

    return (
        <PublicLayout>
            <Head>
                <title>{seo?.title || 'Travel Gallery | Friendly Tours'}</title>
                <meta
                    name="description"
                    content={seo?.description || 'Explore Sri Lanka through the Friendly Tours travel gallery.'}
                />
            </Head>

            <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
                <div className="absolute inset-0 opacity-30">
                    <div className="h-full w-full bg-[radial-gradient(circle_at_top_left,_#f59e0b,_transparent_35%),radial-gradient(circle_at_bottom_right,_#0ea5e9,_transparent_35%)]" />
                </div>

                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-amber-200 ring-1 ring-white/20">
                            <Camera className="h-4 w-4" />
                            Friendly Tours Photo Library
                        </div>

                        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                            Explore Sri Lanka Through Our Gallery
                        </h1>

                        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
                            Discover destinations, wildlife, beaches, culture, adventure, hotels, food, and travel moments captured across Sri Lanka.
                        </p>
                    </div>
                </div>
            </section>

            {featuredGalleries.length > 0 && (
                <section className="bg-white py-16">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex items-end justify-between gap-6">
                            <div>
                                <p className="text-sm font-semibold uppercase tracking-wider text-amber-600">
                                    Featured Photos
                                </p>
                                <h2 className="mt-2 text-3xl font-bold text-gray-900">
                                    Highlights From the Island
                                </h2>
                            </div>
                        </div>

                        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                            {featuredGalleries.map((item) => (
                                <article
                                    key={item.uuid}
                                    className="group overflow-hidden rounded-3xl bg-gray-900 shadow-sm"
                                >
                                    <div className="relative h-72">
                                        <img
                                            src={`/storage/${item.image_path}`}
                                            alt={item.alt_text || item.title}
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                        />

                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                                        <div className="absolute bottom-0 left-0 right-0 p-5">
                                            <span className="rounded-full bg-amber-500 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                                                {categories[item.category] || item.category}
                                            </span>

                                            <h3 className="mt-3 text-lg font-bold text-white">
                                                {item.title}
                                            </h3>

                                            {item.caption && (
                                                <p className="mt-1 line-clamp-2 text-sm text-slate-200">
                                                    {item.caption}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <section className="bg-slate-50 py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
                        <form onSubmit={submit} className="grid gap-4 md:grid-cols-4">
                            <div>
                                <label className="mb-1 block text-sm font-semibold text-gray-700">
                                    Category
                                </label>
                                <select
                                    value={form.category}
                                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                >
                                    <option value="">All categories</option>
                                    {Object.entries(categories).map(([value, label]) => (
                                        <option key={value} value={value}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-semibold text-gray-700">
                                    Destination
                                </label>
                                <select
                                    value={form.destination_id}
                                    onChange={(e) => setForm({ ...form, destination_id: e.target.value })}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                >
                                    <option value="">All destinations</option>
                                    {destinations.map((destination) => (
                                        <option key={destination.id} value={destination.id}>
                                            {destination.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-semibold text-gray-700">
                                    Tour Package
                                </label>
                                <select
                                    value={form.tour_package_id}
                                    onChange={(e) => setForm({ ...form, tour_package_id: e.target.value })}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                >
                                    <option value="">All packages</option>
                                    {tourPackages.map((tourPackage) => (
                                        <option key={tourPackage.id} value={tourPackage.id}>
                                            {tourPackage.title}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="flex items-end gap-2">
                                <button
                                    type="submit"
                                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-700"
                                >
                                    <Filter className="h-4 w-4" />
                                    Filter
                                </button>

                                <button
                                    type="button"
                                    onClick={reset}
                                    className="rounded-xl border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                                >
                                    Reset
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {mediaGalleries.data.length > 0 ? (
                            mediaGalleries.data.map((item) => (
                                <article
                                    key={item.uuid}
                                    className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-1 hover:shadow-xl"
                                >
                                    <div className="relative h-72 overflow-hidden">
                                        <img
                                            src={`/storage/${item.image_path}`}
                                            alt={item.alt_text || item.title}
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                        />

                                        <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-700 shadow-sm backdrop-blur">
                                            {categories[item.category] || item.category}
                                        </div>
                                    </div>

                                    <div className="p-5">
                                        <h3 className="text-lg font-bold text-gray-900">
                                            {item.title}
                                        </h3>

                                        {item.caption && (
                                            <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-600">
                                                {item.caption}
                                            </p>
                                        )}

                                        <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-gray-500">
                                            {item.destination && (
                                                <span className="rounded-full bg-slate-100 px-3 py-1">
                                                    {item.destination.name}
                                                </span>
                                            )}

                                            {item.tourPackage && (
                                                <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-700">
                                                    {item.tourPackage.title}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </article>
                            ))
                        ) : (
                            <div className="col-span-full rounded-3xl bg-white px-6 py-16 text-center shadow-sm ring-1 ring-gray-100">
                                <Image className="mx-auto h-12 w-12 text-gray-300" />
                                <h3 className="mt-4 text-lg font-bold text-gray-900">
                                    No gallery images found
                                </h3>
                                <p className="mt-2 text-sm text-gray-500">
                                    Try changing the filters. Humanity survives another filtering problem.
                                </p>
                            </div>
                        )}
                    </div>

                    {mediaGalleries.links?.length > 3 && (
                        <div className="mt-10 flex flex-wrap justify-center gap-2">
                            {mediaGalleries.links.map((link, index) => (
                                <Link
                                    key={index}
                                    href={link.url || '#'}
                                    className={`rounded-xl px-4 py-2 text-sm font-semibold ${
                                        link.active
                                            ? 'bg-amber-600 text-white'
                                            : link.url
                                                ? 'bg-white text-gray-700 ring-1 ring-gray-200 hover:bg-gray-50'
                                                : 'cursor-not-allowed bg-gray-100 text-gray-400'
                                    }`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
