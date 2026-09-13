import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    CheckCircle2,
    Loader2,
    RotateCw,
    Save,
    Star,
    Trash2,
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

function InputField({ label, value, onChange, error, type = 'text' }) {
    return (
        <div>
            <label className="mb-1 block text-sm font-semibold text-gray-700">
                {label}
            </label>

            <input
                type={type}
                value={value || ''}
                onChange={onChange}
                className={`w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 ${
                    error
                        ? 'border-red-300 focus:border-red-500 focus:ring-red-100'
                        : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-100'
                }`}
            />

            <ErrorText message={error} />
        </div>
    );
}

function TextAreaField({ label, value, onChange, error, rows = 4 }) {
    return (
        <div>
            <label className="mb-1 block text-sm font-semibold text-gray-700">
                {label}
            </label>

            <textarea
                rows={rows}
                value={value || ''}
                onChange={onChange}
                className={`w-full rounded-xl border px-4 py-2.5 text-sm focus:outline-none focus:ring-2 ${
                    error
                        ? 'border-red-300 focus:border-red-500 focus:ring-red-100'
                        : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-100'
                }`}
            />

            <ErrorText message={error} />
        </div>
    );
}

function RatingField({ label, value, onChange, error }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
                {label}
            </label>

            <div className="flex flex-wrap gap-2">
                {[1, 2, 3, 4, 5].map((rating) => (
                    <button
                        key={rating}
                        type="button"
                        onClick={() => onChange(rating)}
                        className={`inline-flex items-center gap-1 rounded-xl border px-3 py-2 text-sm font-bold ${
                            Number(value) === rating
                                ? 'border-amber-400 bg-amber-100 text-amber-700'
                                : 'border-gray-200 bg-white text-gray-500 hover:border-amber-300'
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

export default function Edit({
    feedback,
    statuses = {},
    can = {},
}) {
    const { props } = usePage();

    const form = useForm({
        _method: 'put',

        customer_name: feedback.customer_name || '',
        customer_email: feedback.customer_email || '',
        customer_phone: feedback.customer_phone || '',
        customer_country: feedback.customer_country || '',

        overall_rating: feedback.overall_rating || 5,
        booking_process_rating: feedback.booking_process_rating || '',
        transport_rating: feedback.transport_rating || '',
        hotel_rating: feedback.hotel_rating || '',
        itinerary_rating: feedback.itinerary_rating || '',
        communication_rating: feedback.communication_rating || '',
        value_for_money_rating: feedback.value_for_money_rating || '',

        what_went_well: feedback.what_went_well || '',
        what_can_improve: feedback.what_can_improve || '',
        public_review_text: feedback.public_review_text || '',
        private_feedback: feedback.private_feedback || '',

        status: feedback.status || 'new',
        is_public: feedback.is_public || false,
        admin_note: feedback.admin_note || '',
    });

    const submit = (event) => {
        event.preventDefault();

        form.post(route('admin.customer-feedback.update', feedback.uuid), {
            preserveScroll: true,
        });
    };

    const convert = () => {
        if (!confirm('Convert this feedback to a public review?')) {
            return;
        }

        router.post(route('admin.customer-feedback.convert-to-review', feedback.uuid), {}, {
            preserveScroll: true,
        });
    };

    const destroy = () => {
        if (!confirm('Delete this customer feedback?')) {
            return;
        }

        router.delete(route('admin.customer-feedback.destroy', feedback.uuid));
    };

    return (
        <AdminLayout
            user={props.auth?.user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Edit Customer Feedback
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Review feedback, keep private notes hidden, or convert approved feedback to a public review.
                    </p>
                </div>
            }
        >
            <Head title="Edit Customer Feedback" />

            <div className="py-6">
                <div className="mx-auto max-w-5xl space-y-6 px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <Link
                            href={route('admin.customer-feedback.index')}
                            className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-bold text-gray-700 hover:bg-gray-50"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Back
                        </Link>

                        <div className="flex flex-wrap gap-2">
                            {can.convert && !feedback.converted_review_id && (
                                <button
                                    type="button"
                                    onClick={convert}
                                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-700"
                                >
                                    <RotateCw className="h-4 w-4" />
                                    Convert to Review
                                </button>
                            )}

                            {can.delete && (
                                <button
                                    type="button"
                                    onClick={destroy}
                                    className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-2 text-sm font-bold text-red-600 hover:bg-red-50"
                                >
                                    <Trash2 className="h-4 w-4" />
                                    Delete
                                </button>
                            )}
                        </div>
                    </div>

                    {feedback.converted_review_id && (
                        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                            <div className="flex items-start gap-3">
                                <CheckCircle2 className="mt-1 h-5 w-5 text-emerald-600" />
                                <div>
                                    <p className="font-bold text-emerald-800">
                                        Converted to public review
                                    </p>
                                    <p className="mt-1 text-sm text-emerald-700">
                                        Converted at {feedback.converted_at || 'N/A'}.
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    <form onSubmit={submit} className="space-y-6">
                        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                            <h3 className="text-lg font-bold text-gray-900">
                                Booking Details
                            </h3>

                            <div className="mt-4 grid gap-4 md:grid-cols-2">
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-wide text-gray-400">
                                        Booking UUID
                                    </p>
                                    <p className="mt-1 text-sm font-bold text-gray-900">
                                        {feedback.booking_uuid || 'N/A'}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs font-bold uppercase tracking-wide text-gray-400">
                                        Tour Package
                                    </p>
                                    <p className="mt-1 text-sm font-bold text-gray-900">
                                        {feedback.tour_package_title || 'N/A'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                            <h3 className="text-lg font-bold text-gray-900">
                                Customer
                            </h3>

                            <div className="mt-4 grid gap-4 md:grid-cols-2">
                                <InputField
                                    label="Customer Name"
                                    value={form.data.customer_name}
                                    onChange={(event) => form.setData('customer_name', event.target.value)}
                                    error={form.errors.customer_name}
                                />

                                <InputField
                                    label="Email"
                                    type="email"
                                    value={form.data.customer_email}
                                    onChange={(event) => form.setData('customer_email', event.target.value)}
                                    error={form.errors.customer_email}
                                />

                                <InputField
                                    label="Phone"
                                    value={form.data.customer_phone}
                                    onChange={(event) => form.setData('customer_phone', event.target.value)}
                                    error={form.errors.customer_phone}
                                />

                                <InputField
                                    label="Country"
                                    value={form.data.customer_country}
                                    onChange={(event) => form.setData('customer_country', event.target.value)}
                                    error={form.errors.customer_country}
                                />
                            </div>
                        </div>

                        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                            <h3 className="text-lg font-bold text-gray-900">
                                Ratings
                            </h3>

                            <div className="mt-4 grid gap-6 md:grid-cols-2">
                                <RatingField
                                    label="Overall Rating"
                                    value={form.data.overall_rating}
                                    onChange={(value) => form.setData('overall_rating', value)}
                                    error={form.errors.overall_rating}
                                />

                                <RatingField
                                    label="Booking Process"
                                    value={form.data.booking_process_rating}
                                    onChange={(value) => form.setData('booking_process_rating', value)}
                                    error={form.errors.booking_process_rating}
                                />

                                <RatingField
                                    label="Transport"
                                    value={form.data.transport_rating}
                                    onChange={(value) => form.setData('transport_rating', value)}
                                    error={form.errors.transport_rating}
                                />

                                <RatingField
                                    label="Hotel"
                                    value={form.data.hotel_rating}
                                    onChange={(value) => form.setData('hotel_rating', value)}
                                    error={form.errors.hotel_rating}
                                />

                                <RatingField
                                    label="Itinerary"
                                    value={form.data.itinerary_rating}
                                    onChange={(value) => form.setData('itinerary_rating', value)}
                                    error={form.errors.itinerary_rating}
                                />

                                <RatingField
                                    label="Communication"
                                    value={form.data.communication_rating}
                                    onChange={(value) => form.setData('communication_rating', value)}
                                    error={form.errors.communication_rating}
                                />

                                <RatingField
                                    label="Value for Money"
                                    value={form.data.value_for_money_rating}
                                    onChange={(value) => form.setData('value_for_money_rating', value)}
                                    error={form.errors.value_for_money_rating}
                                />
                            </div>
                        </div>

                        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                            <h3 className="text-lg font-bold text-gray-900">
                                Feedback Text
                            </h3>

                            <div className="mt-4 space-y-4">
                                <TextAreaField
                                    label="What went well"
                                    value={form.data.what_went_well}
                                    onChange={(event) => form.setData('what_went_well', event.target.value)}
                                    error={form.errors.what_went_well}
                                />

                                <TextAreaField
                                    label="What can improve"
                                    value={form.data.what_can_improve}
                                    onChange={(event) => form.setData('what_can_improve', event.target.value)}
                                    error={form.errors.what_can_improve}
                                />

                                <TextAreaField
                                    label="Public Review Text"
                                    value={form.data.public_review_text}
                                    onChange={(event) => form.setData('public_review_text', event.target.value)}
                                    error={form.errors.public_review_text}
                                />

                                <TextAreaField
                                    label="Private Feedback"
                                    value={form.data.private_feedback}
                                    onChange={(event) => form.setData('private_feedback', event.target.value)}
                                    error={form.errors.private_feedback}
                                />

                                <TextAreaField
                                    label="Admin Note"
                                    value={form.data.admin_note}
                                    onChange={(event) => form.setData('admin_note', event.target.value)}
                                    error={form.errors.admin_note}
                                />
                            </div>
                        </div>

                        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                            <h3 className="text-lg font-bold text-gray-900">
                                Admin Review
                            </h3>

                            <div className="mt-4 grid gap-4 md:grid-cols-2">
                                <div>
                                    <label className="mb-1 block text-sm font-semibold text-gray-700">
                                        Status
                                    </label>

                                    <select
                                        value={form.data.status}
                                        onChange={(event) => form.setData('status', event.target.value)}
                                        className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                                    >
                                        {Object.entries(statuses).map(([key, label]) => (
                                            <option key={key} value={key}>
                                                {label}
                                            </option>
                                        ))}
                                    </select>

                                    <ErrorText message={form.errors.status} />
                                </div>

                                <label className="mt-7 flex items-center gap-3 rounded-xl border border-gray-200 p-4">
                                    <input
                                        type="checkbox"
                                        checked={form.data.is_public}
                                        onChange={(event) => form.setData('is_public', event.target.checked)}
                                        className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                    />

                                    <span>
                                        <span className="block text-sm font-bold text-gray-900">
                                            Mark as public
                                        </span>
                                        <span className="block text-xs text-gray-500">
                                            This only marks feedback public. Convert action creates the public review record.
                                        </span>
                                    </span>
                                </label>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={form.processing}
                            className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-bold text-white hover:bg-gray-700 disabled:opacity-50"
                        >
                            {form.processing ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <Save className="h-4 w-4" />
                            )}
                            Save Feedback
                        </button>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
