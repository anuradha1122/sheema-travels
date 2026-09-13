import PublicLayout from '@/Layouts/PublicLayout';
import { Head, Link } from '@inertiajs/react';
import { CalendarDays, Gift, Package, Tag } from 'lucide-react';

export default function Index({ offers, featuredOffers }) {
    const imageUrl = (path) => (path ? `/storage/${path}` : null);

    const discountLabel = (offer) => {
        if (offer.discount_type === 'percentage' && offer.discount_value) {
            return `${parseFloat(offer.discount_value)}% OFF`;
        }

        if (offer.discount_type === 'fixed' && offer.discount_value) {
            return `Save ${parseFloat(offer.discount_value).toLocaleString()}`;
        }

        return 'Special Offer';
    };

    const dateRange = (offer) => {
        if (offer.start_date && offer.end_date) {
            return `${offer.start_date} to ${offer.end_date}`;
        }

        if (offer.start_date) {
            return `From ${offer.start_date}`;
        }

        if (offer.end_date) {
            return `Until ${offer.end_date}`;
        }

        return 'Limited time';
    };

    return (
        <PublicLayout>
            <Head title="Offers & Promotions" />

            <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-600/30 via-slate-950 to-emerald-900/30" />

                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-amber-200 ring-1 ring-white/20">
                            <Gift className="h-4 w-4" />
                            Friendly Tours Deals
                        </div>

                        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
                            Offers & Promotions
                        </h1>

                        <p className="mt-6 text-lg leading-8 text-slate-200">
                            Discover seasonal discounts, featured travel deals, and special
                            promotions for your next Sri Lankan escape.
                        </p>
                    </div>
                </div>
            </section>

            {featuredOffers.length > 0 && (
                <section className="bg-white py-16">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mb-10 flex items-end justify-between gap-6">
                            <div>
                                <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">
                                    Featured Deals
                                </p>
                                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                                    Handpicked Promotions
                                </h2>
                            </div>
                        </div>

                        <div className="grid gap-8 md:grid-cols-3">
                            {featuredOffers.map((offer) => (
                                <Link
                                    key={offer.id}
                                    href={route('public.offers.show', offer.slug)}
                                    className="group overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-xl"
                                >
                                    <div className="relative h-60 overflow-hidden bg-slate-100">
                                        {imageUrl(offer.featured_image) ? (
                                            <img
                                                src={imageUrl(offer.featured_image)}
                                                alt={offer.title}
                                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                            />
                                        ) : (
                                            <div className="flex h-full w-full items-center justify-center bg-amber-100">
                                                <Gift className="h-12 w-12 text-amber-600" />
                                            </div>
                                        )}

                                        <div className="absolute left-4 top-4 rounded-full bg-amber-500 px-4 py-2 text-sm font-bold text-white shadow">
                                            {discountLabel(offer)}
                                        </div>
                                    </div>

                                    <div className="p-6">
                                        <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-700">
                                            {offer.title}
                                        </h3>

                                        <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
                                            {offer.short_description}
                                        </p>

                                        <div className="mt-5 space-y-2 text-sm text-slate-500">
                                            <div className="flex items-center gap-2">
                                                <CalendarDays className="h-4 w-4 text-amber-600" />
                                                {dateRange(offer)}
                                            </div>

                                            {offer.tour_package && (
                                                <div className="flex items-center gap-2">
                                                    <Package className="h-4 w-4 text-amber-600" />
                                                    {offer.tour_package.title}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <section className="bg-slate-50 py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mb-10">
                        <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">
                            All Offers
                        </p>
                        <h2 className="mt-2 text-3xl font-bold text-slate-900">
                            Current Travel Deals
                        </h2>
                    </div>

                    {offers.data.length > 0 ? (
                        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {offers.data.map((offer) => (
                                <Link
                                    key={offer.id}
                                    href={route('public.offers.show', offer.slug)}
                                    className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-xl"
                                >
                                    <div className="relative h-56 overflow-hidden bg-slate-100">
                                        {imageUrl(offer.featured_image) ? (
                                            <img
                                                src={imageUrl(offer.featured_image)}
                                                alt={offer.title}
                                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                            />
                                        ) : (
                                            <div className="flex h-full w-full items-center justify-center bg-amber-100">
                                                <Tag className="h-10 w-10 text-amber-600" />
                                            </div>
                                        )}

                                        <div className="absolute left-4 top-4 rounded-full bg-slate-950 px-4 py-2 text-sm font-bold text-white shadow">
                                            {discountLabel(offer)}
                                        </div>
                                    </div>

                                    <div className="p-6">
                                        <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-700">
                                            {offer.title}
                                        </h3>

                                        <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
                                            {offer.short_description}
                                        </p>

                                        {offer.promo_code && (
                                            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-700">
                                                <Tag className="h-4 w-4" />
                                                Code: {offer.promo_code}
                                            </div>
                                        )}

                                        <div className="mt-5 flex items-center gap-2 text-sm text-slate-500">
                                            <CalendarDays className="h-4 w-4 text-amber-600" />
                                            {dateRange(offer)}
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-3xl bg-white p-12 text-center shadow-sm ring-1 ring-slate-100">
                            <Gift className="mx-auto h-12 w-12 text-slate-300" />
                            <h3 className="mt-4 text-xl font-bold text-slate-900">
                                No active offers right now
                            </h3>
                            <p className="mt-2 text-slate-500">
                                Check again soon for new seasonal promotions.
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
