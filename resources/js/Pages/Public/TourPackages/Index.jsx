import PublicLayout from '@/Layouts/PublicLayout';
import { Head, Link, router } from '@inertiajs/react';
import {
    CalendarDays,
    Filter,
    MapPin,
    Search,
    Sparkles,
    Star,
    Tag,
    X,
} from 'lucide-react';
import { useState } from 'react';

function imageUrl(path) {
    return path ? `/storage/${path}` : '/images/package-placeholder.jpg';
}

function formatPrice(packageItem) {
    if (!packageItem.starting_price) {
        return 'Contact for price';
    }

    return `${packageItem.currency || 'USD'} ${Number(packageItem.starting_price).toLocaleString()}`;
}

function PackageCard({ packageItem }) {
    return (
        <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
            <Link href={route('public.tour-packages.show', packageItem.slug)}>
                <div className="relative h-64 overflow-hidden bg-slate-100">
                    <img
                        src={imageUrl(packageItem.cover_image || packageItem.banner_image)}
                        alt={packageItem.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                    <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                        {packageItem.is_featured && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-teal-700 px-3 py-1 text-xs font-bold text-white shadow-sm">
                                <Star className="h-3 w-3" />
                                Featured
                            </span>
                        )}

                        {packageItem.is_popular && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-white shadow-sm">
                                <Sparkles className="h-3 w-3" />
                                Popular
                            </span>
                        )}
                    </div>

                    <div className="absolute bottom-4 left-4 right-4">
                        <p className="text-sm font-semibold text-white/90">
                            {packageItem.category?.name || 'Tour Package'}
                        </p>
                        <h3 className="mt-1 line-clamp-2 text-2xl font-black text-white">
                            {packageItem.title}
                        </h3>
                    </div>
                </div>
            </Link>

            <div className="p-5">
                <div className="flex flex-wrap gap-2">
                    {packageItem.themes?.slice(0, 3).map((theme) => (
                        <span
                            key={theme.id}
                            className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800"
                        >
                            {theme.name}
                        </span>
                    ))}
                </div>

                {packageItem.short_description && (
                    <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-600">
                        {packageItem.short_description}
                    </p>
                )}

                <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-2xl bg-slate-50 p-3">
                        <div className="flex items-center gap-2 text-slate-500">
                            <CalendarDays className="h-4 w-4" />
                            Duration
                        </div>
                        <p className="mt-1 font-bold text-slate-900">
                            {packageItem.duration_days} Days
                            {packageItem.duration_nights !== null && (
                                <> / {packageItem.duration_nights} Nights</>
                            )}
                        </p>
                    </div>

                    <div className="rounded-2xl bg-slate-50 p-3">
                        <div className="flex items-center gap-2 text-slate-500">
                            <Tag className="h-4 w-4" />
                            From
                        </div>
                        <p className="mt-1 font-bold text-slate-900">
                            {formatPrice(packageItem)}
                        </p>
                    </div>
                </div>

                <div className="mt-4 flex items-start gap-2 text-sm text-slate-500">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                    <span className="line-clamp-2">
                        {packageItem.destinations?.length
                            ? packageItem.destinations.map((destination) => destination.name).join(', ')
                            : 'Sri Lanka'}
                    </span>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3">
                    <Link
                        href={route('public.tour-packages.show', packageItem.slug)}
                        className="inline-flex flex-1 items-center justify-center rounded-xl bg-teal-800 px-4 py-3 text-sm font-bold text-white transition hover:bg-teal-700"
                    >
                        View Package
                    </Link>

                    <Link
                        href={`${route('public.tour-packages.show', packageItem.slug)}#quote`}
                        className="inline-flex items-center justify-center rounded-xl border border-teal-800 px-4 py-3 text-sm font-bold text-teal-800 transition hover:bg-teal-50"
                    >
                        Quote
                    </Link>
                </div>
            </div>
        </article>
    );
}

export default function Index({
    packages,
    filters = {},
    destinations = [],
    categories = [],
    themes = [],
    seo = {},
}) {
    const [search, setSearch] = useState(filters.search || '');
    const [destination, setDestination] = useState(filters.destination || '');
    const [category, setCategory] = useState(filters.category || '');
    const [theme, setTheme] = useState(filters.theme || '');

    const applyFilters = (e) => {
        e.preventDefault();

        router.get(
            route('public.tour-packages.index'),
            {
                search,
                destination,
                category,
                theme,
            },
            {
                preserveState: true,
                replace: true,
            }
        );
    };

    const resetFilters = () => {
        setSearch('');
        setDestination('');
        setCategory('');
        setTheme('');

        router.get(
            route('public.tour-packages.index'),
            {},
            {
                preserveState: true,
                replace: true,
            }
        );
    };

    return (
        <PublicLayout>
            <Head>
                <title>{seo.title || 'Sri Lanka Tour Packages'}</title>
                <meta
                    name="description"
                    content={
                        seo.description ||
                        'Explore Sri Lanka tour packages, destinations, itineraries and travel experiences.'
                    }
                />
            </Head>

            <section className="relative overflow-hidden bg-slate-950">
                <div className="absolute inset-0">
                    <img
                        src="/images/sri-lanka-hero.jpg"
                        alt="Sri Lanka tours"
                        className="h-full w-full object-cover opacity-35"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/40" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                </div>

                <div className="relative mx-auto max-w-7xl px-4 pb-28 pt-24 sm:px-6 lg:px-8 lg:pb-32">
                    <div className="max-w-3xl">
                        <span className="inline-flex rounded-full bg-teal-500/15 px-4 py-2 text-sm font-bold text-teal-200 ring-1 ring-teal-300/20">
                            Explore Sri Lanka
                        </span>

                        <h1 className="mt-6 text-4xl font-black tracking-tight text-white md:text-6xl">
                            Sri Lanka Tour Packages
                        </h1>

                        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
                            Discover carefully designed tour packages with destinations,
                            itineraries, galleries, inclusions, exclusions and travel themes.
                        </p>
                    </div>
                </div>
            </section>

            <section className="relative bg-slate-50 pb-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <form
                        onSubmit={applyFilters}
                        className="relative z-10 -mt-14 rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl"
                    >
                        <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-center gap-2">
                                <div className="rounded-2xl bg-teal-50 p-3 text-teal-700">
                                    <Filter className="h-5 w-5" />
                                </div>

                                <div>
                                    <h2 className="text-lg font-black text-slate-900">
                                        Find Your Package
                                    </h2>
                                    <p className="text-sm font-medium text-slate-500">
                                        Search by destination, category, or travel theme.
                                    </p>
                                </div>
                            </div>

                            {(search || destination || category || theme) && (
                                <button
                                    type="button"
                                    onClick={resetFilters}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50"
                                >
                                    <X className="h-4 w-4" />
                                    Clear Filters
                                </button>
                            )}
                        </div>

                        <div className="mt-5 grid gap-4 md:grid-cols-5">
                            <div className="md:col-span-2">
                                <label className="mb-2 block text-sm font-bold text-slate-700">
                                    Search
                                </label>
                                <div className="relative">
                                    <Search className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                                    <input
                                        type="text"
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        placeholder="Search packages..."
                                        className="w-full rounded-xl border border-slate-300 py-3 pl-10 pr-4 text-sm shadow-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-bold text-slate-700">
                                    Destination
                                </label>
                                <select
                                    value={destination}
                                    onChange={(e) => setDestination(e.target.value)}
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm shadow-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100"
                                >
                                    <option value="">All</option>
                                    {destinations.map((item) => (
                                        <option key={item.id} value={item.slug}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-bold text-slate-700">
                                    Category
                                </label>
                                <select
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm shadow-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100"
                                >
                                    <option value="">All</option>
                                    {categories.map((item) => (
                                        <option key={item.id} value={item.slug}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-bold text-slate-700">
                                    Theme
                                </label>
                                <select
                                    value={theme}
                                    onChange={(e) => setTheme(e.target.value)}
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm shadow-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100"
                                >
                                    <option value="">All</option>
                                    {themes.map((item) => (
                                        <option key={item.id} value={item.slug}>
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
                            <button
                                type="button"
                                onClick={resetFilters}
                                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
                            >
                                <X className="h-4 w-4" />
                                Reset
                            </button>

                            <button
                                type="submit"
                                className="inline-flex items-center gap-2 rounded-xl bg-teal-800 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-teal-700"
                            >
                                <Search className="h-4 w-4" />
                                Search Packages
                            </button>
                        </div>
                    </form>

                    <div className="mt-12 flex items-center justify-between gap-4">
                        <div>
                            <h2 className="text-2xl font-black text-slate-900">
                                Available Packages
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                Showing {packages.total || 0} package result(s).
                            </p>
                        </div>
                    </div>

                    {packages.data?.length > 0 ? (
                        <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {packages.data.map((packageItem) => (
                                <PackageCard
                                    key={packageItem.id}
                                    packageItem={packageItem}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
                            <h3 className="text-xl font-black text-slate-900">
                                No packages found
                            </h3>
                            <p className="mt-2 text-slate-500">
                                Try changing the filters. Shocking, yes, filters can filter too hard.
                            </p>
                        </div>
                    )}

                    {packages.links?.length > 3 && (
                        <div className="mt-10 flex flex-wrap justify-center gap-2">
                            {packages.links.map((link, index) => (
                                <Link
                                    key={index}
                                    href={link.url || '#'}
                                    preserveScroll
                                    preserveState
                                    className={`rounded-xl px-4 py-2 text-sm font-bold ${
                                        link.active
                                            ? 'bg-teal-800 text-white'
                                            : link.url
                                                ? 'bg-white text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50'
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
