import PublicLayout from '@/Layouts/PublicLayout';
import { Head, useForm } from '@inertiajs/react';
import {
    CalendarDays,
    CheckCircle,
    Compass,
    Mail,
    MapPin,
    Phone,
    Send,
    User,
    Users,
} from 'lucide-react';

export default function Create({
    destinations = [],
    travelStyleOptions = {},
    accommodationTypeOptions = {},
    budgetRangeOptions = {},
}) {
    const { data, setData, post, processing, errors, reset, recentlySuccessful } = useForm({
        customer_name: '',
        email: '',
        phone: '',
        country: '',
        preferred_destinations: [],
        travel_start_date: '',
        travel_end_date: '',
        adults: 1,
        children: 0,
        budget_range: '',
        accommodation_type: '',
        travel_style: '',
        message: '',
    });

    const toggleDestination = (destinationName) => {
        const selected = data.preferred_destinations || [];

        if (selected.includes(destinationName)) {
            setData(
                'preferred_destinations',
                selected.filter((item) => item !== destinationName)
            );
            return;
        }

        setData('preferred_destinations', [...selected, destinationName]);
    };

    const submit = (e) => {
        e.preventDefault();

        post(route('public.custom-trip-enquiries.store'), {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    return (
        <PublicLayout>
            <Head title="Plan a Custom Trip" />

            <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-600/30 via-slate-950 to-emerald-900/40" />

                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-amber-200 ring-1 ring-white/20">
                            <Compass className="h-4 w-4" />
                            Custom Sri Lanka Tours
                        </div>

                        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
                            Plan Your Custom Trip
                        </h1>

                        <p className="mt-6 text-lg leading-8 text-slate-200">
                            Tell us your travel dates, preferred destinations, budget,
                            style, and special requirements. Our team will prepare a
                            personalized Sri Lanka travel plan.
                        </p>
                    </div>
                </div>
            </section>

            <section className="bg-slate-50 py-16">
                <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
                    <div className="lg:col-span-2">
                        <form
                            onSubmit={submit}
                            className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100 sm:p-8"
                        >
                            {recentlySuccessful && (
                                <div className="mb-6 flex items-start gap-3 rounded-2xl bg-green-50 p-4 text-green-800">
                                    <CheckCircle className="mt-0.5 h-5 w-5" />
                                    <div>
                                        <p className="font-semibold">
                                            Enquiry submitted successfully.
                                        </p>
                                        <p className="text-sm">
                                            Our travel team will contact you soon.
                                        </p>
                                    </div>
                                </div>
                            )}

                            <div className="mb-8">
                                <h2 className="text-2xl font-bold text-slate-900">
                                    Traveller Details
                                </h2>
                                <p className="mt-2 text-sm text-slate-500">
                                    Basic contact information so we can reply with your
                                    custom itinerary.
                                </p>
                            </div>

                            <div className="grid gap-5 md:grid-cols-2">
                                <Field
                                    label="Customer Name"
                                    error={errors.customer_name}
                                    icon={User}
                                >
                                    <input
                                        type="text"
                                        value={data.customer_name}
                                        onChange={(e) =>
                                            setData('customer_name', e.target.value)
                                        }
                                        className="w-full rounded-2xl border-slate-300 pl-11 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                        placeholder="Your name"
                                    />
                                </Field>

                                <Field label="Email" error={errors.email} icon={Mail}>
                                    <input
                                        type="email"
                                        value={data.email}
                                        onChange={(e) =>
                                            setData('email', e.target.value)
                                        }
                                        className="w-full rounded-2xl border-slate-300 pl-11 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                        placeholder="you@example.com"
                                    />
                                </Field>

                                <Field label="Phone" error={errors.phone} icon={Phone}>
                                    <input
                                        type="text"
                                        value={data.phone}
                                        onChange={(e) =>
                                            setData('phone', e.target.value)
                                        }
                                        className="w-full rounded-2xl border-slate-300 pl-11 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                        placeholder="+94..."
                                    />
                                </Field>

                                <Field label="Country" error={errors.country} icon={MapPin}>
                                    <input
                                        type="text"
                                        value={data.country}
                                        onChange={(e) =>
                                            setData('country', e.target.value)
                                        }
                                        className="w-full rounded-2xl border-slate-300 pl-11 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                        placeholder="Australia"
                                    />
                                </Field>
                            </div>

                            <div className="mt-10">
                                <h2 className="text-2xl font-bold text-slate-900">
                                    Trip Preferences
                                </h2>
                                <p className="mt-2 text-sm text-slate-500">
                                    Select your preferred destinations, travel dates and requirements to help us create your personalized Sri Lanka itinerary.
                                </p>
                            </div>

                            <div className="mt-6">
                                <label className="mb-3 block text-sm font-semibold text-slate-700">
                                    Preferred Destinations
                                </label>

                                <div className="flex flex-wrap gap-2">
                                    {destinations.map((destination) => {
                                        const location = [
                                            destination.district,
                                            destination.province,
                                        ]
                                            .filter(Boolean)
                                            .join(', ');

                                        const checked =
                                            data.preferred_destinations.includes(
                                                destination.name
                                            );

                                        return (
                                            <button
                                                key={destination.id}
                                                type="button"
                                                onClick={() =>
                                                    toggleDestination(destination.name)
                                                }
                                                className={`rounded-full px-4 py-2 text-sm font-semibold ring-1 transition ${
                                                    checked
                                                        ? 'bg-amber-600 text-white ring-amber-600'
                                                        : 'bg-white text-slate-700 ring-slate-200 hover:bg-amber-50 hover:text-amber-700'
                                                }`}
                                            >
                                                {destination.name}
                                                {location && (
                                                    <span className="ml-1 text-xs opacity-75">
                                                        ({location})
                                                    </span>
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>

                                {errors.preferred_destinations && (
                                    <p className="mt-2 text-sm text-red-600">
                                        {errors.preferred_destinations}
                                    </p>
                                )}
                            </div>

                            <div className="mt-6 grid gap-5 md:grid-cols-2">
                                <Field
                                    label="Travel Start Date"
                                    error={errors.travel_start_date}
                                    icon={CalendarDays}
                                >
                                    <input
                                        type="date"
                                        value={data.travel_start_date}
                                        onChange={(e) =>
                                            setData('travel_start_date', e.target.value)
                                        }
                                        className="w-full rounded-2xl border-slate-300 pl-11 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                    />
                                </Field>

                                <Field
                                    label="Travel End Date"
                                    error={errors.travel_end_date}
                                    icon={CalendarDays}
                                >
                                    <input
                                        type="date"
                                        value={data.travel_end_date}
                                        onChange={(e) =>
                                            setData('travel_end_date', e.target.value)
                                        }
                                        className="w-full rounded-2xl border-slate-300 pl-11 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                    />
                                </Field>

                                <Field label="Adults" error={errors.adults} icon={Users}>
                                    <input
                                        type="number"
                                        min="1"
                                        value={data.adults}
                                        onChange={(e) =>
                                            setData('adults', e.target.value)
                                        }
                                        className="w-full rounded-2xl border-slate-300 pl-11 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                    />
                                </Field>

                                <Field label="Children" error={errors.children} icon={Users}>
                                    <input
                                        type="number"
                                        min="0"
                                        value={data.children}
                                        onChange={(e) =>
                                            setData('children', e.target.value)
                                        }
                                        className="w-full rounded-2xl border-slate-300 pl-11 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                    />
                                </Field>

                                <SelectField
                                    label="Budget Range"
                                    value={data.budget_range}
                                    onChange={(value) => setData('budget_range', value)}
                                    options={budgetRangeOptions}
                                    error={errors.budget_range}
                                />

                                <SelectField
                                    label="Accommodation Type"
                                    value={data.accommodation_type}
                                    onChange={(value) =>
                                        setData('accommodation_type', value)
                                    }
                                    options={accommodationTypeOptions}
                                    error={errors.accommodation_type}
                                />

                                <SelectField
                                    label="Travel Style"
                                    value={data.travel_style}
                                    onChange={(value) => setData('travel_style', value)}
                                    options={travelStyleOptions}
                                    error={errors.travel_style}
                                />
                            </div>

                            <div className="mt-6">
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Special Requirements / Message
                                </label>
                                <textarea
                                    value={data.message}
                                    onChange={(e) => setData('message', e.target.value)}
                                    rows="6"
                                    className="w-full rounded-2xl border-slate-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                    placeholder="Tell us about hotel preferences, transport needs, food requirements, children, elderly travellers, special occasions, or anything else."
                                />
                                {errors.message && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.message}
                                    </p>
                                )}
                            </div>

                            <div className="mt-8">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-600 px-6 py-4 text-sm font-bold text-white shadow-lg hover:bg-amber-700 disabled:opacity-60 md:w-auto"
                                >
                                    <Send className="h-4 w-4" />
                                    {processing ? 'Submitting...' : 'Submit Custom Trip Enquiry'}
                                </button>
                            </div>
                        </form>
                    </div>

                    <aside className="lg:col-span-1">
                        <div className="sticky top-24 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
                            <h3 className="text-xl font-bold text-slate-900">
                                What happens next?
                            </h3>

                            <div className="mt-6 space-y-5">
                                <Step number="1" title="You send your idea">
                                    Share dates, destinations, budget, and travel style.
                                </Step>

                                <Step number="2" title="We review the route">
                                    Our team checks the best flow, timing, and destination
                                    combinations.
                                </Step>

                                <Step number="3" title="You receive a plan">
                                    We prepare a custom itinerary and quotation for your trip.
                                </Step>
                            </div>
                        </div>
                    </aside>
                </div>
            </section>
        </PublicLayout>
    );
}

function Field({ label, error, icon: Icon, children }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
                {label}
            </label>
            <div className="relative">
                <Icon className="absolute left-4 top-3.5 h-4 w-4 text-slate-400" />
                {children}
            </div>
            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
    );
}

function SelectField({ label, value, onChange, options, error }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
                {label}
            </label>
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full rounded-2xl border-slate-300 shadow-sm focus:border-amber-500 focus:ring-amber-500"
            >
                <option value="">Select option</option>
                {Object.entries(options).map(([key, label]) => (
                    <option key={key} value={key}>
                        {label}
                    </option>
                ))}
            </select>
            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
    );
}

function Step({ number, title, children }) {
    return (
        <div className="flex gap-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-100 text-sm font-bold text-amber-700">
                {number}
            </div>
            <div>
                <p className="font-semibold text-slate-900">{title}</p>
                <p className="mt-1 text-sm leading-6 text-slate-500">{children}</p>
            </div>
        </div>
    );
}
