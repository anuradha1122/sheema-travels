import PublicLayout from '@/Layouts/PublicLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import {
    CheckCircle2,
    Loader2,
    Mail,
    Phone,
    Send,
    Sparkles,
    Star,
    User,
} from 'lucide-react';

function ErrorText({ message }) {
    if (!message) {
        return null;
    }

    return (
        <p className="mt-1 text-sm font-semibold text-red-600">
            {message}
        </p>
    );
}

function InputField({
    label,
    value,
    onChange,
    error,
    icon: Icon,
    type = 'text',
    placeholder = '',
    required = false,
    helper = null,
}) {
    return (
        <div>
            <label className="mb-1 block text-sm font-black text-slate-700">
                {label} {required && <span className="text-red-600">*</span>}
            </label>

            <div className="relative">
                {Icon && (
                    <Icon className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                )}

                <input
                    type={type}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    required={required}
                    className={`w-full rounded-xl border px-4 py-3 text-sm focus:outline-none focus:ring-2 ${
                        Icon ? 'pl-10' : ''
                    } ${
                        error
                            ? 'border-red-300 focus:border-red-500 focus:ring-red-100'
                            : 'border-slate-300 focus:border-teal-700 focus:ring-teal-100'
                    }`}
                />
            </div>

            {helper && (
                <p className="mt-1 text-xs font-semibold text-slate-500">
                    {helper}
                </p>
            )}

            <ErrorText message={error} />
        </div>
    );
}

function RatingField({ label, value, onChange, error, required = false }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-black text-slate-700">
                {label} {required && <span className="text-red-600">*</span>}
            </label>

            <div className="flex flex-wrap gap-2">
                {[1, 2, 3, 4, 5].map((rating) => (
                    <button
                        key={rating}
                        type="button"
                        onClick={() => onChange(rating)}
                        className={`inline-flex items-center gap-1 rounded-xl border px-3 py-2 text-sm font-black transition ${
                            Number(value) === rating
                                ? 'border-amber-400 bg-amber-100 text-amber-700'
                                : 'border-slate-200 bg-white text-slate-500 hover:border-amber-300'
                        }`}
                    >
                        <Star className={`h-4 w-4 ${Number(value) === rating ? 'fill-current' : ''}`} />
                        {rating}
                    </button>
                ))}
            </div>

            <ErrorText message={error} />
        </div>
    );
}

function TextAreaField({ label, value, onChange, error, placeholder }) {
    return (
        <div>
            <label className="mb-1 block text-sm font-black text-slate-700">
                {label}
            </label>

            <textarea
                rows="4"
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className={`w-full rounded-xl border px-4 py-3 text-sm focus:outline-none focus:ring-2 ${
                    error
                        ? 'border-red-300 focus:border-red-500 focus:ring-red-100'
                        : 'border-slate-300 focus:border-teal-700 focus:ring-teal-100'
                }`}
            />

            <ErrorText message={error} />
        </div>
    );
}

export default function Create() {
    const { props } = usePage();
    const flash = props.flash || {};

    const params = new URLSearchParams(window.location.search);
    const bookingFromUrl = params.get('booking') || '';

    const { data, setData, post, processing, errors, reset } = useForm({
        booking_uuid: bookingFromUrl,
        contact: '',

        customer_name: '',
        customer_email: '',
        customer_phone: '',
        customer_country: '',

        overall_rating: '',
        booking_process_rating: '',
        transport_rating: '',
        hotel_rating: '',
        itinerary_rating: '',
        communication_rating: '',
        value_for_money_rating: '',

        what_went_well: '',
        what_can_improve: '',
        public_review_text: '',
        private_feedback: '',
    });

    const submit = (event) => {
        event.preventDefault();

        post(route('public.customer-feedback.store'), {
            preserveScroll: true,
            onSuccess: () => {
                reset();

                if (bookingFromUrl) {
                    setData('booking_uuid', bookingFromUrl);
                }
            },
        });
    };

    return (
        <PublicLayout>
            <Head title="Share Your Feedback" />

            <section className="relative overflow-hidden bg-slate-950">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(20,184,166,0.35),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(245,158,11,0.25),transparent_30%)]" />

                <div className="relative mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
                    <p className="text-sm font-black uppercase tracking-[0.25em] text-amber-400">
                        Post-Tour Survey
                    </p>

                    <h1 className="mt-4 text-4xl font-black tracking-tight text-white md:text-6xl">
                        Share Your Travel Feedback
                    </h1>

                    <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
                        Tell us what went well and what we can improve. Public reviews are only published after admin approval.
                    </p>
                </div>
            </section>

            <section className="bg-slate-50 py-12">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                    {flash.success && (
                        <div className="mb-6 rounded-3xl border border-emerald-200 bg-emerald-50 p-6">
                            <div className="flex items-start gap-3">
                                <CheckCircle2 className="mt-1 h-6 w-6 text-emerald-600" />
                                <div>
                                    <h3 className="text-lg font-black text-emerald-800">
                                        Thank you for your feedback
                                    </h3>
                                    <p className="mt-1 text-sm leading-6 text-emerald-700">
                                        {flash.success}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    <form onSubmit={submit} className="space-y-6">
                        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                            <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-teal-700">
                                <Sparkles className="h-4 w-4" />
                                Verify Booking
                            </div>

                            {bookingFromUrl && (
                                <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-4">
                                    <p className="text-sm font-black text-amber-800">
                                        Booking reference loaded from your email link.
                                    </p>
                                    <p className="mt-1 break-all text-xs font-semibold text-amber-700">
                                        {bookingFromUrl}
                                    </p>
                                </div>
                            )}

                            <div className="mt-6 grid gap-5 md:grid-cols-2">
                                <InputField
                                    label="Booking Reference"
                                    required
                                    value={data.booking_uuid}
                                    onChange={(event) => setData('booking_uuid', event.target.value)}
                                    error={errors.booking_uuid}
                                    placeholder="Booking UUID"
                                    helper="Use the booking reference from your confirmation email."
                                />

                                <InputField
                                    label="Email or Phone Used for Booking"
                                    required
                                    icon={Mail}
                                    value={data.contact}
                                    onChange={(event) => setData('contact', event.target.value)}
                                    error={errors.contact}
                                    placeholder="Email or phone"
                                />
                            </div>
                        </div>

                        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                            <h2 className="text-2xl font-black text-slate-900">
                                Your Details
                            </h2>

                            <div className="mt-6 grid gap-5 md:grid-cols-2">
                                <InputField
                                    label="Name"
                                    required
                                    icon={User}
                                    value={data.customer_name}
                                    onChange={(event) => setData('customer_name', event.target.value)}
                                    error={errors.customer_name}
                                />

                                <InputField
                                    label="Email"
                                    icon={Mail}
                                    type="email"
                                    value={data.customer_email}
                                    onChange={(event) => setData('customer_email', event.target.value)}
                                    error={errors.customer_email}
                                />

                                <InputField
                                    label="Phone"
                                    icon={Phone}
                                    value={data.customer_phone}
                                    onChange={(event) => setData('customer_phone', event.target.value)}
                                    error={errors.customer_phone}
                                />

                                <InputField
                                    label="Country"
                                    value={data.customer_country}
                                    onChange={(event) => setData('customer_country', event.target.value)}
                                    error={errors.customer_country}
                                />
                            </div>
                        </div>

                        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                            <h2 className="text-2xl font-black text-slate-900">
                                Ratings
                            </h2>

                            <div className="mt-6 grid gap-6 md:grid-cols-2">
                                <RatingField
                                    label="Overall Rating"
                                    required
                                    value={data.overall_rating}
                                    onChange={(value) => setData('overall_rating', value)}
                                    error={errors.overall_rating}
                                />

                                <RatingField
                                    label="Booking Process"
                                    value={data.booking_process_rating}
                                    onChange={(value) => setData('booking_process_rating', value)}
                                    error={errors.booking_process_rating}
                                />

                                <RatingField
                                    label="Transport"
                                    value={data.transport_rating}
                                    onChange={(value) => setData('transport_rating', value)}
                                    error={errors.transport_rating}
                                />

                                <RatingField
                                    label="Hotel"
                                    value={data.hotel_rating}
                                    onChange={(value) => setData('hotel_rating', value)}
                                    error={errors.hotel_rating}
                                />

                                <RatingField
                                    label="Itinerary"
                                    value={data.itinerary_rating}
                                    onChange={(value) => setData('itinerary_rating', value)}
                                    error={errors.itinerary_rating}
                                />

                                <RatingField
                                    label="Communication"
                                    value={data.communication_rating}
                                    onChange={(value) => setData('communication_rating', value)}
                                    error={errors.communication_rating}
                                />

                                <RatingField
                                    label="Value for Money"
                                    value={data.value_for_money_rating}
                                    onChange={(value) => setData('value_for_money_rating', value)}
                                    error={errors.value_for_money_rating}
                                />
                            </div>
                        </div>

                        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                            <h2 className="text-2xl font-black text-slate-900">
                                Feedback
                            </h2>

                            <div className="mt-6 space-y-5">
                                <TextAreaField
                                    label="What went well?"
                                    value={data.what_went_well}
                                    onChange={(event) => setData('what_went_well', event.target.value)}
                                    error={errors.what_went_well}
                                    placeholder="Tell us what you enjoyed most..."
                                />

                                <TextAreaField
                                    label="What can we improve?"
                                    value={data.what_can_improve}
                                    onChange={(event) => setData('what_can_improve', event.target.value)}
                                    error={errors.what_can_improve}
                                    placeholder="Anything we should improve for future tours?"
                                />

                                <TextAreaField
                                    label="Public Review Text"
                                    value={data.public_review_text}
                                    onChange={(event) => setData('public_review_text', event.target.value)}
                                    error={errors.public_review_text}
                                    placeholder="Optional review that admin may publish after approval..."
                                />

                                <TextAreaField
                                    label="Private Feedback"
                                    value={data.private_feedback}
                                    onChange={(event) => setData('private_feedback', event.target.value)}
                                    error={errors.private_feedback}
                                    placeholder="Private message for our team. This will not be shown publicly."
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-500 px-6 py-4 text-sm font-black text-slate-950 shadow-sm hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {processing ? (
                                <>
                                    <Loader2 className="h-5 w-5 animate-spin" />
                                    Submitting...
                                </>
                            ) : (
                                <>
                                    <Send className="h-5 w-5" />
                                    Submit Feedback
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </section>
        </PublicLayout>
    );
}
