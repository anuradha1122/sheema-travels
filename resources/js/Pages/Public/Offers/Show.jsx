import PublicLayout from '@/Layouts/PublicLayout';
import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    CalendarDays,
    Copy,
    Gift,
    Package,
    Tag,
} from 'lucide-react';

export default function Show({ offer, relatedOffers }) {
    const imageUrl = (path) => (path ? `/storage/${path}` : null);

    const pageTitle = offer.meta_title || offer.title;
    const pageDescription = offer.meta_description || offer.short_description;

    const discountLabel = (item) => {
        if (item.discount_type === 'percentage' && item.discount_value) {
            return `${parseFloat(item.discount_value)}% OFF`;
        }

        if (item.discount_type === 'fixed' && item.discount_value) {
            return `Save ${parseFloat(item.discount_value).toLocaleString()}`;
        }

        return 'Special Offer';
    };

    const dateRange = (item) => {
        if (item.start_date && item.end_date) {
            return `${item.start_date} to ${item.end_date}`;
        }

        if (item.start_date) {
            return `From ${item.start_date}`;
        }

        if (item.end_date) {
            return `Until ${item.end_date}`;
        }

        return 'Limited time';
    };

    const copyPromoCode = async () => {
        if (!offer.promo_code || !navigator.clipboard) {
            return;
        }

        await navigator.clipboard.writeText(offer.promo_code);
    };

    return (
        <PublicLayout>
            <Head title={pageTitle}>
                {pageDescription && (
                    <meta name="description" content={pageDescription} />
                )}
            </Head>

            <section className="relative overflow-hidden bg-slate-950 py-28 text-white">
                {imageUrl(offer.banner_image || offer.featured_image) && (
                    <img
                        src={imageUrl(offer.banner_image || offer.featured_image)}
                        alt={offer.title}
                        className="absolute inset-0 h-full w-full object-cover opacity-35"
                    />
                )}

                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/30" />

                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-amber-500 px-4 py-2 text-sm font-bold text-white shadow">
                            <Gift className="h-4 w-4" />
                            {discountLabel(offer)}
                        </div>

                        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
                            {offer.title}
                        </h1>

                        {offer.short_description && (
                            <p className="mt-6 text-lg leading-8 text-slate-200">
                                {offer.short_description}
                            </p>
                        )}

                        <div className="mt-8 flex flex-wrap gap-4">
                            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/20">
                                <CalendarDays className="h-4 w-4 text-amber-300" />
                                {dateRange(offer)}
                            </div>

                            {offer.tour_package && (
                                <Link
                                    href={route(
                                        'public.tour-packages.show',
                                        offer.tour_package.slug
                                    )}
                                    className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/20 hover:bg-white/20"
                                >
                                    <Package className="h-4 w-4 text-amber-300" />
                                    {offer.tour_package.title}
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-white py-16">
                <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
                    <div className="lg:col-span-2">
                        <div className="prose prose-slate max-w-none">
                            <h2>Offer Details</h2>

                            {offer.description ? (
                                offer.description
                                    .split('\n')
                                    .filter(Boolean)
                                    .map((paragraph, index) => (
                                        <p key={index}>{paragraph}</p>
                                    ))
                            ) : (
                                <p>
                                    Contact us to learn more about this travel promotion.
                                </p>
                            )}
                        </div>
                    </div>

                    <aside className="lg:col-span-1">
                        <div className="sticky top-24 rounded-3xl bg-slate-50 p-6 shadow-sm ring-1 ring-slate-100">
                            <div className="rounded-2xl bg-white p-5 shadow-sm">
                                <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">
                                    Discount
                                </p>
                                <p className="mt-2 text-3xl font-black text-slate-900">
                                    {discountLabel(offer)}
                                </p>
                            </div>

                            {offer.promo_code && (
                                <div className="mt-5 rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50 p-5">
                                    <p className="text-sm font-semibold text-amber-700">
                                        Promo Code
                                    </p>

                                    <div className="mt-2 flex items-center justify-between gap-3">
                                        <p className="text-2xl font-black tracking-widest text-slate-900">
                                            {offer.promo_code}
                                        </p>

                                        <button
                                            type="button"
                                            onClick={copyPromoCode}
                                            className="rounded-xl bg-amber-600 p-2 text-white hover:bg-amber-700"
                                            title="Copy promo code"
                                        >
                                            <Copy className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            )}

                            <div className="mt-5 space-y-4 rounded-2xl bg-white p-5 shadow-sm">
                                <div className="flex items-start gap-3">
                                    <CalendarDays className="mt-0.5 h-5 w-5 text-amber-600" />
                                    <div>
                                        <p className="font-semibold text-slate-900">
                                            Valid Period
                                        </p>
                                        <p className="text-sm text-slate-500">
                                            {dateRange(offer)}
                                        </p>
                                    </div>
                                </div>

                                {offer.tour_package && (
                                    <div className="flex items-start gap-3">
                                        <Package className="mt-0.5 h-5 w-5 text-amber-600" />
                                        <div>
                                            <p className="font-semibold text-slate-900">
                                                Related Package
                                            </p>
                                            <Link
                                                href={route(
                                                    'public.tour-packages.show',
                                                    offer.tour_package.slug
                                                )}
                                                className="text-sm font-semibold text-amber-700 hover:text-amber-800"
                                            >
                                                {offer.tour_package.title}
                                            </Link>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {offer.tour_package ? (
                                <Link
                                    href={route(
                                        'public.tour-packages.show',
                                        offer.tour_package.slug
                                    )}
                                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-600 px-5 py-3 text-sm font-bold text-white shadow-lg hover:bg-amber-700"
                                >
                                    View Package
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            ) : (
                                <Link
                                    href={route('public.contact.index')}
                                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-600 px-5 py-3 text-sm font-bold text-white shadow-lg hover:bg-amber-700"
                                >
                                    Contact Us
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            )}
                        </div>
                    </aside>
                </div>
            </section>

            {relatedOffers.length > 0 && (
                <section className="bg-slate-50 py-16">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mb-10">
                            <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">
                                More Deals
                            </p>
                            <h2 className="mt-2 text-3xl font-bold text-slate-900">
                                Related Offers
                            </h2>
                        </div>

                        <div className="grid gap-8 md:grid-cols-3">
                            {relatedOffers.map((item) => (
                                <Link
                                    key={item.id}
                                    href={route('public.offers.show', item.slug)}
                                    className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-xl"
                                >
                                    <div className="relative h-52 overflow-hidden bg-slate-100">
                                        {imageUrl(item.featured_image) ? (
                                            <img
                                                src={imageUrl(item.featured_image)}
                                                alt={item.title}
                                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                            />
                                        ) : (
                                            <div className="flex h-full w-full items-center justify-center bg-amber-100">
                                                <Tag className="h-10 w-10 text-amber-600" />
                                            </div>
                                        )}

                                        <div className="absolute left-4 top-4 rounded-full bg-slate-950 px-4 py-2 text-sm font-bold text-white">
                                            {discountLabel(item)}
                                        </div>
                                    </div>

                                    <div className="p-6">
                                        <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-700">
                                            {item.title}
                                        </h3>

                                        <p className="mt-3 line-clamp-2 text-sm text-slate-600">
                                            {item.short_description}
                                        </p>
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
