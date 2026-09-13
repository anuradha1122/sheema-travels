import PublicLayout from '@/Layouts/PublicLayout';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    Briefcase,
    CalendarDays,
    Car,
    Clock,
    Mail,
    MapPin,
    Phone,
    Send,
    Users,
    X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';

function imageUrl(path) {
    if (!path) {
        return null;
    }

    if (path.startsWith('http') || path.startsWith('/')) {
        return path;
    }

    return `/storage/${path}`;
}

function buildWhatsAppUrl(settings, vehicle, filters) {
    const rawNumber =
        settings.whatsapp ||
        settings.whatsapp_number ||
        settings.whatsapp_phone ||
        settings.phone ||
        '';

    const number = String(rawNumber).replace(/\D/g, '');

    if (!number) {
        return null;
    }

    const message = [
        'Hello, I need a rental vehicle quotation.',
        '',
        `Vehicle: ${vehicle.name}`,
        `Pickup: ${filters.pickup_location || '-'}`,
        `Dropoff: ${filters.dropoff_location || '-'}`,
        `Pickup Date: ${filters.pickup_date || '-'}`,
        `Pickup Time: ${filters.pickup_time || '-'}`,
        `Dropoff Date: ${filters.dropoff_date || '-'}`,
        `Dropoff Time: ${filters.dropoff_time || '-'}`,
    ].join('\n');

    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export default function Vehicles({ vehicles = [], filters = {}, seo = {} }) {
    const { site, siteSetting, flash } = usePage().props;
    const settings = siteSetting || site || {};

    const [selectedVehicle, setSelectedVehicle] = useState(null);

    const hasSearchData = Boolean(
        filters.pickup_location ||
        filters.dropoff_location ||
        filters.pickup_date ||
        filters.pickup_time
    );

    const goBack = () => {
        router.get(route('public.rentals.index'), {}, { preserveScroll: true });
    };

    return (
        <PublicLayout>
            <Head title={seo.title || 'Available Rental Vehicles'} />

            <section className="bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    {flash?.rental_quote_reference && (
                        <div className="mb-8 rounded-[2rem] border border-emerald-200 bg-emerald-50 p-6 shadow-sm">
                            <p className="text-sm font-black uppercase tracking-[0.2em] text-emerald-700">
                                Request Submitted
                            </p>

                            <h2 className="mt-2 text-2xl font-black text-slate-950">
                                Rental quote request submitted successfully.
                            </h2>

                            <p className="mt-2 text-sm font-semibold text-slate-600">
                                Reference:{' '}
                                <span className="font-black text-emerald-800">
                                    {flash.rental_quote_reference}
                                </span>
                            </p>
                        </div>
                    )}

                    <div className="mb-8 rounded-[2rem] border border-slate-100 bg-white p-6 shadow-sm md:p-8">
                        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                            <div>
                                <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-amber-700">
                                    <Car className="h-4 w-4" />
                                    Rental Service
                                </div>

                                <h1 className="mt-4 text-3xl font-black text-slate-950 md:text-4xl">
                                    Select Your Rental Vehicle
                                </h1>

                                {hasSearchData && (
                                    <div className="mt-4 grid gap-3 text-sm font-semibold text-slate-600 md:grid-cols-2">
                                        <SummaryItem
                                            icon={MapPin}
                                            label="Route"
                                            value={`${filters.pickup_location || 'Pickup'} → ${filters.dropoff_location || 'Dropoff'}`}
                                        />

                                        <SummaryItem
                                            icon={CalendarDays}
                                            label="Pickup"
                                            value={`${filters.pickup_date || '-'} • ${filters.pickup_time || '-'}`}
                                        />

                                        <SummaryItem
                                            icon={Clock}
                                            label="Dropoff"
                                            value={`${filters.dropoff_date || '-'} • ${filters.dropoff_time || '-'}`}
                                        />
                                    </div>
                                )}
                            </div>

                            <button
                                type="button"
                                onClick={goBack}
                                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-5 py-3 text-sm font-black text-slate-700 hover:bg-slate-50"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                Edit Search
                            </button>
                        </div>
                    </div>

                    {vehicles.length > 0 ? (
                        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                            {vehicles.map((vehicle) => (
                                <VehicleCard
                                    key={vehicle.id}
                                    vehicle={vehicle}
                                    filters={filters}
                                    settings={settings}
                                    onRequest={() => setSelectedVehicle(vehicle)}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-[2rem] border border-slate-100 bg-white p-10 text-center shadow-sm">
                            <h2 className="text-2xl font-black text-slate-950">
                                No vehicles available
                            </h2>

                            <p className="mt-3 text-sm font-semibold text-slate-500">
                                Please add rental vehicles from the database or admin panel later.
                            </p>
                        </div>
                    )}
                </div>
            </section>

            {selectedVehicle && (
                <QuoteModal
                    vehicle={selectedVehicle}
                    filters={filters}
                    onClose={() => setSelectedVehicle(null)}
                />
            )}
        </PublicLayout>
    );
}

function SummaryItem({ icon: Icon, label, value }) {
    return (
        <div className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4">
            <Icon className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
            <div>
                <p className="text-xs font-black uppercase tracking-wide text-slate-500">
                    {label}
                </p>
                <p className="mt-1 text-sm font-black text-slate-800">
                    {value}
                </p>
            </div>
        </div>
    );
}

function VehicleCard({ vehicle, filters, settings, onRequest }) {
    const whatsappUrl = useMemo(
        () => buildWhatsAppUrl(settings, vehicle, filters),
        [settings, vehicle, filters]
    );

    return (
        <article className="overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
            <div className="flex h-56 items-center justify-center bg-slate-100 p-5">
                {vehicle.image ? (
                    <img
                        src={imageUrl(vehicle.image)}
                        alt={vehicle.name}
                        className="max-h-48 w-full object-contain"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center rounded-2xl bg-white text-sm font-black text-slate-400">
                        No Vehicle Image
                    </div>
                )}
            </div>

            <div className="p-6">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-600">
                    {vehicle.vehicle_type || 'Rental Vehicle'}
                </p>

                <h2 className="mt-2 text-2xl font-black text-slate-950">
                    {vehicle.name}
                </h2>

                <p className="mt-3 text-sm font-medium leading-6 text-slate-500">
                    {vehicle.short_description || vehicle.description || 'Private comfortable vehicle with driver.'}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3">
                    <FeatureBox icon={Users} label="Passengers" value={vehicle.passenger_capacity || '-'} />
                    <FeatureBox icon={Briefcase} label="Luggage" value={vehicle.luggage_capacity || '-'} />
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <button
                        type="button"
                        onClick={onRequest}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-800 px-5 py-3 text-sm font-black text-white shadow-sm hover:bg-teal-700"
                    >
                        <Mail className="h-4 w-4" />
                        Request Quote
                    </button>

                    {whatsappUrl && (
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-black text-white shadow-sm hover:bg-emerald-400"
                        >
                            <FaWhatsapp className="h-4 w-4" />
                            WhatsApp
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
}

function FeatureBox({ icon: Icon, label, value }) {
    return (
        <div className="rounded-2xl bg-slate-50 p-4">
            <Icon className="h-5 w-5 text-teal-700" />
            <p className="mt-2 text-xs font-black uppercase tracking-wide text-slate-500">
                {label}
            </p>
            <p className="mt-1 text-lg font-black text-slate-950">
                {value}
            </p>
        </div>
    );
}

function QuoteModal({ vehicle, filters, onClose }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        rental_vehicle_id: vehicle.id,
        service_type: filters.service_type || 'Rental Service',

        pickup_location: filters.pickup_location || '',
        dropoff_location: filters.dropoff_location || '',
        pickup_date: filters.pickup_date || '',
        pickup_time: filters.pickup_time || '',
        dropoff_date: filters.dropoff_date || '',
        dropoff_time: filters.dropoff_time || '',

        customer_name: '',
        customer_email: '',
        country_code: '+94',
        customer_phone: '',
        special_request: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('public.rentals.quote-request.store'), {
            preserveScroll: true,
            onSuccess: () => {
                reset('customer_name', 'customer_email', 'customer_phone', 'special_request');
                onClose();
            },
        });
    };

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/80 px-4 py-8 backdrop-blur-sm">
            <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] bg-white shadow-2xl">
                <div className="flex items-start justify-between border-b border-slate-100 px-6 py-6">
                    <div>
                        <p className="text-xs font-black uppercase tracking-[0.22em] text-amber-600">
                            Rental Quote Request
                        </p>

                        <h2 className="mt-2 text-2xl font-black text-slate-950">
                            {vehicle.name}
                        </h2>

                        <p className="mt-2 text-sm font-semibold text-slate-500">
                            Enter your contact details. Admin can follow up with quotation.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <form onSubmit={submit} className="space-y-5 px-6 py-6">
                    {Object.keys(errors).length > 0 && (
                        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700">
                            Please fix the highlighted errors.
                        </div>
                    )}

                    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                        <p className="text-xs font-black uppercase tracking-wide text-slate-500">
                            Selected Rental Plan
                        </p>

                        <div className="mt-3 space-y-2 text-sm font-semibold text-slate-700">
                            <p>
                                <strong>Route:</strong> {data.pickup_location || '-'} → {data.dropoff_location || '-'}
                            </p>
                            <p>
                                <strong>Pickup:</strong> {data.pickup_date || '-'} • {data.pickup_time || '-'}
                            </p>
                            <p>
                                <strong>Dropoff:</strong> {data.dropoff_date || '-'} • {data.dropoff_time || '-'}
                            </p>
                        </div>
                    </div>

                    <Input
                        icon={Users}
                        label="Your Name"
                        value={data.customer_name}
                        onChange={(value) => setData('customer_name', value)}
                        error={errors.customer_name}
                    />

                    <Input
                        icon={Mail}
                        label="Email"
                        type="email"
                        value={data.customer_email}
                        onChange={(value) => setData('customer_email', value)}
                        error={errors.customer_email}
                    />

                    <div>
                        <label className="mb-2 flex items-center gap-2 text-sm font-black text-slate-700">
                            <Phone className="h-4 w-4 text-teal-700" />
                            Phone
                        </label>

                        <div className="grid grid-cols-[110px_1fr] gap-3">
                            <input
                                type="text"
                                value={data.country_code}
                                onChange={(e) => setData('country_code', e.target.value)}
                                className="rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                            />

                            <input
                                type="text"
                                value={data.customer_phone}
                                onChange={(e) => setData('customer_phone', e.target.value)}
                                placeholder="Phone number"
                                className="rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                            />
                        </div>

                        {(errors.country_code || errors.customer_phone) && (
                            <p className="mt-1 text-sm font-semibold text-red-600">
                                {errors.country_code || errors.customer_phone}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-black text-slate-700">
                            Special Request
                        </label>

                        <textarea
                            rows="5"
                            value={data.special_request}
                            onChange={(e) => setData('special_request', e.target.value)}
                            placeholder="Any special requirements?"
                            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                        />

                        {errors.special_request && (
                            <p className="mt-1 text-sm font-semibold text-red-600">
                                {errors.special_request}
                            </p>
                        )}
                    </div>

                    <div className="flex flex-wrap justify-end gap-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-full border border-slate-200 px-6 py-3 text-sm font-black text-slate-700 hover:bg-slate-50"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex items-center gap-2 rounded-full bg-teal-800 px-6 py-3 text-sm font-black text-white hover:bg-teal-700 disabled:opacity-60"
                        >
                            <Send className="h-4 w-4" />
                            {processing ? 'Submitting...' : 'Submit Request'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

function Input({ icon: Icon, label, value, onChange, error, type = 'text' }) {
    return (
        <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-black text-slate-700">
                <Icon className="h-4 w-4 text-teal-700" />
                {label}
            </label>

            <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
            />

            {error && (
                <p className="mt-1 text-sm font-semibold text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}
