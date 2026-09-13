import PublicLayout from '@/Layouts/PublicLayout';
import { Head, Link, router } from '@inertiajs/react';
import { Building2, Filter, MapPin, Star } from 'lucide-react';
import { useState } from 'react';

function imageUrl(path) {
    return path ? `/storage/${path}` : '/images/package-placeholder.jpg';
}

function HotelCard({ hotel, accommodationTypes, priceRanges }) {
    return (
        <article className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl">
            <div className="relative h-64">
                <img
                    src={imageUrl(hotel.featured_image)}
                    alt={hotel.name}
                    className="h-full w-full object-cover"
                />

                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                    {hotel.is_preferred_partner && (
                        <span className="rounded-full bg-teal-700 px-3 py-1 text-xs font-black text-white shadow-sm">
                            Preferred
                        </span>
                    )}

                    {hotel.is_featured && (
                        <span className="rounded-full bg-amber-500 px-3 py-1 text-xs font-black text-slate-950 shadow-sm">
                            Featured
                        </span>
                    )}
                </div>
            </div>

            <div className="p-6">
                <div className="flex items-center justify-between gap-4">
                    <p className="text-xs font-black uppercase tracking-wide text-teal-700">
                        {accommodationTypes[hotel.accommodation_type] || hotel.accommodation_type}
                    </p>

                    {hotel.star_rating && (
                        <div className="flex items-center gap-0.5 text-amber-500">
                            {Array.from({ length: hotel.star_rating }).map((_, index) => (
                                <Star key={index} className="h-4 w-4 fill-current" />
                            ))}
                        </div>
                    )}
                </div>

                <h3 className="mt-3 text-xl font-black text-slate-900">
                    {hotel.name}
                </h3>

                <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-slate-500">
                    <MapPin className="h-4 w-4 text-teal-700" />
                    {[hotel.city, hotel.district, hotel.province].filter(Boolean).join(', ') || hotel.destination?.name || 'Sri Lanka'}
                </p>

                {hotel.short_description && (
                    <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-600">
                        {hotel.short_description}
                    </p>
                )}

                <div className="mt-5 flex items-center justify-between gap-4">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-700">
                        {priceRanges[hotel.price_range] || hotel.price_range}
                    </span>

                    <Link
                        href={route('public.hotels.show', hotel.slug)}
                        className="rounded-xl bg-teal-800 px-4 py-2 text-sm font-black text-white transition hover:bg-teal-700"
                    >
                        View Hotel
                    </Link>
                </div>
            </div>
        </article>
    );
}

export default function Index({
    featuredHotels,
    hotels,
    filters,
    destinations,
    accommodationTypes,
    priceRanges,
    starRatings,
    seo,
}) {
    const [form, setForm] = useState({
        search: filters.search || '',
        destination: filters.destination || '',
        accommodation_type: filters.accommodation_type || '',
        price_range: filters.price_range || '',
        star_rating: filters.star_rating || '',
    });

    const submit = (e) => {
        e.preventDefault();

        router.get(route('public.hotels.index'), form, {
            preserveScroll: true,
            preserveState: true,
        });
    };

    const reset = () => {
        router.get(route('public.hotels.index'));
    };

    return (
        <PublicLayout>
            <Head>
                <title>{seo?.title || 'Hotels & Accommodation Partners'}</title>
                <meta
                    name="description"
                    content={seo?.description || 'Explore accommodation partners across Sri Lanka.'}
                />
            </Head>

            <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
                <div className="absolute inset-0 opacity-30">
                    <div className="h-full w-full bg-[radial-gradient(circle_at_top_left,_#f59e0b,_transparent_35%),radial-gradient(circle_at_bottom_right,_#0f766e,_transparent_35%)]" />
                </div>

                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-amber-200 ring-1 ring-white/20">
                            <Building2 className="h-4 w-4" />
                            Accommodation Partners
                        </div>

                        <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
                            Hotels & Stays Across Sri Lanka
                        </h1>

                        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
                            Explore hotels, villas, resorts, guest houses and boutique stays connected to Sri Lanka travel experiences.
                        </p>
                    </div>
                </div>
            </section>

            {featuredHotels.length > 0 && (
                <section className="bg-white py-16">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <p className="text-sm font-black uppercase tracking-wide text-amber-600">
                            Featured Partners
                        </p>
                        <h2 className="mt-2 text-3xl font-black text-slate-900">
                            Recommended Accommodation
                        </h2>

                        <div className="mt-8 grid gap-8 md:grid-cols-3">
                            {featuredHotels.map((hotel) => (
                                <HotelCard
                                    key={hotel.uuid}
                                    hotel={hotel}
                                    accommodationTypes={accommodationTypes}
                                    priceRanges={priceRanges}
                                />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <section className="bg-slate-50 py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                        <form onSubmit={submit} className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
                            <div>
                                <label className="mb-1 block text-sm font-bold text-slate-700">
                                    Search
                                </label>
                                <input
                                    type="text"
                                    value={form.search}
                                    onChange={(e) => setForm({ ...form, search: e.target.value })}
                                    className="w-full rounded-xl border-slate-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                    placeholder="Hotel, city..."
                                />
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-bold text-slate-700">
                                    Destination
                                </label>
                                <select
                                    value={form.destination}
                                    onChange={(e) => setForm({ ...form, destination: e.target.value })}
                                    className="w-full rounded-xl border-slate-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                >
                                    <option value="">All destinations</option>
                                    {destinations.map((destination) => (
                                        <option key={destination.uuid} value={destination.slug}>
                                            {destination.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-bold text-slate-700">
                                    Type
                                </label>
                                <select
                                    value={form.accommodation_type}
                                    onChange={(e) => setForm({ ...form, accommodation_type: e.target.value })}
                                    className="w-full rounded-xl border-slate-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                >
                                    <option value="">All types</option>
                                    {Object.entries(accommodationTypes).map(([value, label]) => (
                                        <option key={value} value={value}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-bold text-slate-700">
                                    Price
                                </label>
                                <select
                                    value={form.price_range}
                                    onChange={(e) => setForm({ ...form, price_range: e.target.value })}
                                    className="w-full rounded-xl border-slate-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                >
                                    <option value="">All ranges</option>
                                    {Object.entries(priceRanges).map(([value, label]) => (
                                        <option key={value} value={value}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-bold text-slate-700">
                                    Stars
                                </label>
                                <select
                                    value={form.star_rating}
                                    onChange={(e) => setForm({ ...form, star_rating: e.target.value })}
                                    className="w-full rounded-xl border-slate-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                >
                                    <option value="">Any rating</option>
                                    {Object.entries(starRatings).map(([value, label]) => (
                                        <option key={value} value={value}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="flex items-end gap-2">
                                <button
                                    type="submit"
                                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-black text-white transition hover:bg-amber-700"
                                >
                                    <Filter className="h-4 w-4" />
                                    Filter
                                </button>

                                <button
                                    type="button"
                                    onClick={reset}
                                    className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-black text-slate-700 hover:bg-slate-50"
                                >
                                    Reset
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className="mt-10 grid gap-8 md:grid-cols-3">
                        {hotels.data.length > 0 ? (
                            hotels.data.map((hotel) => (
                                <HotelCard
                                    key={hotel.uuid}
                                    hotel={hotel}
                                    accommodationTypes={accommodationTypes}
                                    priceRanges={priceRanges}
                                />
                            ))
                        ) : (
                            <div className="col-span-full rounded-3xl bg-white px-6 py-16 text-center shadow-sm ring-1 ring-slate-200">
                                <Building2 className="mx-auto h-12 w-12 text-slate-300" />
                                <h3 className="mt-4 text-lg font-black text-slate-900">
                                    No hotels found
                                </h3>
                                <p className="mt-2 text-sm text-slate-500">
                                    Try changing the filters. The hotels have not vanished into the jungle, probably.
                                </p>
                            </div>
                        )}
                    </div>

                    {hotels.links?.length > 3 && (
                        <div className="mt-10 flex flex-wrap justify-center gap-2">
                            {hotels.links.map((link, index) => (
                                <Link
                                    key={index}
                                    href={link.url || '#'}
                                    className={`rounded-xl px-4 py-2 text-sm font-semibold ${
                                        link.active
                                            ? 'bg-amber-600 text-white'
                                            : link.url
                                                ? 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50'
                                                : 'cursor-not-allowed bg-slate-100 text-slate-400'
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
