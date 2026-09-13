import PublicLayout from '@/Layouts/PublicLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import {
    Mail,
    MapPin,
    MessageCircle,
    Phone,
    Send,
} from 'lucide-react';

function Input({ label, error, ...props }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-bold text-slate-700">
                {label}
            </label>

            <input
                {...props}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm shadow-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100"
            />

            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
    );
}

function Textarea({ label, error, ...props }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-bold text-slate-700">
                {label}
            </label>

            <textarea
                {...props}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm shadow-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100"
            />

            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
    );
}

export default function Index({
    siteSettings,
    seo = {},
}) {
    const { props } = usePage();
    const flash = props.flash || {};

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        phone: '',
        country: '',
        subject: '',
        message: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('public.contact.store'), {
            preserveScroll: true,
            onSuccess: () => {
                reset('name', 'email', 'phone', 'country', 'subject', 'message');
            },
        });
    };

    return (
        <PublicLayout>
            <Head>
                <title>{seo.title || 'Contact Us'}</title>
                <meta
                    name="description"
                    content={
                        seo.description ||
                        'Contact us for Sri Lanka tour packages and travel inquiries.'
                    }
                />
            </Head>

            <section className="bg-gradient-to-br from-teal-50 via-white to-amber-50 py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex rounded-full bg-teal-50 px-4 py-2 text-sm font-bold text-teal-800 ring-1 ring-teal-100">
                            Contact Us
                        </span>

                        <h1 className="mt-5 text-4xl font-black tracking-tight text-teal-950 md:text-6xl">
                            Let’s Plan Your Sri Lanka Journey
                        </h1>

                        <p className="mt-6 text-base leading-8 text-slate-600">
                            Send us your travel questions, custom tour requests or general inquiries.
                            Our team will get back to you soon.
                        </p>
                    </div>
                </div>
            </section>

            <section className="bg-slate-50 py-16">
                <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_420px] lg:px-8">
                    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
                        <h2 className="text-2xl font-black text-slate-900">
                            Send a Message
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-slate-500">
                            Fill the form below and we’ll respond as soon as possible.
                        </p>

                        {flash.success && (
                            <div className="mt-5 rounded-2xl border border-teal-200 bg-teal-50 px-5 py-4 text-sm font-semibold text-teal-800">
                                {flash.success}
                            </div>
                        )}

                        {flash.error && (
                            <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-semibold text-red-700">
                                {flash.error}
                            </div>
                        )}

                        <form onSubmit={submit} className="mt-8 grid gap-6 md:grid-cols-2">
                            <Input
                                label="Name *"
                                required
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                error={errors.name}
                                placeholder="Your name"
                            />

                            <Input
                                label="Email"
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                error={errors.email}
                                placeholder="you@example.com"
                            />

                            <Input
                                label="Phone / WhatsApp"
                                value={data.phone}
                                onChange={(e) => setData('phone', e.target.value)}
                                error={errors.phone}
                                placeholder="+94..."
                            />

                            <Input
                                label="Country"
                                value={data.country}
                                onChange={(e) => setData('country', e.target.value)}
                                error={errors.country}
                                placeholder="Country"
                            />

                            <div className="md:col-span-2">
                                <Input
                                    label="Subject *"
                                    required
                                    value={data.subject}
                                    onChange={(e) => setData('subject', e.target.value)}
                                    error={errors.subject}
                                    placeholder="How can we help?"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <Textarea
                                    label="Message *"
                                    required
                                    rows="6"
                                    value={data.message}
                                    onChange={(e) => setData('message', e.target.value)}
                                    error={errors.message}
                                    placeholder="Tell us your travel requirements or inquiry..."
                                />
                            </div>

                            <div className="md:col-span-2">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-800 px-6 py-4 text-sm font-black text-white shadow-sm hover:bg-teal-700 disabled:opacity-50 md:w-auto"
                                >
                                    <Send className="h-4 w-4" />
                                    {processing ? 'Sending...' : 'Send Message'}
                                </button>
                            </div>
                        </form>
                    </div>

                    <aside className="space-y-6">
                        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                            <h2 className="text-xl font-black text-slate-900">
                                Contact Details
                            </h2>

                            <div className="mt-6 space-y-5 text-sm text-slate-600">
                                {siteSettings?.phone && (
                                    <div className="flex gap-3">
                                        <Phone className="h-5 w-5 shrink-0 text-teal-700" />
                                        <div>
                                            <p className="font-bold text-slate-900">Phone</p>
                                            <p>{siteSettings.phone}</p>
                                        </div>
                                    </div>
                                )}

                                {siteSettings?.email && (
                                    <div className="flex gap-3">
                                        <Mail className="h-5 w-5 shrink-0 text-teal-700" />
                                        <div>
                                            <p className="font-bold text-slate-900">Email</p>
                                            <p>{siteSettings.email}</p>
                                        </div>
                                    </div>
                                )}

                                {siteSettings?.address && (
                                    <div className="flex gap-3">
                                        <MapPin className="h-5 w-5 shrink-0 text-teal-700" />
                                        <div>
                                            <p className="font-bold text-slate-900">Address</p>
                                            <p>{siteSettings.address}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="rounded-3xl bg-teal-900 p-6 text-white shadow-sm">
                            <MessageCircle className="h-8 w-8 text-amber-300" />

                            <h2 className="mt-4 text-xl font-black">
                                Need a Custom Tour?
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-teal-100">
                                Share your travel dates, interests, budget and group size.
                                We can help build a custom Sri Lanka itinerary.
                            </p>
                        </div>
                    </aside>
                </div>
            </section>
        </PublicLayout>
    );
}
