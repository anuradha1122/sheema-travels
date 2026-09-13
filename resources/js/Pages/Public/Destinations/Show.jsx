import PublicLayout from '@/Layouts/PublicLayout';
import { Head, Link } from '@inertiajs/react';
import {
    CalendarDays,
    ChevronRight,
    MapPin,
    Sparkles,
} from 'lucide-react';

function imageUrl(path) {
    return path
        ? `/storage/${path}`
        : '/images/package-placeholder.jpg';
}

function formatPrice(packageItem) {
    if (!packageItem?.starting_price) {
        return 'Contact for price';
    }

    return `${packageItem.currency || 'USD'} ${Number(
        packageItem.starting_price
    ).toLocaleString()}`;
}

function PackageCard({ packageItem }) {
    return (
        <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <Link
                href={route(
                    'public.tour-packages.show',
                    packageItem.slug
                )}
            >
                <img
                    src={imageUrl(
                        packageItem.cover_image
                        || packageItem.banner_image
                    )}
                    alt={packageItem.title}
                    className="h-48 w-full object-cover"
                />
            </Link>

            <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-wide text-teal-700">
                    {packageItem.category?.name || 'Tour Package'}
                </p>

                <h3 className="mt-2 line-clamp-2 text-lg font-black text-slate-900">
                    {packageItem.title}
                </h3>

                <div className="mt-4 flex items-center justify-between">
                    <p className="font-black text-teal-800">
                        {formatPrice(packageItem)}
                    </p>

                    <Link
                        href={route(
                            'public.tour-packages.show',
                            packageItem.slug
                        )}
                        className="rounded-full bg-teal-800 p-3 text-white hover:bg-teal-700"
                    >
                        <ChevronRight className="h-4 w-4" />
                    </Link>
                </div>
            </div>
        </article>
    );
}

function DestinationSmallCard({ destination }) {
    const location = [
        destination.district,
        destination.province,
    ]
        .filter(Boolean)
        .join(', ');

    return (
        <Link
            href={route(
                'public.destinations.show',
                destination.slug
            )}
            className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
        >
            <img
                src={imageUrl(
                    destination.featured_image
                    || destination.banner_image
                )}
                alt={destination.name}
                className="h-40 w-full object-cover transition duration-500 group-hover:scale-105"
            />

            <div className="p-5">
                <h3 className="font-black text-slate-900">
                    {destination.name}
                </h3>

                {location && (
                    <p className="mt-1 text-sm text-slate-500">
                        {location}
                    </p>
                )}
            </div>
        </Link>
    );
}

export default function Show({
    destination,
    relatedDestinations = [],
    seo = {},
}) {
    const highlights = destination.highlights
        ? destination.highlights
            .split(',')
            .map((item) => item.trim())
            .filter(Boolean)
        : [];

    const location = [
        destination.district,
        destination.province,
    ]
        .filter(Boolean)
        .join(', ');

    return (
        <PublicLayout>
            <Head>
                <title>
                    {seo.title || destination.name}
                </title>

                <meta
                    name="description"
                    content={
                        seo.description
                        || destination.short_description
                        || `Explore ${destination.name}, Sri Lanka.`
                    }
                />
            </Head>

            {/* Hero */}
            <section className="relative overflow-hidden bg-slate-950 py-28">
                <div className="absolute inset-0">
                    <img
                        src={imageUrl(
                            destination.banner_image
                            || destination.featured_image
                        )}
                        alt={destination.name}
                        className="h-full w-full object-cover opacity-45"
                    />

                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/30" />
                </div>

                <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-wrap gap-3">
                        {location && (
                            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white ring-1 ring-white/20">
                                <MapPin className="h-4 w-4" />

                                {location}
                            </span>
                        )}

                        {destination.best_time_to_visit && (
                            <span className="inline-flex items-center gap-2 rounded-full bg-teal-500/20 px-4 py-2 text-sm font-bold text-teal-100 ring-1 ring-teal-300/20">
                                <CalendarDays className="h-4 w-4" />

                                Best time:{' '}
                                {destination.best_time_to_visit}
                            </span>
                        )}
                    </div>

                    <h1 className="mt-6 text-4xl font-black tracking-tight text-white md:text-6xl">
                        {destination.name}
                    </h1>

                    {destination.short_description && (
                        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-100">
                            {destination.short_description}
                        </p>
                    )}
                </div>
            </section>

            {/* Main content */}
            <section className="bg-slate-50 py-16">
                <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_340px] lg:px-8">
                    <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
                        <h2 className="text-3xl font-black text-slate-900">
                            About {destination.name}
                        </h2>

                        {destination.description ? (
                            <div className="mt-6 whitespace-pre-line text-base leading-8 text-slate-700">
                                {destination.description}
                            </div>
                        ) : destination.short_description ? (
                            <p className="mt-6 text-base leading-8 text-slate-700">
                                {destination.short_description}
                            </p>
                        ) : (
                            <p className="mt-6 text-base leading-8 text-slate-500">
                                Destination information will be added soon.
                            </p>
                        )}
                    </article>

                    <aside className="space-y-6">
                        {highlights.length > 0 && (
                            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                                <h2 className="flex items-center gap-2 text-xl font-black text-slate-900">
                                    <Sparkles className="h-5 w-5 text-amber-500" />
                                    Highlights
                                </h2>

                                <div className="mt-5 space-y-3">
                                    {highlights.map(
                                        (highlight, index) => (
                                            <div
                                                key={`${highlight}-${index}`}
                                                className="rounded-2xl bg-teal-50 px-4 py-3 text-sm font-semibold text-teal-800"
                                            >
                                                {highlight}
                                            </div>
                                        )
                                    )}
                                </div>
                            </div>
                        )}

                        <div className="rounded-3xl bg-teal-900 p-6 text-white shadow-sm">
                            <h2 className="text-xl font-black">
                                Want to visit {destination.name}?
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-teal-100">
                                Explore tour packages or request a custom itinerary.
                            </p>

                            <Link
                                href={route(
                                    'public.tour-packages.index'
                                )}
                                className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-black text-teal-900 hover:bg-amber-50"
                            >
                                View Tour Packages
                            </Link>
                        </div>
                    </aside>
                </div>

                {/* Packages */}
                {destination.active_tour_packages?.length > 0 && (
                    <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mb-8">
                            <h2 className="text-3xl font-black text-slate-900">
                                Tour Packages Featuring{' '}
                                {destination.name}
                            </h2>

                            <p className="mt-2 text-sm text-slate-500">
                                Explore packages connected to this destination.
                            </p>
                        </div>

                        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {destination.active_tour_packages.map(
                                (packageItem) => (
                                    <PackageCard
                                        key={packageItem.id}
                                        packageItem={packageItem}
                                    />
                                )
                            )}
                        </div>
                    </div>
                )}

                {/* Related */}
                {relatedDestinations.length > 0 && (
                    <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mb-8">
                            <h2 className="text-3xl font-black text-slate-900">
                                Related Destinations
                            </h2>

                            <p className="mt-2 text-sm text-slate-500">
                                More places you may like to explore.
                            </p>
                        </div>

                        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                            {relatedDestinations.map(
                                (item) => (
                                    <DestinationSmallCard
                                        key={item.id}
                                        destination={item}
                                    />
                                )
                            )}
                        </div>
                    </div>
                )}
            </section>
        </PublicLayout>
    );
}
