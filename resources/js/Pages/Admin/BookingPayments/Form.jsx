import { Link } from '@inertiajs/react';
import {
    ArrowLeft,
    CreditCard,
    FileText,
    Hotel,
    PackageCheck,
    Save,
    UserRound,
    Wallet,
} from 'lucide-react';
import { useEffect, useMemo } from 'react';

export default function Form({
    mode = 'create',
    form,
    bookings = [],
    users = [],
    paymentTypes = {},
    statuses = {},
    paymentMethods = {},
    currencies = {},
    existingPayment = null,
    onSubmit,
}) {
    const selectedBooking = useMemo(() => {
        return bookings.find((booking) => Number(booking.id) === Number(form.data.tour_booking_id));
    }, [bookings, form.data.tour_booking_id]);

    const selectedPlan = selectedBooking?.booking_plan ?? null;
    const tourPackage = selectedBooking?.tour_package ?? null;

    useEffect(() => {
        if (selectedBooking?.booking_plan?.id && !form.data.booking_plan_id) {
            form.setData('booking_plan_id', selectedBooking.booking_plan.id);
        }
    }, [selectedBooking?.id]);

    const proofUrl = existingPayment?.payment_proof_url;

    return (
        <div className="py-6">
            <div className="mx-auto max-w-7xl space-y-6 sm:px-6 lg:px-8">
                <div>
                    <Link
                        href={route('admin.booking-payments.index')}
                        className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Payments
                    </Link>
                </div>

                <form onSubmit={onSubmit} className="space-y-6">
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900">
                            <UserRound className="h-5 w-5 text-indigo-600" />
                            Booking Selection
                        </h3>

                        <div className="grid gap-5 md:grid-cols-2">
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
                        </div>

                        {selectedBooking && (
                            <div className="mt-6 grid gap-4 lg:grid-cols-3">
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
                                    title="Booking Plan Price Summary"
                                    lines={[
                                        ['Plan Status', selectedPlan?.status],
                                        ['Final Price', selectedPlan ? `${selectedPlan.currency} ${selectedPlan.final_price ?? '-'}` : '-'],
                                        ['Deposit', selectedPlan ? `${selectedPlan.currency} ${selectedPlan.deposit_amount ?? '-'}` : '-'],
                                        ['Balance', selectedPlan ? `${selectedPlan.currency} ${selectedPlan.balance_amount ?? '-'}` : '-'],
                                    ]}
                                />
                            </div>
                        )}
                    </div>

                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900">
                            <Wallet className="h-5 w-5 text-indigo-600" />
                            Payment Details
                        </h3>

                        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                            <SelectField
                                label="Payment Type"
                                required
                                value={form.data.payment_type}
                                onChange={(value) => form.setData('payment_type', value)}
                                options={paymentTypes}
                                error={form.errors.payment_type}
                            />

                            <SelectField
                                label="Status"
                                required
                                value={form.data.status}
                                onChange={(value) => form.setData('status', value)}
                                options={statuses}
                                error={form.errors.status}
                            />

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Amount <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    value={form.data.amount}
                                    onChange={(event) => form.setData('amount', event.target.value)}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                />
                                {form.errors.amount && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.amount}</p>
                                )}
                            </div>

                            <SelectField
                                label="Currency"
                                required
                                value={form.data.currency}
                                onChange={(value) => form.setData('currency', value)}
                                options={currencies}
                                error={form.errors.currency}
                            />

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Payment Date
                                </label>
                                <input
                                    type="date"
                                    value={form.data.payment_date}
                                    onChange={(event) => form.setData('payment_date', event.target.value)}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                />
                                {form.errors.payment_date && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.payment_date}</p>
                                )}
                            </div>

                            <SelectField
                                label="Payment Method"
                                value={form.data.payment_method}
                                onChange={(value) => form.setData('payment_method', value)}
                                options={paymentMethods}
                                error={form.errors.payment_method}
                                placeholder="Select method"
                            />

                            <div className="lg:col-span-2">
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Transaction / Reference Number
                                </label>
                                <input
                                    type="text"
                                    value={form.data.transaction_reference}
                                    onChange={(event) => form.setData('transaction_reference', event.target.value)}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    placeholder="Bank slip number, transaction ID..."
                                />
                                {form.errors.transaction_reference && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.transaction_reference}</p>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900">
                            <FileText className="h-5 w-5 text-indigo-600" />
                            Payment Proof
                        </h3>

                        {proofUrl && (
                            <div className="mb-4 rounded-xl border border-gray-100 bg-gray-50 p-4">
                                <a
                                    href={proofUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-sm font-semibold text-indigo-600 hover:text-indigo-800"
                                >
                                    View current proof
                                </a>

                                <label className="mt-3 flex items-center gap-2 text-sm text-gray-700">
                                    <input
                                        type="checkbox"
                                        checked={Boolean(form.data.remove_payment_proof)}
                                        onChange={(event) => form.setData('remove_payment_proof', event.target.checked)}
                                        className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                    />
                                    Remove current proof
                                </label>
                            </div>
                        )}

                        <input
                            type="file"
                            accept=".jpg,.jpeg,.png,.pdf,.webp"
                            onChange={(event) => form.setData('payment_proof', event.target.files[0])}
                            className="block w-full rounded-xl border border-gray-300 text-sm text-gray-700 file:mr-4 file:border-0 file:bg-indigo-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-indigo-700 hover:file:bg-indigo-100"
                        />

                        <p className="mt-2 text-xs text-gray-500">
                            Allowed: JPG, PNG, WEBP, PDF. Max 5MB.
                        </p>

                        {form.errors.payment_proof && (
                            <p className="mt-1 text-sm text-red-600">{form.errors.payment_proof}</p>
                        )}
                    </div>

                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900">
                            <CreditCard className="h-5 w-5 text-indigo-600" />
                            Verification
                        </h3>

                        <div className="grid gap-5 md:grid-cols-2">
                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Verified By
                                </label>
                                <select
                                    value={form.data.verified_by}
                                    onChange={(event) => form.setData('verified_by', event.target.value)}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                >
                                    <option value="">Auto / Not verified</option>
                                    {users.map((user) => (
                                        <option key={user.id} value={user.id}>
                                            {user.name} ({user.email})
                                        </option>
                                    ))}
                                </select>
                                {form.errors.verified_by && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.verified_by}</p>
                                )}
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Verified At
                                </label>
                                <input
                                    type="datetime-local"
                                    value={form.data.verified_at}
                                    onChange={(event) => form.setData('verified_at', event.target.value)}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                />
                                {form.errors.verified_at && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.verified_at}</p>
                                )}
                            </div>

                            <TextareaField
                                label="Admin Verification Note"
                                value={form.data.admin_verification_note}
                                onChange={(value) => form.setData('admin_verification_note', value)}
                                error={form.errors.admin_verification_note}
                            />

                            <TextareaField
                                label="Internal Note"
                                value={form.data.internal_note}
                                onChange={(value) => form.setData('internal_note', value)}
                                error={form.errors.internal_note}
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-end gap-3 rounded-2xl bg-white p-6 shadow-sm">
                        <Link
                            href={route('admin.booking-payments.index')}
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
                                    ? 'Create Payment'
                                    : 'Update Payment'}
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
    placeholder = null,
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
                {placeholder && <option value="">{placeholder}</option>}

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
