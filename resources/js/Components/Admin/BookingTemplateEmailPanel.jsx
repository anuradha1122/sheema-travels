import { useForm } from '@inertiajs/react';
import {
    Eye,
    Loader2,
    Mail,
    Send,
    Sparkles,
} from 'lucide-react';
import { useMemo, useState } from 'react';

function fieldClass(error) {
    return `w-full rounded-xl border px-4 py-3 text-sm shadow-sm focus:outline-none focus:ring-2 ${
        error
            ? 'border-red-300 focus:border-red-500 focus:ring-red-100'
            : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-100'
    }`;
}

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

function bookingLabel(booking) {
    if (!booking) {
        return 'Booking';
    }

    const customer = booking.customer_name || booking.name || booking.email || 'Customer';
    const packageTitle = booking.tour_package_title || booking.tourPackage?.title || '';

    return `${customer}${packageTitle ? ` - ${packageTitle}` : ''}`;
}

export default function BookingTemplateEmailPanel({
    bookings = [],
    emailTemplates = [],
    supportedEmailVariables = [],
    defaultBookingId = '',
    defaultDocumentId = '',
}) {
    const [preview, setPreview] = useState(null);
    const [previewing, setPreviewing] = useState(false);
    const [contextLoading, setContextLoading] = useState(false);
    const [documents, setDocuments] = useState([]);

    const defaultBooking = useMemo(() => {
        return bookings.find((booking) => Number(booking.id) === Number(defaultBookingId)) || null;
    }, [bookings, defaultBookingId]);

    const {
        data,
        setData,
        post,
        processing,
        errors,
    } = useForm({
        tour_booking_id: defaultBookingId || '',
        email_template_id: '',
        booking_document_id: defaultDocumentId || '',
        booking_plan_id: '',
        booking_payment_id: '',
        to: defaultBooking?.customer_email || '',
        subject: '',
        message: '',
    });

    const selectedTemplate = useMemo(() => {
        return emailTemplates.find((template) => Number(template.id) === Number(data.email_template_id)) || null;
    }, [emailTemplates, data.email_template_id]);

    const loadBookingContext = async (bookingId) => {
        if (!bookingId) {
            return;
        }

        setContextLoading(true);

        try {
            const response = await window.axios.get(route('admin.booking-emails.context'), {
                params: {
                    tour_booking_id: bookingId,
                },
            });

            setDocuments(response.data.documents || []);

            setData((current) => ({
                ...current,
                to: response.data.customer_email || current.to,
                booking_plan_id: response.data.booking_plan_id || '',
                booking_payment_id: response.data.latest_payment_id || '',
            }));
        } catch (error) {
            console.error('Email context loading failed:', error);
        } finally {
            setContextLoading(false);
        }
    };

    const chooseBooking = (bookingId) => {
        setData((current) => ({
            ...current,
            tour_booking_id: bookingId,
            booking_document_id: '',
            booking_plan_id: '',
            booking_payment_id: '',
            to: '',
        }));

        setPreview(null);
        setDocuments([]);

        loadBookingContext(bookingId);
    };

    const chooseTemplate = (templateId) => {
        const template = emailTemplates.find((item) => Number(item.id) === Number(templateId));

        setData((current) => ({
            ...current,
            email_template_id: templateId,
            subject: template?.subject || '',
            message: template?.body || '',
        }));

        setPreview(null);
    };

    const previewEmail = async () => {
        setPreviewing(true);

        try {
            const response = await window.axios.post(route('admin.booking-emails.preview'), {
                tour_booking_id: data.tour_booking_id,
                email_template_id: data.email_template_id || null,
                booking_document_id: data.booking_document_id || null,
                booking_plan_id: data.booking_plan_id || null,
                booking_payment_id: data.booking_payment_id || null,
                subject: data.subject,
                message: data.message,
            });

            setPreview(response.data);

            setData((current) => ({
                ...current,
                subject: response.data.subject || current.subject,
                message: response.data.message || current.message,
            }));
        } catch (error) {
            console.error('Email preview failed:', error);
        } finally {
            setPreviewing(false);
        }
    };

    const sendEmail = (event) => {
        event.preventDefault();

        post(route('admin.booking-emails.send'), {
            preserveScroll: true,
            onSuccess: () => {
                setPreview(null);
            },
        });
    };

    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                    <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-indigo-700">
                        <Mail className="h-4 w-4" />
                        Template Email
                    </div>

                    <h3 className="mt-3 text-xl font-bold text-gray-900">
                        Send Booking Email
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                        Select a booking, choose a template, preview variables, then send.
                    </p>
                </div>

                {selectedTemplate && (
                    <div className="rounded-xl bg-gray-50 px-4 py-3 text-sm text-gray-600">
                        Selected template:
                        <span className="ml-1 font-bold text-gray-900">
                            {selectedTemplate.title}
                        </span>
                    </div>
                )}
            </div>

            <form onSubmit={sendEmail} className="mt-6 space-y-5">
                <div className="grid gap-4 md:grid-cols-2">
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-gray-700">
                            Booking *
                        </label>

                        <select
                            value={data.tour_booking_id}
                            onChange={(event) => chooseBooking(event.target.value)}
                            className={fieldClass(errors.tour_booking_id)}
                            required
                        >
                            <option value="">Select booking</option>

                            {bookings.map((booking) => (
                                <option key={booking.id} value={booking.id}>
                                    {bookingLabel(booking)}
                                </option>
                            ))}
                        </select>

                        <ErrorText message={errors.tour_booking_id} />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-semibold text-gray-700">
                            Email Template
                        </label>

                        <select
                            value={data.email_template_id}
                            onChange={(event) => chooseTemplate(event.target.value)}
                            className={fieldClass(errors.email_template_id)}
                        >
                            <option value="">Custom email without template</option>

                            {emailTemplates.map((template) => (
                                <option key={template.id} value={template.id}>
                                    {template.title}
                                </option>
                            ))}
                        </select>

                        <ErrorText message={errors.email_template_id} />
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-gray-700">
                            Recipient Email *
                        </label>

                        <input
                            type="email"
                            value={data.to}
                            onChange={(event) => setData('to', event.target.value)}
                            className={fieldClass(errors.to)}
                            placeholder="customer@example.com"
                            required
                        />

                        <ErrorText message={errors.to} />
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-semibold text-gray-700">
                            Attach Booking Document
                        </label>

                        <select
                            value={data.booking_document_id}
                            onChange={(event) => setData('booking_document_id', event.target.value)}
                            className={fieldClass(errors.booking_document_id)}
                            disabled={contextLoading}
                        >
                            <option value="">
                                {contextLoading ? 'Loading documents...' : 'No document attachment'}
                            </option>

                            {documents.map((document) => (
                                <option key={document.id} value={document.id}>
                                    {document.title}
                                    {document.document_number ? ` - ${document.document_number}` : ''}
                                </option>
                            ))}
                        </select>

                        <ErrorText message={errors.booking_document_id} />
                    </div>
                </div>

                <div>
                    <label className="mb-1 block text-sm font-semibold text-gray-700">
                        Subject *
                    </label>

                    <input
                        type="text"
                        value={data.subject}
                        onChange={(event) => setData('subject', event.target.value)}
                        className={fieldClass(errors.subject)}
                        placeholder="Email subject"
                        required
                    />

                    <ErrorText message={errors.subject} />
                </div>

                <div>
                    <label className="mb-1 block text-sm font-semibold text-gray-700">
                        Message *
                    </label>

                    <textarea
                        rows="9"
                        value={data.message}
                        onChange={(event) => setData('message', event.target.value)}
                        className={fieldClass(errors.message)}
                        placeholder="Write email message. Use variables like {{ customer_name }}."
                        required
                    />

                    <ErrorText message={errors.message} />
                </div>

                <div className="rounded-2xl bg-gray-50 p-4">
                    <div className="flex items-center gap-2 text-sm font-bold text-gray-800">
                        <Sparkles className="h-4 w-4 text-indigo-600" />
                        Supported Variables
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                        {supportedEmailVariables.map((variable) => (
                            <button
                                key={variable}
                                type="button"
                                onClick={() => setData('message', `${data.message} {{ ${variable} }}`)}
                                className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-gray-600 ring-1 ring-gray-200 hover:bg-indigo-50 hover:text-indigo-700"
                            >
                                {'{{ '}{variable}{' }}'}
                            </button>
                        ))}
                    </div>
                </div>

                {preview && (
                    <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
                        <p className="text-sm font-bold text-indigo-900">
                            Preview Subject
                        </p>
                        <p className="mt-1 text-sm text-indigo-800">
                            {preview.subject}
                        </p>

                        <p className="mt-4 text-sm font-bold text-indigo-900">
                            Preview Message
                        </p>
                        <div className="mt-2 whitespace-pre-line rounded-xl bg-white p-4 text-sm leading-7 text-gray-700">
                            {preview.message}
                        </div>
                    </div>
                )}

                <div className="flex flex-wrap gap-3">
                    <button
                        type="button"
                        onClick={previewEmail}
                        disabled={previewing || !data.tour_booking_id}
                        className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-bold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                    >
                        {previewing ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                            <Eye className="h-4 w-4" />
                        )}
                        Preview
                    </button>

                    <button
                        type="submit"
                        disabled={processing}
                        className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-4 py-2 text-sm font-bold text-white hover:bg-gray-700 disabled:opacity-50"
                    >
                        {processing ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                            <Send className="h-4 w-4" />
                        )}
                        Send Email
                    </button>
                </div>
            </form>
        </div>
    );
}
