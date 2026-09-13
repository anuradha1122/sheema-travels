import PublicLayout from '@/Layouts/PublicLayout';
import { Head, Link } from '@inertiajs/react';
import {
    Building2,
    Clock,
    ExternalLink,
    Mail,
    MapPin,
    Phone,
    Star,
} from 'lucide-react';

function imageUrl(path) {
    return path ? `/storage/${path}` : '/images/package-placeholder.jpg';
}

function InfoBox({ icon: Icon, label, value }) {
    if (!value) {
        return null;
    }

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
                <div className="rounded-xl bg-teal-50 p-3 text-teal-800">
                    <Icon className="h-5 w-5" />
                </div>
                <div>
                    <p className="text-xs font-black uppercase tracking-wide text-slate-400">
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

function RelatedHotelCard({ hotel, accommodationTypes, priceRanges }) {
    return (
        <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <img
                src={imageUrl(hotel.featured_image)}
                alt={hotel.name}
                className="h-44 w-full object-cover"
            />

            <div className="p-5">
                <p className="text-xs font-black uppercase tracking-wide text-teal-700">
                    {accommodationTypes[hotel.accommodation_type] || hotel.accommodation_type}
                </p>

                <h3 className="mt-2 text-lg font-black text-slate-900">
                    {hotel.name}
                </h3>

                <p className="mt-2 text-sm font-semibold text-slate-500">
                    {priceRanges[hotel.price_range] || hotel.price_range}
                </p>

                <Link
                    href={route('public.hotels.show', hotel.slug)}
                    className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-teal-800 px-4 py-3 text-sm font-black text-white hover:bg-teal-700"
                >
                    View Hotel
                </Link>
            </div>
        </article>
    );
}

export default function Show({
    hotel,
    relatedHotels = [],
    accommodationTypes,
    priceRanges,
    seo,
}) {
    const galleryImages = hotel.gallery_images || [];
    const location = [hotel.city, hotel.district, hotel.province].filter(Boolean).join(', ');

    return (
        <PublicLayout>
            <Head>
                <title>{seo?.title || hotel.name}</title>
                <meta
                    name="description"
                    content={seo?.description || hotel.short_description || 'View accommodation details.'}
                />
            </Head>

            <section className="relative min-h-[520px] overflow-hidden bg-slate-950">
                <div className="absolute inset-0">
                    <img
                        src={imageUrl(hotel.featured_image)}
                        alt={hotel.name}
                        className="h-full w-full object-cover opacity-55"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/20" />
                    <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-50 to-transparent" />
                </div>

                <div className="relative mx-auto flex min-h-[520px] max-w-7xl items-end px-4 pb-20 pt-32 sm:px-6 lg:px-8">
                    <div className="max-w-4xl">
                        <div className="flex flex-wrap gap-2">
                            <span className="rounded-full bg-white/15 px-4 py-2 text-sm font-black text-white ring-1 ring-white/20 backdrop-blur">
                                {accommodationTypes[hotel.accommodation_type] || hotel.accommodation_type}
                            </span>

                            <span className="rounded-full bg-amber-500 px-4 py-2 text-sm font-black text-slate-950">
                                {priceRanges[hotel.price_range] || hotel.price_range}
                            </span>

                            {hotel.is_preferred_partner && (
                                <span className="rounded-full bg-teal-500/20 px-4 py-2 text-sm font-black text-teal-100 ring-1 ring-teal-300/20 backdrop-blur">
                                    Preferred Partner
                                </span>
                            )}
                        </div>

                        <h1 className="mt-6 text-4xl font-black tracking-tight text-white md:text-6xl">
                            {hotel.name}
                        </h1>

                        {location && (
                            <p className="mt-4 flex items-center gap-2 text-lg font-semibold text-slate-100">
                                <MapPin className="h-5 w-5 text-amber-400" />
                                {location}
                            </p>
                        )}

                        {hotel.star_rating && (
                            <div className="mt-5 flex items-center gap-1 text-amber-400">
                                {Array.from({ length: hotel.star_rating }).map((_, index) => (
                                    <Star key={index} className="h-5 w-5 fill-current" />
                                ))}
                            </div>
                        )}

                        {hotel.short_description && (
                            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-100">
                                {hotel.short_description}
                            </p>
                        )}
                    </div>
                </div>
            </section>

            <section className="bg-slate-50 pb-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="-mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        <InfoBox
                            icon={Building2}
                            label="Type"
                            value={accommodationTypes[hotel.accommodation_type] || hotel.accommodation_type}
                        />

                        <InfoBox
                            icon={Star}
                            label="Rating"
                            value={hotel.star_rating ? `${hotel.star_rating} Star` : null}
                        />

                        <InfoBox
                            icon={Clock}
                            label="Check-in"
                            value={hotel.check_in_time}
                        />

                        <InfoBox
                            icon={Clock}
                            label="Check-out"
                            value={hotel.check_out_time}
                        />
                    </div>

                    <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_360px]">
                        <main className="space-y-10">
                            {hotel.description && (
                                <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                                    <h2 className="text-2xl font-black text-slate-900">
                                        About This Stay
                                    </h2>

                                    <div className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-600">
                                        {hotel.description}
                                    </div>
                                </section>
                            )}

                            {hotel.amenities?.length > 0 && (
                                <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                                    <h2 className="text-2xl font-black text-slate-900">
                                        Amenities
                                    </h2>

                                    <div className="mt-5 flex flex-wrap gap-3">
                                        {hotel.amenities.map((amenity, index) => (
                                            <span
                                                key={index}
                                                className="rounded-full bg-teal-50 px-4 py-2 text-sm font-black text-teal-800"
                                            >
                                                {amenity}
                                            </span>
                                        ))}
                                    </div>
                                </section>
                            )}

                            {galleryImages.length > 0 && (
                                <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                                    <h2 className="text-2xl font-black text-slate-900">
                                        Gallery
                                    </h2>

                                    <div className="mt-6 grid gap-4 md:grid-cols-2">
                                        {galleryImages.map((image, index) => (
                                            <img
                                                key={index}
                                                src={`/storage/${image}`}
                                                alt={`${hotel.name} gallery ${index + 1}`}
                                                className="h-64 w-full rounded-2xl object-cover"
                                            />
                                        ))}
                                    </div>
                                </section>
                            )}

                            {(hotel.latitude && hotel.longitude) && (
                                <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                                    <h2 className="text-2xl font-black text-slate-900">
                                        Location
                                    </h2>

                                    <div className="mt-4 rounded-2xl bg-slate-50 p-5 text-sm leading-7 text-slate-600">
                                        <p>
                                            Latitude: <strong>{hotel.latitude}</strong>
                                        </p>
                                        <p>
                                            Longitude: <strong>{hotel.longitude}</strong>
                                        </p>

                                        <a
                                            href={`https://www.google.com/maps?q=${hotel.latitude},${hotel.longitude}`}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-teal-800 px-4 py-3 text-sm font-black text-white hover:bg-teal-700"
                                        >
                                            <ExternalLink className="h-4 w-4" />
                                            Open in Google Maps
                                        </a>
                                    </div>
                                </section>
                            )}
                        </main>

                        <aside className="space-y-6">
                            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
                                <h2 className="text-xl font-black text-slate-900">
                                    Contact Details
                                </h2>

                                <div className="mt-5 space-y-3">
                                    {hotel.address && (
                                        <div className="flex gap-3 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
                                            <MapPin className="h-5 w-5 shrink-0 text-teal-700" />
                                            <span>{hotel.address}</span>
                                        </div>
                                    )}

                                    {hotel.contact_phone && (
                                        <a
                                            href={`tel:${hotel.contact_phone}`}
                                            className="flex gap-3 rounded-2xl bg-slate-50 p-4 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                                        >
                                            <Phone className="h-5 w-5 shrink-0 text-teal-700" />
                                            {hotel.contact_phone}
                                        </a>
                                    )}

                                    {hotel.contact_email && (
                                        <a
                                            href={`mailto:${hotel.contact_email}`}
                                            className="flex gap-3 rounded-2xl bg-slate-50 p-4 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                                        >
                                            <Mail className="h-5 w-5 shrink-0 text-teal-700" />
                                            {hotel.contact_email}
                                        </a>
                                    )}

                                    {hotel.website_url && (
                                        <a
                                            href={hotel.website_url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="flex gap-3 rounded-2xl bg-slate-50 p-4 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                                        >
                                            <ExternalLink className="h-5 w-5 shrink-0 text-teal-700" />
                                            Visit Website
                                        </a>
                                    )}
                                </div>

                                <Link
                                    href={route('public.custom-trip-enquiries.create')}
                                    className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-amber-600 px-5 py-4 text-sm font-black text-white hover:bg-amber-700"
                                >
                                    Plan a Custom Trip
                                </Link>
                            </div>
                        </aside>
                    </div>

                    {relatedHotels.length > 0 && (
                        <section className="mt-16">
                            <h2 className="text-3xl font-black text-slate-900">
                                Related Accommodation
                            </h2>

                            <div className="mt-8 grid gap-8 md:grid-cols-3">
                                {relatedHotels.map((relatedHotel) => (
                                    <RelatedHotelCard
                                        key={relatedHotel.uuid}
                                        hotel={relatedHotel}
                                        accommodationTypes={accommodationTypes}
                                        priceRanges={priceRanges}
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
