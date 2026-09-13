import PublicLayout from '@/Layouts/PublicLayout';
import { Head, Link } from '@inertiajs/react';
import {
    ChevronRight,
    MapPin,
} from 'lucide-react';

function imageUrl(path) {
    return path ? `/storage/${path}` : '/images/package-placeholder.jpg';
}

function DestinationCard({ destination }) {
    return (
        <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
            <Link href={route('public.destinations.show', destination.slug)}>
                <img
                    src={imageUrl(destination.featured_image || destination.banner_image)}
                    alt={destination.name}
                    className="h-56 w-full object-cover"
                />
            </Link>

            <div className="p-6">
                {destination.region && (
                    <p className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-teal-700">
                        <MapPin className="h-3.5 w-3.5" />
                        {destination.region}
                    </p>
                )}

                <h2 className="mt-3 text-xl font-black text-slate-900">
                    <Link href={route('public.destinations.show', destination.slug)}>
                        {destination.name}
                    </Link>
                </h2>

                {destination.short_description && (
                    <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-600">
                        {destination.short_description}
                    </p>
                )}

                <Link
                    href={route('public.destinations.show', destination.slug)}
                    className="mt-5 inline-flex items-center gap-1 text-sm font-black text-teal-700 hover:text-teal-800"
                >
                    Explore Destination
                    <ChevronRight className="h-4 w-4" />
                </Link>
            </div>
        </article>
    );
}

export default function Index({
    featuredDestinations = [],
    destinations,
    seo = {},
}) {
    return (
        <PublicLayout>
            <Head>
                <title>{seo.title || 'Destinations'}</title>
                <meta
                    name="description"
                    content={seo.description || 'Explore top destinations in Sri Lanka.'}
                />
            </Head>

            <section className="bg-gradient-to-br from-teal-50 via-white to-amber-50 py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex rounded-full bg-teal-50 px-4 py-2 text-sm font-bold text-teal-800 ring-1 ring-teal-100">
                            Destinations
                        </span>

                        <h1 className="mt-5 text-4xl font-black tracking-tight text-teal-950 md:text-6xl">
                            Explore Sri Lanka Destinations
                        </h1>

                        <p className="mt-6 text-base leading-8 text-slate-600">
                            Discover Sri Lanka’s ancient cities, tea hills, wildlife parks,
                            beaches and cultural highlights.
                        </p>
                    </div>
                </div>
            </section>

            {featuredDestinations.length > 0 && (
                <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                    <div className="mb-8">
                        <p className="text-sm font-semibold italic text-amber-600">
                            Featured Places
                        </p>
                        <h2 className="text-3xl font-black text-slate-900">
                            Top Destinations
                        </h2>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {featuredDestinations.map((destination) => (
                            <DestinationCard
                                key={destination.id}
                                destination={destination}
                            />
                        ))}
                    </div>
                </section>
            )}

            <section className="bg-slate-50 py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mb-8">
                        <h2 className="text-3xl font-black text-slate-900">
                            All Destinations
                        </h2>
                        <p className="mt-2 text-sm text-slate-500">
                            Choose a destination and explore related tour packages.
                        </p>
                    </div>

                    {destinations.data?.length > 0 ? (
                        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {destinations.data.map((destination) => (
                                <DestinationCard
                                    key={destination.id}
                                    destination={destination}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center text-slate-500">
                            No destinations found.
                        </div>
                    )}

                    {destinations.links?.length > 3 && (
                        <div className="mt-10 flex flex-wrap justify-center gap-2">
                            {destinations.links.map((link, index) => (
                                <Link
                                    key={index}
                                    href={link.url || '#'}
                                    preserveScroll
                                    className={`rounded-md px-3 py-1.5 text-sm ${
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
