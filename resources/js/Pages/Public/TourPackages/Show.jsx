import PublicLayout from '@/Layouts/PublicLayout';
import ReviewsSection from '@/Components/Public/ReviewsSection';
import BookingForm from '@/Components/Public/BookingForm';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import {
    BedDouble,
    CalendarDays,
    CheckCircle2,
    Clock,
    Info,
    MapPin,
    MessageCircle,
    Navigation,
    ShieldCheck,
    Sparkles,
    Tag,
    Utensils,
    XCircle,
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

function todayDate() {
    return new Date().toISOString().split('T')[0];
}

function InfoCard({ icon: Icon, label, value }) {
    if (!value && value !== 0) {
        return null;
    }

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3">
                <div className="rounded-xl bg-teal-50 p-3 text-teal-800">
                    <Icon className="h-5 w-5" />
                </div>

                <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
                        {label}
                    </p>
                    <p className="mt-1 font-black text-slate-900">
                        {value}
                    </p>
                </div>
            </div>
        </div>
    );
}

function SmallInfoRow({ icon: Icon, label, value }) {
    if (!value && value !== 0) {
        return null;
    }

    return (
        <div className="flex items-start gap-3 border-b border-slate-100 py-3 last:border-b-0">
            <div className="mt-0.5 rounded-xl bg-teal-50 p-2 text-teal-800">
                <Icon className="h-4 w-4" />
            </div>

            <div>
                <p className="text-xs font-black uppercase tracking-wide text-slate-400">
                    {label}
                </p>
                <p className="mt-1 text-sm font-bold leading-5 text-slate-800">
                    {value}
                </p>
            </div>
        </div>
    );
}

function DayGallery({ day }) {
    const images = (day.galleries || []).slice(0, 6);

    if (!images.length) {
        return null;
    }

    return (
        <div className="mt-8">
            <div className="mb-4 flex items-center justify-between gap-3">
                <h4 className="text-xl font-black text-slate-950">
                    {day.location_name || `Day ${day.day_number}`} Highlights
                </h4>

                <span className="rounded-full bg-white px-4 py-2 text-xs font-black text-slate-500 shadow-sm ring-1 ring-slate-200">
                    {images.length} Photo{images.length > 1 ? 's' : ''}
                </span>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {images.map((image) => (
                    <figure
                        key={image.id}
                        className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200"
                    >
                        <img
                            src={imageUrl(image.image)}
                            alt={image.caption || `${day.title} gallery`}
                            className="h-32 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-36"
                        />

                        {image.caption && (
                            <figcaption className="p-3 text-center text-xs font-semibold text-slate-500">
                                {image.caption}
                            </figcaption>
                        )}
                    </figure>
                ))}
            </div>
        </div>
    );
}

function ItemList({ title, icon: Icon, items = [], type = 'positive' }) {
    if (!items.length) {
        return null;
    }

    const iconClasses = {
        positive: 'text-teal-700 bg-teal-50',
        negative: 'text-red-700 bg-red-50',
        neutral: 'text-amber-700 bg-amber-50',
    };

    return (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
                <div className={`rounded-xl p-3 ${iconClasses[type]}`}>
                    <Icon className="h-5 w-5" />
                </div>
                <h2 className="text-xl font-black text-slate-900">
                    {title}
                </h2>
            </div>

            <div className="mt-5 space-y-4">
                {items.map((item) => (
                    <div key={item.id} className="rounded-2xl bg-slate-50 p-4">
                        <p className="font-bold text-slate-900">
                            {item.title}
                        </p>

                        {item.description && (
                            <p className="mt-1 text-sm leading-6 text-slate-600">
                                {item.description}
                            </p>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

function PackageCard({ packageItem }) {
    return (
        <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
            <img
                src={imageUrl(packageItem.cover_image || packageItem.banner_image)}
                alt={packageItem.title}
                className="h-44 w-full object-cover"
            />

            <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-wide text-teal-700">
                    {packageItem.category?.name || 'Tour Package'}
                </p>

                <h3 className="mt-2 line-clamp-2 text-lg font-black text-slate-900">
                    {packageItem.title}
                </h3>

                <p className="mt-3 text-sm font-bold text-slate-700">
                    {formatPrice(packageItem)}
                </p>

                <Link
                    href={route('public.tour-packages.show', packageItem.slug)}
                    className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-teal-800 px-4 py-3 text-sm font-bold text-white hover:bg-teal-700"
                >
                    View Package
                </Link>
            </div>
        </article>
    );
}

function QuoteForm({
    tourPackage,
    flash,
    data,
    setData,
    submitQuote,
    processing,
    errors,
}) {
    return (
        <section
            id="quote"
            className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl"
        >
            <h2 className="text-xl font-black text-slate-900">
                Request a Quote
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-600">
                Send your travel dates, group size and preferences. Our team will contact you with a custom quote.
            </p>

            {flash.success && (
                <div className="mt-4 rounded-2xl border border-teal-200 bg-teal-50 p-4 text-sm font-semibold text-teal-800">
                    {flash.success}
                </div>
            )}

            <div className="mt-5 rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
                    Package
                </p>
                <p className="mt-1 font-black text-slate-900">
                    {tourPackage.title}
                </p>

                <p className="mt-4 text-xs font-bold uppercase tracking-wide text-slate-400">
                    Starting From
                </p>
                <p className="mt-1 text-2xl font-black text-teal-800">
                    {formatPrice(tourPackage)}
                </p>
            </div>

            <form onSubmit={submitQuote} className="mt-5 space-y-4">
                <div>
                    <label className="mb-1 block text-sm font-bold text-slate-700">
                        Name *
                    </label>
                    <input
                        type="text"
                        required
                        value={data.customer_name}
                        onChange={(e) => setData('customer_name', e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100"
                        placeholder="Your name"
                    />
                    {errors.customer_name && (
                        <p className="mt-1 text-sm text-red-600">
                            {errors.customer_name}
                        </p>
                    )}
                </div>

                <div>
                    <label className="mb-1 block text-sm font-bold text-slate-700">
                        Email
                    </label>
                    <input
                        type="email"
                        value={data.customer_email}
                        onChange={(e) => setData('customer_email', e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100"
                        placeholder="you@example.com"
                    />
                    {errors.customer_email && (
                        <p className="mt-1 text-sm text-red-600">
                            {errors.customer_email}
                        </p>
                    )}
                </div>

                <div>
                    <label className="mb-1 block text-sm font-bold text-slate-700">
                        Phone / WhatsApp *
                    </label>
                    <input
                        type="text"
                        required
                        value={data.customer_phone}
                        onChange={(e) => setData('customer_phone', e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100"
                        placeholder="+94..."
                    />
                    {errors.customer_phone && (
                        <p className="mt-1 text-sm text-red-600">
                            {errors.customer_phone}
                        </p>
                    )}
                </div>

                <div>
                    <label className="mb-1 block text-sm font-bold text-slate-700">
                        Country
                    </label>
                    <input
                        type="text"
                        value={data.customer_country}
                        onChange={(e) => setData('customer_country', e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100"
                        placeholder="Country"
                    />
                    {errors.customer_country && (
                        <p className="mt-1 text-sm text-red-600">
                            {errors.customer_country}
                        </p>
                    )}
                </div>

                <div>
                    <label className="mb-1 block text-sm font-bold text-slate-700">
                        Travel Date
                    </label>
                    <input
                        type="date"
                        min={todayDate()}
                        value={data.travel_date}
                        onChange={(e) => setData('travel_date', e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100"
                    />
                    {errors.travel_date && (
                        <p className="mt-1 text-sm text-red-600">
                            {errors.travel_date}
                        </p>
                    )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="mb-1 block text-sm font-bold text-slate-700">
                            Adults *
                        </label>
                        <input
                            type="number"
                            required
                            min="1"
                            value={data.adults}
                            onChange={(e) => setData('adults', Number(e.target.value || 1))}
                            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100"
                        />
                        {errors.adults && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.adults}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-bold text-slate-700">
                            Children
                        </label>
                        <input
                            type="number"
                            min="0"
                            value={data.children}
                            onChange={(e) => setData('children', Number(e.target.value || 0))}
                            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100"
                        />
                        {errors.children && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.children}
                            </p>
                        )}
                    </div>
                </div>

                <div>
                    <label className="mb-1 block text-sm font-bold text-slate-700">
                        Message
                    </label>
                    <textarea
                        rows="4"
                        value={data.message}
                        onChange={(e) => setData('message', e.target.value)}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100"
                        placeholder="Tell us your travel requirements..."
                    />
                    {errors.message && (
                        <p className="mt-1 text-sm text-red-600">
                            {errors.message}
                        </p>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={processing}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-800 px-5 py-4 text-sm font-black text-white shadow-sm hover:bg-teal-700 disabled:opacity-50"
                >
                    <MessageCircle className="h-5 w-5" />
                    {processing ? 'Submitting...' : 'Submit Quote Request'}
                </button>
            </form>

            <Link
                href={route('public.tour-packages.index')}
                className="mt-3 inline-flex w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-4 text-sm font-black text-slate-700 hover:bg-slate-50"
            >
                View More Packages
            </Link>
        </section>
    );
}

function StickySummaryCard({ tourPackage }) {
    const firstDestination = tourPackage.destinations?.[0]?.name || 'Sri Lanka';

    return (
        <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl lg:sticky lg:top-28">
            <div className="grid grid-cols-2 gap-5 text-sm">
                <div>
                    <p className="text-xs font-bold text-slate-400">
                        Destination
                    </p>
                    <p className="mt-2 font-black text-slate-900">
                        {firstDestination}
                    </p>
                </div>

                <div>
                    <p className="text-xs font-bold text-slate-400">
                        Type of Tour
                    </p>
                    <p className="mt-2 font-black text-slate-900">
                        {tourPackage.tour_type || 'Tailor Made'}
                    </p>
                </div>

                <div>
                    <p className="text-xs font-bold text-slate-400">
                        Duration
                    </p>
                    <p className="mt-2 font-black text-slate-900">
                        {tourPackage.duration_days} Days {tourPackage.duration_nights} Nights
                    </p>
                </div>

                <div>
                    <p className="text-xs font-bold text-slate-400">
                        Difficulty
                    </p>
                    <p className="mt-2 font-black text-slate-900">
                        {tourPackage.difficulty_level || 'Easy'}
                    </p>
                </div>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-6">
                <p className="text-xs font-bold text-slate-400">
                    Starting at
                </p>

                <p className="mt-2 text-3xl font-black text-slate-950">
                    {formatPrice(tourPackage)}
                </p>

                <p className="mt-1 text-xs font-semibold text-slate-500">
                    Per Person
                </p>
            </div>

            <div className="mt-6 rounded-2xl bg-slate-50 p-4">
                <p className="font-black text-slate-900">
                    Hello! I’m your travel expert
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                    We are online and ready to help you customize this tour. Click below to request your quote.
                </p>
            </div>

            <div className="mt-5 space-y-3">
                <a
                    href="#quote"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-black text-white shadow-sm hover:bg-emerald-400"
                >
                    <MessageCircle className="h-4 w-4" />
                    Get a Quote
                </a>

                <a
                    href="#booking-form"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-black text-slate-800 hover:bg-slate-50"
                >
                    <CalendarDays className="h-4 w-4" />
                    Book This Tour
                </a>
            </div>

            <p className="mt-4 text-center text-xs font-semibold text-slate-400">
                Our reply time is almost instant.
            </p>
        </aside>
    );
}

function TourSummaryCard({ tourPackage, inclusions }) {
    const visibleInclusions = inclusions.slice(0, 6);
    const cityCount = tourPackage.destinations?.length || 0;

    return (
        <section className="rounded-3xl bg-blue-50/70 p-6 shadow-sm ring-1 ring-blue-100">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                <div>
                    <h2 className="text-2xl font-black text-slate-950">
                        Tour Summary
                    </h2>

                    {tourPackage.short_description && (
                        <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600">
                            {tourPackage.short_description}
                        </p>
                    )}
                </div>

                {tourPackage.themes?.length > 0 && (
                    <div className="shrink-0 rounded-full bg-white px-4 py-2 text-xs font-black text-slate-700 shadow-sm">
                        Suitable for: {tourPackage.themes.slice(0, 2).map((theme) => theme.name).join(', ')}
                    </div>
                )}
            </div>

            {visibleInclusions.length > 0 && (
                <div className="mt-6">
                    <h3 className="font-black text-slate-950">
                        Inclusion
                    </h3>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {visibleInclusions.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-center gap-2 text-sm font-semibold text-slate-600"
                            >
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                                {item.title}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {tourPackage.themes?.length > 0 && (
                <div className="mt-6">
                    <h3 className="font-black text-slate-950">
                        Tour Theme
                    </h3>

                    <div className="mt-4 flex flex-wrap gap-3">
                        {tourPackage.themes.map((theme) => (
                            <span
                                key={theme.id}
                                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-teal-800 shadow-sm"
                            >
                                <Sparkles className="h-4 w-4 text-emerald-500" />
                                {theme.name}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {cityCount > 0 && (
                <div className="mt-6">
                    <h3 className="font-black text-slate-950">
                        Number of Cities
                    </h3>

                    <div className="mt-3 flex flex-wrap items-center gap-3 text-sm font-semibold text-slate-600">
                        <span className="rounded-lg bg-slate-800 px-3 py-1 font-black text-white">
                            {cityCount}
                        </span>

                        <span>
                            {tourPackage.destinations.slice(0, 3).map((destination) => destination.name).join(', ')}
                            {cityCount > 3 ? '...' : ''}
                        </span>
                    </div>
                </div>
            )}
        </section>
    );
}

export default function Show({
    tourPackage,
    groupedItems = {},
    relatedPackages = [],
    reviews = [],
    activeOffers = [],
    roomPreferences = {},
    mealPlans = {},
    bookingOptions = {},
    seo = {},
}) {
    const { props } = usePage();
    const flash = props.flash || {};

    const inclusions = groupedItems.inclusions || [];
    const exclusions = groupedItems.exclusions || [];
    const conditions = groupedItems.conditions || [];

    const galleryImages = tourPackage.galleries || [];
    const heroImage = tourPackage.banner_image || tourPackage.cover_image;

    const { data, setData, post, processing, errors, reset } = useForm({
        tour_package_id: tourPackage.id,
        customer_name: '',
        customer_email: '',
        customer_phone: '',
        customer_country: '',
        travel_date: '',
        adults: 1,
        children: 0,
        message: '',
    });

    const submitQuote = (e) => {
        e.preventDefault();

        post(route('public.quote-requests.store'), {
            preserveScroll: true,
            onSuccess: () => {
                reset(
                    'customer_name',
                    'customer_email',
                    'customer_phone',
                    'customer_country',
                    'travel_date',
                    'adults',
                    'children',
                    'message'
                );
            },
        });
    };

    return (
        <PublicLayout>
            <Head>
                <title>{seo.title || tourPackage.title}</title>
                <meta
                    name="description"
                    content={
                        seo.description ||
                        tourPackage.short_description ||
                        'View Sri Lanka tour package details.'
                    }
                />
            </Head>

            <section className="bg-white">
                <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
                    <div className="text-xs font-bold text-slate-400">
                        <Link href={route('home')} className="hover:text-teal-700">
                            Home
                        </Link>
                        <span className="mx-2">›</span>
                        <Link href={route('public.tour-packages.index')} className="hover:text-teal-700">
                            Tours
                        </Link>
                        <span className="mx-2">›</span>
                        <span>{tourPackage.category?.name || 'Sri Lanka'}</span>
                    </div>

                    <div className="mt-5 grid gap-10 lg:grid-cols-[1fr_360px]">
                        <main>
                            <h1 className="text-3xl font-black tracking-tight text-slate-950 md:text-4xl">
                                <span className="text-teal-800">
                                    {tourPackage.category?.name || 'Sri Lanka'}
                                </span>{' '}
                                {tourPackage.duration_days} Days - {tourPackage.title}
                            </h1>

                            <div className="mt-6 overflow-hidden rounded-3xl bg-slate-100 shadow-sm ring-1 ring-slate-200">
                                <img
                                    src={imageUrl(heroImage)}
                                    alt={tourPackage.title}
                                    className="h-[260px] w-full object-cover sm:h-[360px] lg:h-[420px]"
                                />
                            </div>

                            {galleryImages.length > 0 && (
                                <div className="mt-4 flex justify-center gap-2">
                                    {[heroImage, ...galleryImages.map((image) => image.image)]
                                        .slice(0, 10)
                                        .map((image, index) => (
                                            <span
                                                key={`${image}-${index}`}
                                                className={`h-2 w-2 rounded-full ${
                                                    index === 0 ? 'bg-teal-700' : 'bg-slate-300'
                                                }`}
                                            />
                                        ))}
                                </div>
                            )}
                        </main>

                        <StickySummaryCard tourPackage={tourPackage} />
                    </div>

                    <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_360px]">
                        <main className="space-y-12">
                            <TourSummaryCard
                                tourPackage={tourPackage}
                                inclusions={inclusions}
                            />

                            {tourPackage.itineraries?.length > 0 && (
                                <section id="itinerary" className="scroll-mt-24">
                                    <div className="space-y-10">
                                        {tourPackage.itineraries.map((day) => (
                                            <article
                                                key={day.id}
                                                className="border-b border-slate-200 pb-10 last:border-b-0"
                                            >
                                                <div className="flex items-center justify-between gap-4">
                                                    <div className="flex items-center gap-3">
                                                        <span className="h-3 w-3 rounded-full bg-emerald-500" />

                                                        <p className="text-sm font-bold text-slate-500">
                                                            Day {String(day.day_number).padStart(2, '0')}
                                                        </p>

                                                        <h2 className="text-2xl font-black text-slate-950">
                                                            {day.location_name || day.title}
                                                        </h2>
                                                    </div>

                                                    <a
                                                        href="#booking-form"
                                                        className="hidden text-sm font-black text-teal-700 hover:text-teal-900 md:inline"
                                                    >
                                                        Book Now
                                                    </a>
                                                </div>

                                                {day.description && (
                                                    <p className="mt-5 max-w-4xl text-sm leading-7 text-slate-600">
                                                        {day.description}
                                                    </p>
                                                )}

                                                {day.image && (
                                                    <div className="mt-6 overflow-hidden rounded-3xl bg-slate-100 shadow-sm ring-1 ring-slate-200">
                                                        <img
                                                            src={imageUrl(day.image)}
                                                            alt={day.title}
                                                            className="h-56 w-full object-cover sm:h-72 lg:h-80"
                                                        />
                                                    </div>
                                                )}

                                                {day.activities?.length > 0 && (
                                                    <div className="mt-8">
                                                        <h3 className="text-xl font-black text-slate-950">
                                                            Day {String(day.day_number).padStart(2, '0')} Activities
                                                        </h3>

                                                        <div className="mt-4 rounded-3xl bg-slate-50 p-5">
                                                            <ul className="space-y-3">
                                                                {day.activities.map((activity, index) => (
                                                                    <li
                                                                        key={index}
                                                                        className="flex gap-3 text-sm leading-6 text-slate-600"
                                                                    >
                                                                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-slate-900" />
                                                                        <span>{activity}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    </div>
                                                )}

                                                {day.highlights?.length > 0 && (
                                                    <div className="mt-8">
                                                        <h3 className="text-xl font-black text-slate-950">
                                                            {day.location_name || day.title} Highlights
                                                        </h3>

                                                        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
                                                            {day.highlights.slice(0, 6).map((highlight, index) => (
                                                                <div
                                                                    key={index}
                                                                    className="rounded-2xl bg-slate-50 p-4 text-center"
                                                                >
                                                                    <Sparkles className="mx-auto h-5 w-5 text-amber-500" />
                                                                    <p className="mt-3 text-sm font-bold text-slate-600">
                                                                        {highlight}
                                                                    </p>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}

                                                <DayGallery day={day} />

                                                <div className="mt-8 rounded-3xl bg-slate-50 p-5">
                                                    <div className="grid gap-2 md:grid-cols-2">
                                                        <SmallInfoRow
                                                            icon={BedDouble}
                                                            label="Accommodation"
                                                            value={day.accommodation}
                                                        />
                                                        <SmallInfoRow
                                                            icon={Utensils}
                                                            label="Meal Plan"
                                                            value={day.meal_plan}
                                                        />
                                                        <SmallInfoRow
                                                            icon={Clock}
                                                            label="Travel Time"
                                                            value={day.travel_time}
                                                        />
                                                        <SmallInfoRow
                                                            icon={Navigation}
                                                            label="Transport"
                                                            value={day.transport_mode}
                                                        />
                                                    </div>
                                                </div>
                                            </article>
                                        ))}
                                    </div>
                                </section>
                            )}

                            <div className="grid gap-6 lg:grid-cols-3">
                                <ItemList
                                    title="Inclusions"
                                    icon={CheckCircle2}
                                    items={inclusions}
                                    type="positive"
                                />

                                <ItemList
                                    title="Exclusions"
                                    icon={XCircle}
                                    items={exclusions}
                                    type="negative"
                                />

                                <ItemList
                                    title="Conditions"
                                    icon={Info}
                                    items={conditions}
                                    type="neutral"
                                />
                            </div>

                            {galleryImages.length > 0 && (
                                <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                                    <h2 className="text-2xl font-black text-slate-900">
                                        Package Gallery
                                    </h2>

                                    <p className="mt-2 text-sm leading-6 text-slate-500">
                                        More photos from this tour package.
                                    </p>

                                    <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                                        {galleryImages.map((image) => (
                                            <figure
                                                key={image.id}
                                                className="group overflow-hidden rounded-2xl bg-slate-100"
                                            >
                                                <img
                                                    src={imageUrl(image.image)}
                                                    alt={image.caption || tourPackage.title}
                                                    className="h-36 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-44 lg:h-52"
                                                />

                                                {image.caption && (
                                                    <figcaption className="p-3 text-center text-xs font-bold text-slate-600 sm:text-sm">
                                                        {image.caption}
                                                    </figcaption>
                                                )}
                                            </figure>
                                        ))}
                                    </div>
                                </section>
                            )}
                        </main>

                        <aside className="space-y-6">
                            <QuoteForm
                                tourPackage={tourPackage}
                                flash={flash}
                                data={data}
                                setData={setData}
                                submitQuote={submitQuote}
                                processing={processing}
                                errors={errors}
                            />
                        </aside>
                    </div>

                    <section id="booking-form" className="mt-16 scroll-mt-24">
                        <div className="mb-8 text-center">
                            <p className="text-sm font-black uppercase tracking-[0.25em] text-amber-600">
                                Reservation
                            </p>

                            <h2 className="mt-3 text-4xl font-black text-slate-950">
                                Book This Tour
                            </h2>

                            <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-slate-600">
                                Select hotel comfort level, vehicle preference, travel dates and guest details.
                                This section is full-width so all package options are clearly visible.
                            </p>
                        </div>

                        <BookingForm
                            tourPackage={tourPackage}
                            offers={activeOffers}
                            roomPreferences={roomPreferences}
                            mealPlans={mealPlans}
                            bookingOptions={bookingOptions}
                        />
                    </section>

                    <ReviewsSection
                        reviews={reviews}
                        title="Traveler Reviews"
                        subtitle="See what travelers say about this tour experience."
                    />

                    {relatedPackages.length > 0 && (
                        <section className="mt-16">
                            <div className="flex items-end justify-between gap-4">
                                <div>
                                    <h2 className="text-3xl font-black text-slate-900">
                                        Related Packages
                                    </h2>
                                    <p className="mt-2 text-slate-500">
                                        More travel ideas from the same category.
                                    </p>
                                </div>

                                <Link
                                    href={route('public.tour-packages.index')}
                                    className="hidden rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 md:inline-flex"
                                >
                                    View All
                                </Link>
                            </div>

                            <div className="mt-8 grid gap-8 md:grid-cols-3">
                                {relatedPackages.map((packageItem) => (
                                    <PackageCard
                                        key={packageItem.id}
                                        packageItem={packageItem}
                                    />
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
