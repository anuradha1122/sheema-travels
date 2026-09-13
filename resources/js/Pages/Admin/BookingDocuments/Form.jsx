import { Link } from '@inertiajs/react';
import {
    ArrowLeft,
    CalendarDays,
    FileText,
    Hotel,
    PackageCheck,
    ReceiptText,
    Save,
    UserRound,
} from 'lucide-react';
import { useEffect, useMemo } from 'react';

export default function Form({
    mode = 'create',
    form,
    bookings = [],
    users = [],
    documentTypes = {},
    statuses = {},
    existingDocument = null,
    onSubmit,
}) {
    const selectedBooking = useMemo(() => {
        return bookings.find((booking) => Number(booking.id) === Number(form.data.tour_booking_id));
    }, [bookings, form.data.tour_booking_id]);

    const selectedPlan = selectedBooking?.booking_plan ?? null;
    const selectedPayments = selectedBooking?.booking_payments ?? [];

    const selectedPayment = useMemo(() => {
        return selectedPayments.find((payment) => Number(payment.id) === Number(form.data.booking_payment_id));
    }, [selectedPayments, form.data.booking_payment_id]);

    const tourPackage = selectedBooking?.tour_package ?? null;

    useEffect(() => {
        if (selectedBooking?.booking_plan?.id && !form.data.booking_plan_id) {
            form.setData('booking_plan_id', selectedBooking.booking_plan.id);
        }
    }, [selectedBooking?.id]);

    const existingFileUrl = existingDocument?.generated_file_url;

    return (
        <div className="py-6">
            <div className="mx-auto max-w-7xl space-y-6 sm:px-6 lg:px-8">
                <div>
                    <Link
                        href={route('admin.booking-documents.index')}
                        className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Documents
                    </Link>
                </div>

                <form onSubmit={onSubmit} className="space-y-6">
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900">
                            <UserRound className="h-5 w-5 text-indigo-600" />
                            Booking Relationship
                        </h3>

                        <div className="grid gap-5 md:grid-cols-3">
                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Tour Booking <span className="text-red-500">*</span>
                                </label>

                                <select
                                    value={form.data.tour_booking_id}
                                    onChange={(event) => {
                                        form.setData({
                                            ...form.data,
                                            tour_booking_id: event.target.value,
                                            booking_plan_id: '',
                                            booking_payment_id: '',
                                        });
                                    }}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                >
                                    <option value="">Select booking</option>
                                    {bookings.map((booking) => (
                                        <option key={booking.id} value={booking.id}>
                                            #{booking.id} - {booking.customer_name || 'Customer'} - {booking.tour_package?.title || 'Package'}
                                        </option>
                                    ))}
                                </select>

                                {form.errors.tour_booking_id && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.tour_booking_id}</p>
                                )}
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Booking Plan
                                </label>

                                <select
                                    value={form.data.booking_plan_id}
                                    onChange={(event) => form.setData('booking_plan_id', event.target.value)}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                >
                                    <option value="">No plan selected</option>
                                    {selectedPlan && (
                                        <option value={selectedPlan.id}>
                                            Plan #{selectedPlan.id} - {selectedPlan.status}
                                        </option>
                                    )}
                                </select>

                                {form.errors.booking_plan_id && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.booking_plan_id}</p>
                                )}
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Booking Payment
                                </label>

                                <select
                                    value={form.data.booking_payment_id}
                                    onChange={(event) => form.setData('booking_payment_id', event.target.value)}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                >
                                    <option value="">No payment selected</option>
                                    {selectedPayments.map((payment) => (
                                        <option key={payment.id} value={payment.id}>
                                            #{payment.id} - {payment.payment_type} - {payment.currency} {payment.amount}
                                        </option>
                                    ))}
                                </select>

                                {form.errors.booking_payment_id && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.booking_payment_id}</p>
                                )}
                            </div>
                        </div>

                        {selectedBooking && (
                            <div className="mt-6 grid gap-4 lg:grid-cols-4">
                                <InfoCard
                                    icon={UserRound}
                                    title="Customer Details"
                                    lines={[
                                        ['Name', selectedBooking.customer_name],
                                        ['Email', selectedBooking.customer_email],
                                        ['Phone', selectedBooking.customer_phone],
                                        ['Country', selectedBooking.customer_country],
                                        ['Travel Date', selectedBooking.travel_date],
                                        ['Guests', `${selectedBooking.adults ?? 0} adults, ${selectedBooking.children ?? 0} children`],
                                    ]}
                                />

                                <InfoCard
                                    icon={PackageCheck}
                                    title="Selected Package"
                                    lines={[
                                        ['Package', tourPackage?.title],
                                        ['Duration', `${tourPackage?.duration_days ?? '-'} days / ${tourPackage?.duration_nights ?? '-'} nights`],
                                        ['Base Price', `${tourPackage?.currency ?? 'USD'} ${tourPackage?.starting_price ?? '-'}`],
                                    ]}
                                />

                                <InfoCard
                                    icon={Hotel}
                                    title="Booking Plan Summary"
                                    lines={[
                                        ['Plan Status', selectedPlan?.status],
                                        ['Final Price', selectedPlan ? `${selectedPlan.currency} ${selectedPlan.final_price ?? '-'}` : '-'],
                                        ['Deposit', selectedPlan ? `${selectedPlan.currency} ${selectedPlan.deposit_amount ?? '-'}` : '-'],
                                        ['Balance', selectedPlan ? `${selectedPlan.currency} ${selectedPlan.balance_amount ?? '-'}` : '-'],
                                    ]}
                                />

                                <InfoCard
                                    icon={ReceiptText}
                                    title="Payment Summary"
                                    lines={[
                                        ['Payment Type', selectedPayment?.payment_type],
                                        ['Status', selectedPayment?.status],
                                        ['Amount', selectedPayment ? `${selectedPayment.currency} ${selectedPayment.amount}` : '-'],
                                        ['Reference', selectedPayment?.transaction_reference],
                                    ]}
                                />
                            </div>
                        )}
                    </div>

                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900">
                            <FileText className="h-5 w-5 text-indigo-600" />
                            Document Details
                        </h3>

                        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                            <SelectField
                                label="Document Type"
                                required
                                value={form.data.document_type}
                                onChange={(value) => form.setData('document_type', value)}
                                options={documentTypes}
                                error={form.errors.document_type}
                            />

                            <SelectField
                                label="Status"
                                required
                                value={form.data.status}
                                onChange={(value) => form.setData('status', value)}
                                options={statuses}
                                error={form.errors.status}
                            />

                            <div className="lg:col-span-2">
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Document Title <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={form.data.title}
                                    onChange={(event) => form.setData('title', event.target.value)}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    placeholder="Booking Confirmation, Travel Voucher..."
                                />
                                {form.errors.title && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.title}</p>
                                )}
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Document Number
                                </label>
                                <input
                                    type="text"
                                    value={form.data.document_number}
                                    onChange={(event) => form.setData('document_number', event.target.value)}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    placeholder="Leave blank for auto number"
                                />
                                {form.errors.document_number && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.document_number}</p>
                                )}
                            </div>

                            <DateField
                                label="Issue Date"
                                value={form.data.issue_date}
                                onChange={(value) => form.setData('issue_date', value)}
                                error={form.errors.issue_date}
                            />

                            <DateField
                                label="Valid From"
                                value={form.data.valid_from}
                                onChange={(value) => form.setData('valid_from', value)}
                                error={form.errors.valid_from}
                            />

                            <DateField
                                label="Valid Until"
                                value={form.data.valid_until}
                                onChange={(value) => form.setData('valid_until', value)}
                                error={form.errors.valid_until}
                            />
                        </div>
                    </div>

                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900">
                            <CalendarDays className="h-5 w-5 text-indigo-600" />
                            Issue / Sent Details
                        </h3>

                        <div className="grid gap-5 md:grid-cols-2">
                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Issued By
                                </label>
                                <select
                                    value={form.data.issued_by}
                                    onChange={(event) => form.setData('issued_by', event.target.value)}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                >
                                    <option value="">Auto / Not issued</option>
                                    {users.map((user) => (
                                        <option key={user.id} value={user.id}>
                                            {user.name} ({user.email})
                                        </option>
                                    ))}
                                </select>

                                {form.errors.issued_by && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.issued_by}</p>
                                )}
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Sent At
                                </label>
                                <input
                                    type="datetime-local"
                                    value={form.data.sent_at}
                                    onChange={(event) => form.setData('sent_at', event.target.value)}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                />

                                {form.errors.sent_at && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.sent_at}</p>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <h3 className="mb-4 text-lg font-semibold text-gray-900">
                            Document Content / Notes
                        </h3>

                        <div className="grid gap-5 md:grid-cols-2">
                            <div className="md:col-span-2">
                                <TextareaField
                                    label="Document Content / Notes"
                                    value={form.data.document_content}
                                    onChange={(value) => form.setData('document_content', value)}
                                    error={form.errors.document_content}
                                    rows={8}
                                />
                            </div>

                            <TextareaField
                                label="Customer Visible Note"
                                value={form.data.customer_visible_note}
                                onChange={(value) => form.setData('customer_visible_note', value)}
                                error={form.errors.customer_visible_note}
                            />

                            <TextareaField
                                label="Internal Admin Note"
                                value={form.data.internal_admin_note}
                                onChange={(value) => form.setData('internal_admin_note', value)}
                                error={form.errors.internal_admin_note}
                            />
                        </div>
                    </div>

                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900">
                            <FileText className="h-5 w-5 text-indigo-600" />
                            PDF / File Upload
                        </h3>

                        {existingFileUrl && (
                            <div className="mb-4 rounded-xl border border-gray-100 bg-gray-50 p-4">
                                <a
                                    href={existingFileUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-sm font-semibold text-indigo-600 hover:text-indigo-800"
                                >
                                    View current document file
                                </a>

                                <label className="mt-3 flex items-center gap-2 text-sm text-gray-700">
                                    <input
                                        type="checkbox"
                                        checked={Boolean(form.data.remove_document_file)}
                                        onChange={(event) => form.setData('remove_document_file', event.target.checked)}
                                        className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                    />
                                    Remove current file
                                </label>
                            </div>
                        )}

                        <input
                            type="file"
                            accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx"
                            onChange={(event) => form.setData('document_file', event.target.files[0])}
                            className="block w-full rounded-xl border border-gray-300 text-sm text-gray-700 file:mr-4 file:border-0 file:bg-indigo-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-indigo-700 hover:file:bg-indigo-100"
                        />

                        <p className="mt-2 text-xs text-gray-500">
                            Allowed: PDF, JPG, PNG, WEBP, DOC, DOCX. Max 10MB.
                        </p>

                        {form.errors.document_file && (
                            <p className="mt-1 text-sm text-red-600">{form.errors.document_file}</p>
                        )}
                    </div>

                    <div className="flex items-center justify-end gap-3 rounded-2xl bg-white p-6 shadow-sm">
                        <Link
                            href={route('admin.booking-documents.index')}
                            className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={form.processing}
                            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-60"
                        >
                            <Save className="h-4 w-4" />
                            {form.processing
                                ? 'Saving...'
                                : mode === 'create'
                                    ? 'Create Document'
                                    : 'Update Document'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

function InfoCard({ icon: Icon, title, lines = [] }) {
    return (
        <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
            <h4 className="mb-3 flex items-center gap-2 font-semibold text-gray-900">
                <Icon className="h-4 w-4 text-indigo-600" />
                {title}
            </h4>

            <div className="space-y-1 text-sm text-gray-600">
                {lines.map(([label, value]) => (
                    <p key={label}>
                        <span className="font-medium text-gray-800">{label}:</span>{' '}
                        {value || '-'}
                    </p>
                ))}
            </div>
        </div>
    );
}

function SelectField({
    label,
    value,
    onChange,
    options = {},
    error,
    required = false,
}) {
    return (
        <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
                {label} {required && <span className="text-red-500">*</span>}
            </label>

            <select
                value={value}
                onChange={(event) => onChange(event.target.value)}
                className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            >
                {Object.entries(options).map(([key, optionLabel]) => (
                    <option key={key} value={key}>
                        {optionLabel}
                    </option>
                ))}
            </select>

            {error && (
                <p className="mt-1 text-sm text-red-600">{error}</p>
            )}
        </div>
    );
}

function DateField({ label, value, onChange, error }) {
    return (
        <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
                {label}
            </label>

            <input
                type="date"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />

            {error && (
                <p className="mt-1 text-sm text-red-600">{error}</p>
            )}
        </div>
    );
}

function TextareaField({
    label,
    value,
    onChange,
    error,
    rows = 5,
}) {
    return (
        <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
                {label}
            </label>

            <textarea
                rows={rows}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />

            {error && (
                <p className="mt-1 text-sm text-red-600">{error}</p>
            )}
        </div>
    );
}
