import PublicLayout from '@/Layouts/PublicLayout';
import { Head, Link, router } from '@inertiajs/react';
import {
    CalendarDays,
    Car,
    Clock,
    MapPin,
    Search,
    ShieldCheck,
    Sparkles,
    Users,
} from 'lucide-react';
import { useState } from 'react';

const today = new Date().toISOString().split('T')[0];

function imageUrl(path) {
    if (!path) {
        return null;
    }

    if (path.startsWith('http') || path.startsWith('/')) {
        return path;
    }

    return `/storage/${path}`;
}

export default function Index({ featuredVehicles = [], seo = {} }) {
    const [data, setData] = useState({
        service_type: 'Rental Service',
        pickup_location: '',
        dropoff_location: '',
        pickup_date: '',
        pickup_time: '',
        dropoff_date: '',
        dropoff_time: '',
    });

    const updateField = (field, value) => {
        setData((current) => ({
            ...current,
            [field]: value,
        }));
    };

    const clearForm = () => {
        setData({
            service_type: 'Rental Service',
            pickup_location: '',
            dropoff_location: '',
            pickup_date: '',
            pickup_time: '',
            dropoff_date: '',
            dropoff_time: '',
        });
    };

    const submit = (e) => {
        e.preventDefault();

        if (
            !data.pickup_location ||
            !data.dropoff_location ||
            !data.pickup_date ||
            !data.pickup_time
        ) {
            alert('Please fill pickup location, dropoff location, pickup date and pickup time.');
            return;
        }

        const query = {
            service_type: data.service_type,
            pickup_location: data.pickup_location,
            dropoff_location: data.dropoff_location,
            pickup_date: data.pickup_date,
            pickup_time: data.pickup_time,
            dropoff_date: data.dropoff_date,
            dropoff_time: data.dropoff_time,
        };

        router.get(route('public.rentals.vehicles'), query, {
            preserveScroll: true,
        });
    };

    return (
        <PublicLayout>
            <Head title={seo.title || 'Rental Services'} />

            <section className="relative overflow-hidden bg-slate-950">
                <div className="absolute inset-0">
                    <img
                        src="/images/public/service-rental.png"
                        alt="Rental services in Sri Lanka"
                        className="h-full w-full object-cover opacity-35"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-teal-950/50" />
                </div>

                <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_440px] lg:px-8 lg:py-24">
                    <div className="flex flex-col justify-center">
                        <div className="inline-flex w-fit items-center gap-2 rounded-full bg-amber-400 px-4 py-2 text-xs font-black uppercase tracking-[0.25em] text-slate-950">
                            <Car className="h-4 w-4" />
                            Private Vehicle Rentals
                        </div>

                        <h1 className="mt-6 max-w-4xl text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
                            Rental Services With Driver in Sri Lanka
                        </h1>

                        <p className="mt-5 max-w-2xl text-base font-medium leading-8 text-slate-200">
                            Choose comfortable private vehicles for airport transfers, daily rentals,
                            family tours, business travel and custom trips across Sri Lanka.
                        </p>

                        <div className="mt-8 grid max-w-2xl gap-4 sm:grid-cols-3">
                            <Feature icon={ShieldCheck} title="Private Driver" />
                            <Feature icon={Users} title="Family Friendly" />
                            <Feature icon={Sparkles} title="Flexible Routes" />
                        </div>
                    </div>

                    <form
                        onSubmit={submit}
                        className="rounded-[2rem] border border-white/10 bg-white p-5 shadow-2xl sm:p-6"
                    >
                        <div>
                            <p className="text-xs font-black uppercase tracking-[0.25em] text-amber-600">
                                Search Vehicles
                            </p>

                            <h2 className="mt-2 text-2xl font-black text-slate-950">
                                Tell Us Your Rental Plan
                            </h2>

                            <p className="mt-2 text-sm font-medium leading-6 text-slate-500">
                                Add pickup and dropoff details. Customer details are collected after vehicle selection.
                            </p>
                        </div>

                        <div className="mt-6 space-y-4">
                            <Field
                                icon={MapPin}
                                label="Pickup Location"
                                value={data.pickup_location}
                                onChange={(value) => updateField('pickup_location', value)}
                                placeholder="Colombo Airport / Hotel / City"
                                required
                            />

                            <Field
                                icon={MapPin}
                                label="Dropoff Location"
                                value={data.dropoff_location}
                                onChange={(value) => updateField('dropoff_location', value)}
                                placeholder="Kandy / Galle / Ella / Any destination"
                                required
                            />

                            <div className="grid gap-4 sm:grid-cols-2">
                                <Field
                                    icon={CalendarDays}
                                    label="Pickup Date"
                                    type="date"
                                    min={today}
                                    value={data.pickup_date}
                                    onChange={(value) => updateField('pickup_date', value)}
                                    required
                                />

                                <Field
                                    icon={Clock}
                                    label="Pickup Time"
                                    type="time"
                                    value={data.pickup_time}
                                    onChange={(value) => updateField('pickup_time', value)}
                                    required
                                />
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <Field
                                    icon={CalendarDays}
                                    label="Dropoff Date"
                                    type="date"
                                    min={data.pickup_date || today}
                                    value={data.dropoff_date}
                                    onChange={(value) => updateField('dropoff_date', value)}
                                />

                                <Field
                                    icon={Clock}
                                    label="Dropoff Time"
                                    type="time"
                                    value={data.dropoff_time}
                                    onChange={(value) => updateField('dropoff_time', value)}
                                />
                            </div>
                        </div>

                        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                            <button
                                type="button"
                                onClick={clearForm}
                                className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-black text-slate-700 hover:bg-slate-50"
                            >
                                Clear
                            </button>

                            <button
                                type="submit"
                                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-teal-800 px-5 py-3 text-sm font-black text-white shadow-sm hover:bg-teal-700"
                            >
                                <Search className="h-4 w-4" />
                                Search Vehicles
                            </button>
                        </div>
                    </form>
                </div>
            </section>

            <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <p className="text-xs font-black uppercase tracking-[0.25em] text-amber-600">
                                Popular Vehicles
                            </p>

                            <h2 className="mt-2 text-3xl font-black text-slate-950">
                                Choose Your Rental Vehicle
                            </h2>
                        </div>

                        <Link
                            href={route('public.rentals.vehicles')}
                            className="rounded-full border border-teal-700 px-5 py-3 text-sm font-black text-teal-800 hover:bg-teal-50"
                        >
                            View All Vehicles
                        </Link>
                    </div>

                    {featuredVehicles.length > 0 ? (
                        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                            {featuredVehicles.map((vehicle) => (
                                <VehiclePreviewCard key={vehicle.id} vehicle={vehicle} />
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-[2rem] border border-slate-200 bg-white p-10 text-center shadow-sm">
                            <h3 className="text-xl font-black text-slate-950">
                                Rental vehicles coming soon
                            </h3>
                            <p className="mt-2 text-sm font-semibold text-slate-500">
                                Add rental vehicles from seeder or admin panel later.
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}

function Feature({ icon: Icon, title }) {
    return (
        <div className="rounded-2xl border border-white/10 bg-white/10 p-4 text-white backdrop-blur">
            <Icon className="h-6 w-6 text-amber-300" />
            <p className="mt-3 text-sm font-black">{title}</p>
        </div>
    );
}

function Field({
    icon: Icon,
    label,
    value,
    onChange,
    type = 'text',
    placeholder = '',
    required = false,
    min = undefined,
}) {
    return (
        <label className="block">
            <span className="mb-2 flex items-center gap-2 text-sm font-black text-slate-700">
                <Icon className="h-4 w-4 text-teal-700" />
                {label}
                {required && <span className="text-red-500">*</span>}
            </span>

            <input
                type={type}
                value={value}
                min={min}
                required={required}
                placeholder={placeholder}
                onChange={(e) => onChange(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-800 shadow-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
            />
        </label>
    );
}

function VehiclePreviewCard({ vehicle }) {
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

                <h3 className="mt-2 text-xl font-black text-slate-950">
                    {vehicle.name}
                </h3>

                <p className="mt-3 line-clamp-2 text-sm font-medium leading-6 text-slate-500">
                    {vehicle.short_description || 'Comfortable private rental vehicle with driver.'}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                    <InfoBox label="Passengers" value={vehicle.passenger_capacity || '-'} />
                    <InfoBox label="Luggage" value={vehicle.luggage_capacity || '-'} />
                </div>
            </div>
        </article>
    );
}

function InfoBox({ label, value }) {
    return (
        <div className="rounded-2xl bg-slate-50 px-4 py-3">
            <p className="text-xs font-black uppercase tracking-wide text-slate-500">
                {label}
            </p>
            <p className="mt-1 text-lg font-black text-teal-900">
                {value}
            </p>
        </div>
    );
}
