import PublicLayout from '@/Layouts/PublicLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import {
    AlertCircle,
    CalendarDays,
    CheckCircle2,
    CreditCard,
    Download,
    FileText,
    Loader2,
    Mail,
    MessageSquare,
    Package,
    Phone,
    ReceiptText,
    Search,
    UserRound,
    Users,
} from 'lucide-react';

function statusClass(status) {
    const value = String(status || '').toLowerCase();

    if (['confirmed', 'approved', 'paid', 'completed', 'sent', 'issued', 'success', 'successful', 'verified'].includes(value)) {
        return 'bg-emerald-50 text-emerald-700 ring-emerald-200';
    }

    if (['pending', 'draft', 'processing', 'new'].includes(value)) {
        return 'bg-amber-50 text-amber-700 ring-amber-200';
    }

    if (['cancelled', 'rejected', 'failed', 'expired'].includes(value)) {
        return 'bg-red-50 text-red-700 ring-red-200';
    }

    return 'bg-slate-50 text-slate-700 ring-slate-200';
}

function StatusBadge({ status }) {
    if (!status) {
        return null;
    }

    return (
        <span className={`inline-flex rounded-full px-3 py-1 text-xs font-black uppercase tracking-wide ring-1 ${statusClass(status)}`}>
            {String(status).replaceAll('_', ' ')}
        </span>
    );
}

function InfoCard({ icon: Icon, label, value }) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start gap-3">
                <div className="rounded-xl bg-teal-50 p-2 text-teal-700">
                    <Icon className="h-5 w-5" />
                </div>

                <div>
                    <p className="text-xs font-black uppercase tracking-wide text-slate-400">
                        {label}
                    </p>
                    <p className="mt-1 text-sm font-black text-slate-900">
                        {value || 'Not available'}
                    </p>
                </div>
            </div>
        </div>
    );
}

function MoneyRow({ label, currency, value }) {
    return (
        <div className="flex items-center justify-between border-b border-slate-100 py-3 last:border-b-0">
            <span className="text-sm font-semibold text-slate-500">
                {label}
            </span>
            <span className="text-sm font-black text-slate-900">
                {currency} {value}
            </span>
        </div>
    );
}

function FinancialDocumentCard({ document }) {
    const isReceipt = document.document_type === 'receipt';

    return (
        <div className="rounded-2xl border border-emerald-200 bg-white p-4 shadow-sm">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-3">
                    <div className={`rounded-xl p-2 ${
                        isReceipt
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-indigo-50 text-indigo-700'
                    }`}>
                        {isReceipt ? (
                            <ReceiptText className="h-5 w-5" />
                        ) : (
                            <FileText className="h-5 w-5" />
                        )}
                    </div>

                    <div>
                        <p className="font-black text-slate-900">
                            {document.document_number}
                        </p>

                        <p className="mt-1 text-xs font-bold uppercase tracking-wide text-slate-400">
                            {String(document.document_type || '').replaceAll('_', ' ')}
                            {' '}
                            • Issue Date: {document.issue_date || 'N/A'}
                        </p>

                        {document.customer_visible_note && (
                            <p className="mt-2 text-sm leading-6 text-slate-600">
                                {document.customer_visible_note}
                            </p>
                        )}
                    </div>
                </div>

                <div className="rounded-xl bg-slate-50 p-3 text-xs font-bold text-slate-600 md:min-w-[180px]">
                    <div className="flex justify-between gap-3">
                        <span>Final</span>
                        <span>{document.currency} {document.final_amount}</span>
                    </div>

                    <div className="mt-1 flex justify-between gap-3 text-emerald-700">
                        <span>Paid</span>
                        <span>{document.currency} {document.paid_amount}</span>
                    </div>

                    <div className="mt-1 flex justify-between gap-3 text-amber-700">
                        <span>Balance</span>
                        <span>{document.currency} {document.balance_amount}</span>
                    </div>
                </div>

                <a
                    href={document.download_url}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2 text-sm font-black text-white hover:bg-emerald-800"
                >
                    <Download className="h-4 w-4" />
                    Download
                </a>
            </div>
        </div>
    );
}

export default function Index({
    statusResult = null,
    searched = false,
    lookup = {},
    errorMessage = null,
}) {
    const { data, setData, post, processing, errors } = useForm({
        booking_reference: lookup.booking_reference || '',
        contact: lookup.contact || '',
    });

    const submit = (event) => {
        event.preventDefault();

        post(route('public.booking-status.lookup'), {
            preserveScroll: true,
        });
    };

    const booking = statusResult?.booking;
    const price = statusResult?.price_summary;
    const documents = statusResult?.documents || [];
    const financialDocuments = statusResult?.financial_documents || [];
    const communications = statusResult?.communications || [];

    return (
        <PublicLayout>
            <Head title="Check Booking Status" />

            <section className="relative overflow-hidden bg-slate-950">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(20,184,166,0.35),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(245,158,11,0.25),transparent_30%)]" />

                <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <p className="text-sm font-black uppercase tracking-[0.25em] text-amber-400">
                            Booking Status
                        </p>

                        <h1 className="mt-4 text-4xl font-black tracking-tight text-white md:text-6xl">
                            Check Your Tour Booking
                        </h1>

                        <p className="mt-6 text-lg leading-8 text-slate-300">
                            Enter your booking reference or document number with the email or phone number used for the booking.
                        </p>
                    </div>
                </div>
            </section>

            <section className="bg-slate-50 py-12">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid gap-8 lg:grid-cols-[420px,1fr]">
                        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
                            <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-teal-700">
                                <Search className="h-4 w-4" />
                                Secure Lookup
                            </div>

                            <h2 className="mt-4 text-2xl font-black text-slate-900">
                                Find Booking
                            </h2>

                            <p className="mt-2 text-sm leading-6 text-slate-500">
                                Use your booking UUID or document number. We also ask for your email or phone to protect your booking details.
                            </p>

                            <form onSubmit={submit} className="mt-6 space-y-5">
                                <div>
                                    <label className="mb-1 block text-sm font-black text-slate-700">
                                        Booking Reference / Document Number
                                    </label>

                                    <div className="relative">
                                        <FileText className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                                        <input
                                            type="text"
                                            value={data.booking_reference}
                                            onChange={(event) => setData('booking_reference', event.target.value)}
                                            className={`w-full rounded-xl border px-4 py-3 pl-10 text-sm focus:outline-none focus:ring-2 ${
                                                errors.booking_reference
                                                    ? 'border-red-300 focus:border-red-500 focus:ring-red-100'
                                                    : 'border-slate-300 focus:border-teal-700 focus:ring-teal-100'
                                            }`}
                                            placeholder="Booking UUID or CEY-DOC-2026-000001"
                                        />
                                    </div>

                                    {errors.booking_reference && (
                                        <p className="mt-1 text-sm font-semibold text-red-600">
                                            {errors.booking_reference}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-black text-slate-700">
                                        Email or Phone
                                    </label>

                                    <div className="relative">
                                        <Mail className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                                        <input
                                            type="text"
                                            value={data.contact}
                                            onChange={(event) => setData('contact', event.target.value)}
                                            className={`w-full rounded-xl border px-4 py-3 pl-10 text-sm focus:outline-none focus:ring-2 ${
                                                errors.contact
                                                    ? 'border-red-300 focus:border-red-500 focus:ring-red-100'
                                                    : 'border-slate-300 focus:border-teal-700 focus:ring-teal-100'
                                            }`}
                                            placeholder="customer@email.com or +94..."
                                        />
                                    </div>

                                    {errors.contact && (
                                        <p className="mt-1 text-sm font-semibold text-red-600">
                                            {errors.contact}
                                        </p>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-4 text-sm font-black text-slate-950 shadow-sm hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {processing ? (
                                        <>
                                            <Loader2 className="h-5 w-5 animate-spin" />
                                            Checking...
                                        </>
                                    ) : (
                                        <>
                                            <Search className="h-5 w-5" />
                                            Check Status
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>

                        <div className="space-y-6">
                            {searched && errorMessage && (
                                <div className="rounded-3xl border border-red-200 bg-red-50 p-6">
                                    <div className="flex items-start gap-3">
                                        <AlertCircle className="mt-1 h-6 w-6 text-red-600" />
                                        <div>
                                            <h3 className="text-lg font-black text-red-800">
                                                Booking Not Found
                                            </h3>
                                            <p className="mt-2 text-sm leading-6 text-red-700">
                                                {errorMessage}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {!searched && (
                                <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
                                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-teal-700">
                                        <Search className="h-8 w-8" />
                                    </div>

                                    <h3 className="mt-4 text-xl font-black text-slate-900">
                                        Enter your details to view booking status
                                    </h3>

                                    <p className="mt-2 text-sm leading-6 text-slate-500">
                                        Your booking summary will appear here after verification.
                                    </p>
                                </div>
                            )}

                            {booking && (
                                <>
                                    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                                        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                                            <div>
                                                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-emerald-700">
                                                    <CheckCircle2 className="h-4 w-4" />
                                                    Booking Found
                                                </div>

                                                <h2 className="mt-4 text-2xl font-black text-slate-900">
                                                    {booking.package_title}
                                                </h2>

                                                <p className="mt-2 text-sm text-slate-500">
                                                    Booking Reference: {booking.uuid}
                                                </p>
                                            </div>

                                            <div className="flex flex-wrap gap-2">
                                                <StatusBadge status={booking.booking_status} />
                                                <StatusBadge status={booking.payment_status} />
                                            </div>
                                        </div>

                                        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                                            <InfoCard
                                                icon={UserRound}
                                                label="Customer"
                                                value={booking.customer_name}
                                            />

                                            <InfoCard
                                                icon={CalendarDays}
                                                label="Start Date"
                                                value={booking.travel_start_date}
                                            />

                                            <InfoCard
                                                icon={CalendarDays}
                                                label="End Date"
                                                value={booking.travel_end_date}
                                            />

                                            <InfoCard
                                                icon={Users}
                                                label="Adults"
                                                value={booking.adults}
                                            />

                                            <InfoCard
                                                icon={Users}
                                                label="Children"
                                                value={booking.children}
                                            />

                                            <InfoCard
                                                icon={Package}
                                                label="Package"
                                                value={booking.package_title}
                                            />
                                        </div>
                                    </div>

                                    {price && (
                                        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <h3 className="text-xl font-black text-slate-900">
                                                        Payment Summary
                                                    </h3>
                                                    <p className="mt-1 text-sm text-slate-500">
                                                        Latest booking plan and payment progress.
                                                    </p>
                                                </div>

                                                <CreditCard className="h-6 w-6 text-teal-700" />
                                            </div>

                                            <div className="mt-5 rounded-2xl bg-slate-50 p-4">
                                                <MoneyRow label="Final Price" currency={price.currency} value={price.final_price} />
                                                <MoneyRow label="Deposit Amount" currency={price.currency} value={price.deposit_amount} />
                                                <MoneyRow label="Paid Amount" currency={price.currency} value={price.paid_amount} />
                                                <MoneyRow label="Balance Amount" currency={price.currency} value={price.balance_amount} />
                                            </div>
                                        </div>
                                    )}

                                    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                                        <h3 className="text-xl font-black text-slate-900">
                                            Documents
                                        </h3>

                                        <p className="mt-1 text-sm text-slate-500">
                                            Only issued customer-visible documents are shown here.
                                        </p>

                                        {documents.length === 0 ? (
                                            <div className="mt-5 rounded-2xl bg-slate-50 p-5 text-sm font-semibold text-slate-500">
                                                No customer-visible documents are available yet.
                                            </div>
                                        ) : (
                                            <div className="mt-5 space-y-3">
                                                {documents.map((document) => (
                                                    <div
                                                        key={document.uuid}
                                                        className="flex flex-col gap-4 rounded-2xl border border-slate-200 p-4 md:flex-row md:items-center md:justify-between"
                                                    >
                                                        <div>
                                                            <p className="font-black text-slate-900">
                                                                {document.title}
                                                            </p>
                                                            <p className="mt-1 text-sm text-slate-500">
                                                                {document.document_number} • Issued: {document.issue_date || 'N/A'}
                                                            </p>

                                                            {document.customer_visible_note && (
                                                                <p className="mt-2 text-sm leading-6 text-slate-600">
                                                                    {document.customer_visible_note}
                                                                </p>
                                                            )}
                                                        </div>

                                                        <a
                                                            href={document.download_url}
                                                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-2 text-sm font-black text-white hover:bg-teal-800"
                                                        >
                                                            <Download className="h-4 w-4" />
                                                            Download
                                                        </a>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-6 shadow-sm">
                                        <div className="flex items-center justify-between gap-4">
                                            <div>
                                                <h3 className="text-xl font-black text-emerald-950">
                                                    Invoice / Receipt Documents
                                                </h3>

                                                <p className="mt-1 text-sm font-semibold text-emerald-700">
                                                    Download customer-visible financial documents for this booking.
                                                </p>
                                            </div>

                                            <ReceiptText className="h-6 w-6 text-emerald-700" />
                                        </div>

                                        {financialDocuments.length === 0 ? (
                                            <div className="mt-5 rounded-2xl bg-white p-5 text-sm font-semibold text-slate-500 shadow-sm ring-1 ring-emerald-100">
                                                No invoice or receipt documents are available yet.
                                            </div>
                                        ) : (
                                            <div className="mt-5 space-y-3">
                                                {financialDocuments.map((document) => (
                                                    <FinancialDocumentCard
                                                        key={document.uuid}
                                                        document={document}
                                                    />
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                                        <h3 className="text-xl font-black text-slate-900">
                                            Updates
                                        </h3>

                                        <p className="mt-1 text-sm text-slate-500">
                                            Customer-visible booking communication updates.
                                        </p>

                                        {communications.length === 0 ? (
                                            <div className="mt-5 rounded-2xl bg-slate-50 p-5 text-sm font-semibold text-slate-500">
                                                No public communication updates yet.
                                            </div>
                                        ) : (
                                            <div className="mt-5 space-y-3">
                                                {communications.map((communication) => (
                                                    <div
                                                        key={communication.uuid}
                                                        className="rounded-2xl border border-slate-200 p-4"
                                                    >
                                                        <div className="flex items-start gap-3">
                                                            <div className="rounded-xl bg-amber-50 p-2 text-amber-700">
                                                                <MessageSquare className="h-5 w-5" />
                                                            </div>

                                                            <div>
                                                                <p className="font-black text-slate-900">
                                                                    {communication.subject || 'Booking Update'}
                                                                </p>

                                                                <p className="mt-1 text-xs font-bold uppercase tracking-wide text-slate-400">
                                                                    {communication.date}
                                                                </p>

                                                                {communication.message && (
                                                                    <p className="mt-3 whitespace-pre-line text-sm leading-6 text-slate-600">
                                                                        {communication.message}
                                                                    </p>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
