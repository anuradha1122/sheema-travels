import PublicLayout from '@/Layouts/PublicLayout';
import ReviewsSection from '@/Components/Public/ReviewsSection';
import { Head, Link, usePage } from '@inertiajs/react';
import {
    Calendar,
    CalendarDays,
    ChevronRight,
    MapPin,
    Search,
    Tag,
    User,
    Users,
} from 'lucide-react';

function imageUrl(path) {
    return path ? `/storage/${path}` : '/images/package-placeholder.jpg';
}

function formatPrice(packageItem) {
    if (!packageItem?.starting_price) {
        return 'Contact for price';
    }

    return `${packageItem.currency || 'USD'} ${Number(packageItem.starting_price).toLocaleString()}`;
}

function formatDate(value) {
    if (!value) {
        return 'Travel Guide';
    }

    return new Date(value).toLocaleDateString();
}

function PackageCard({ packageItem }) {
    return (
        <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
            <Link href={route('public.tour-packages.show', packageItem.slug)}>
                <img
                    src={imageUrl(packageItem.cover_image || packageItem.banner_image)}
                    alt={packageItem.title}
                    className="h-44 w-full object-cover"
                />
            </Link>

            <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-wide text-teal-700">
                    {packageItem.category?.name || 'Tour Package'}
                </p>

                <h3 className="mt-2 line-clamp-2 font-bold text-teal-950">
                    <Link href={route('public.tour-packages.show', packageItem.slug)}>
                        {packageItem.title}
                    </Link>
                </h3>

                {packageItem.short_description && (
                    <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">
                        {packageItem.short_description}
                    </p>
                )}

                <div className="mt-4 flex items-center justify-between">
                    <p className="font-bold text-teal-800">
                        {formatPrice(packageItem)}
                    </p>

                    <Link
                        href={route('public.tour-packages.show', packageItem.slug)}
                        className="rounded-full bg-teal-800 p-3 text-white hover:bg-teal-700"
                    >
                        <ChevronRight className="h-4 w-4" />
                    </Link>
                </div>
            </div>
        </article>
    );
}

function BlogCard({ post }) {
    return (
        <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
            <Link href={route('public.blogs.show', post.slug)}>
                <img
                    src={imageUrl(post.featured_image)}
                    alt={post.title}
                    className="h-48 w-full object-cover"
                />
            </Link>

            <div className="p-5">
                <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wide text-slate-400">
                    {post.category && (
                        <span className="inline-flex items-center gap-1 text-teal-700">
                            <Tag className="h-3.5 w-3.5" />
                            {post.category}
                        </span>
                    )}

                    <span className="inline-flex items-center gap-1">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {formatDate(post.published_at)}
                    </span>
                </div>

                <h3 className="mt-3 line-clamp-2 text-lg font-black text-slate-900">
                    <Link href={route('public.blogs.show', post.slug)}>
                        {post.title}
                    </Link>
                </h3>

                {post.excerpt && (
                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
                        {post.excerpt}
                    </p>
                )}

                <div className="mt-5 flex items-center justify-between">
                    <p className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500">
                        <User className="h-4 w-4" />
                        {post.author_name || 'Friendly Tours'}
                    </p>

                    <Link
                        href={route('public.blogs.show', post.slug)}
                        className="inline-flex items-center gap-1 text-sm font-black text-teal-700 hover:text-teal-800"
                    >
                        Read
                        <ChevronRight className="h-4 w-4" />
                    </Link>
                </div>
            </div>
        </article>
    );
}

function HeroImage({ src, className = '' }) {
    return (
        <div
            className={`overflow-hidden bg-cover bg-center ${className}`}
            style={{
                backgroundImage: `url("${src}")`,
            }}
        />
    );
}

export default function Home({
    siteSettings,
    tourPackages = [],
    featuredBlogs = [],
    reviews = [],
}) {
    const { site = {}, siteSetting = {} } = usePage().props;
    const settings = siteSettings || siteSetting || site || {};

    const pageTitle = settings?.meta_title || 'Friendly Tours | Sri Lanka Tour Packages';
    const pageDescription =
        settings?.meta_description ||
        'Plan your Sri Lanka holiday with curated tour packages, destinations, offers and custom trips.';

    return (
        <PublicLayout>
            <Head>
                <title>{pageTitle}</title>
                <meta name="description" content={pageDescription} />
                {settings?.meta_keywords && (
                    <meta name="keywords" content={settings.meta_keywords} />
                )}
            </Head>

            <section className="relative overflow-hidden bg-gradient-to-br from-teal-50 via-white to-amber-50">
                <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-teal-200/30 blur-3xl" />
                <div className="absolute bottom-10 right-0 h-72 w-72 rounded-full bg-amber-200/30 blur-3xl" />

                <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-16 lg:grid-cols-[1fr_0.95fr] lg:px-8 lg:py-20">
                    <div>
                        <p className="mb-4 text-sm font-black uppercase tracking-[0.35em] text-amber-600">
                            Sri Lanka Tour Packages
                        </p>

                        <h1 className="max-w-2xl text-4xl font-black leading-tight text-teal-950 sm:text-5xl md:text-6xl">
                            Plan Your Dream Sri Lanka Holiday
                        </h1>

                        <p className="mt-4 text-xl font-medium italic text-amber-600 sm:text-2xl">
                            Authentic Journeys, Unforgettable Memories.
                        </p>

                        <p className="mt-6 max-w-xl text-base leading-8 text-slate-600">
                            From golden beaches to lush tea hills and ancient wonders,
                            we craft tailor-made holidays that showcase the very best
                            of Sri Lanka.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-4">
                            <a
                                href="#packages"
                                className="inline-flex items-center gap-2 rounded-xl bg-teal-800 px-6 py-4 text-sm font-bold text-white shadow-lg hover:bg-teal-700"
                            >
                                Explore Tours
                                <ChevronRight className="h-4 w-4" />
                            </a>

                            <Link
                                href={route('public.custom-trip-enquiries.create')}
                                className="inline-flex items-center gap-2 rounded-xl border border-teal-700 px-6 py-4 text-sm font-bold text-teal-800 hover:bg-teal-50"
                            >
                                Customise Your Trip
                            </Link>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-amber-300/40 blur-2xl" />
                        <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-teal-300/40 blur-2xl" />

                        <div className="relative overflow-hidden rounded-[2rem] bg-white p-4 shadow-2xl ring-1 ring-slate-100">
                            <img
                                src="https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=1400&auto=format&fit=crop"
                                alt="Sri Lanka holiday"
                                className="h-[390px] w-full rounded-[1.5rem] object-cover md:h-[430px] lg:h-[480px]"
                            />

                            <div className="absolute bottom-8 left-8 right-8 rounded-2xl bg-white/90 p-5 shadow-xl backdrop-blur">
                                <p className="text-xs font-black uppercase tracking-[0.25em] text-amber-600">
                                    Explore Sri Lanka
                                </p>

                                <h2 className="mt-2 text-2xl font-black text-teal-950">
                                    Beaches, culture, wildlife and hill country
                                </h2>

                                <p className="mt-2 text-sm font-semibold leading-6 text-slate-600">
                                    Custom-made journeys across the island with trusted local travel experts.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* <div
                    id="quote"
                    className="relative z-10 mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:px-8"
                >
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xl">
                        <div className="mb-4">
                            <h2 className="text-lg font-bold text-teal-950">
                                Plan Your Perfect Trip
                            </h2>
                            <p className="text-sm text-slate-500">
                                Tell us what you’re looking for and we’ll take care of the rest.
                            </p>
                        </div>

                        <div className="grid gap-4 md:grid-cols-5">
                            <div className="rounded-xl border border-slate-200 px-4 py-3">
                                <label className="text-xs font-semibold text-slate-500">
                                    Where to?
                                </label>
                                <div className="mt-2 flex items-center gap-2 text-sm text-slate-700">
                                    <MapPin className="h-4 w-4 text-slate-400" />
                                    Any Destination
                                </div>
                            </div>

                            <div className="rounded-xl border border-slate-200 px-4 py-3">
                                <label className="text-xs font-semibold text-slate-500">
                                    Check in
                                </label>
                                <div className="mt-2 flex items-center gap-2 text-sm text-slate-700">
                                    <Calendar className="h-4 w-4 text-slate-400" />
                                    Select date
                                </div>
                            </div>

                            <div className="rounded-xl border border-slate-200 px-4 py-3">
                                <label className="text-xs font-semibold text-slate-500">
                                    Check out
                                </label>
                                <div className="mt-2 flex items-center gap-2 text-sm text-slate-700">
                                    <Calendar className="h-4 w-4 text-slate-400" />
                                    Select date
                                </div>
                            </div>

                            <div className="rounded-xl border border-slate-200 px-4 py-3">
                                <label className="text-xs font-semibold text-slate-500">
                                    Travellers
                                </label>
                                <div className="mt-2 flex items-center gap-2 text-sm text-slate-700">
                                    <Users className="h-4 w-4 text-slate-400" />
                                    2 Adults
                                </div>
                            </div>

                            <Link
                                href={route('public.tour-packages.index')}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-800 px-5 py-4 text-sm font-bold text-white hover:bg-teal-700"
                            >
                                <Search className="h-4 w-4" />
                                Get a Quote
                            </Link>
                        </div>
                    </div>
                </div> */}
            </section>

            {/* <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="grid gap-6 rounded-2xl bg-amber-50 p-8 md:grid-cols-4">
                    <div>
                        <p className="text-3xl font-black text-teal-900">25,000+</p>
                        <p className="text-sm text-slate-600">Happy Travelers</p>
                    </div>

                    <div>
                        <p className="text-3xl font-black text-teal-900">100%</p>
                        <p className="text-sm text-slate-600">Custom Itineraries</p>
                    </div>

                    <div>
                        <p className="text-3xl font-black text-teal-900">150+</p>
                        <p className="text-sm text-slate-600">Local Experts</p>
                    </div>

                    <div>
                        <p className="text-3xl font-black text-teal-900">24/7</p>
                        <p className="text-sm text-slate-600">Travel Support</p>
                    </div>
                </div>
            </section> */}

            <section id="packages" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
                <div className="mb-8 flex items-end justify-between">
                    <div>
                        <p className="text-sm font-semibold italic text-amber-600">
                            Handpicked Journeys
                        </p>
                        <h2 className="text-3xl font-black text-teal-950">
                            Popular Tour Packages
                        </h2>
                    </div>

                    <Link
                        href={route('public.tour-packages.index')}
                        className="rounded-xl border border-teal-700 px-5 py-3 text-sm font-bold text-teal-800 hover:bg-teal-50"
                    >
                        View All Tours
                    </Link>
                </div>

                {tourPackages.length > 0 ? (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {tourPackages.map((packageItem) => (
                            <PackageCard
                                key={packageItem.id}
                                packageItem={packageItem}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 shadow-sm">
                        No tour packages found.
                    </div>
                )}
            </section>

            {featuredBlogs.length > 0 && (
                <section className="bg-slate-50 py-16">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mb-8 flex items-end justify-between gap-4">
                            <div>
                                <p className="text-sm font-semibold italic text-amber-600">
                                    Travel Inspiration
                                </p>
                                <h2 className="text-3xl font-black text-teal-950">
                                    Latest Travel Articles
                                </h2>
                                <p className="mt-2 text-sm text-slate-500">
                                    Sri Lanka travel guides, tips and destination stories.
                                </p>
                            </div>

                            <Link
                                href={route('public.blogs.index')}
                                className="rounded-xl border border-teal-700 px-5 py-3 text-sm font-bold text-teal-800 hover:bg-teal-50"
                            >
                                View Blog
                            </Link>
                        </div>

                        <div className="grid gap-6 md:grid-cols-3">
                            {featuredBlogs.map((post) => (
                                <BlogCard key={post.id} post={post} />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <ReviewsSection
                reviews={reviews}
                title="What Our Travelers Say"
                subtitle="Real experiences from travelers who explored Sri Lanka with Friendly Tours."
            />
        </PublicLayout>
    );
}
