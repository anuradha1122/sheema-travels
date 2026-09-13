import { Link } from '@inertiajs/react';
import {
    ArrowLeft,
    CheckCircle2,
    ClipboardCheck,
    Hotel,
    Plus,
    Save,
    Trash2,
    UserRound,
    Wallet,
} from 'lucide-react';
import { useMemo } from 'react';

export default function Form({
    mode = 'create',
    form,
    bookings = [],
    users = [],
    statuses = {},
    currencies = {},
    onSubmit,
}) {
    const selectedBooking = useMemo(() => {
        return bookings.find((booking) => Number(booking.id) === Number(form.data.tour_booking_id));
    }, [bookings, form.data.tour_booking_id]);

    const tourPackage = selectedBooking?.tour_package;
    const hotelOption = selectedBooking?.selected_hotel_option;
    const vehicleOption = selectedBooking?.selected_vehicle_option;

    const setChecklistItem = (index, key, value) => {
        const next = [...(form.data.admin_checklist ?? [])];
        next[index] = {
            ...next[index],
            [key]: value,
        };

        form.setData('admin_checklist', next);
    };

    const addChecklistItem = () => {
        form.setData('admin_checklist', [
            ...(form.data.admin_checklist ?? []),
            {
                label: '',
                checked: false,
            },
        ]);
    };

    const removeChecklistItem = (index) => {
        const next = [...(form.data.admin_checklist ?? [])];
        next.splice(index, 1);
        form.setData('admin_checklist', next);
    };

    const moneyLabel = (option) => {
        if (!option) return '-';

        if (option.price_type === 'included') {
            return 'Included';
        }

        return `+${option.currency ?? 'USD'} ${option.extra_price ?? '0.00'} ${
            option.price_type === 'per_person' ? '/ PP' : '/ Booking'
        }`;
    };

    return (
        <div className="py-6">
            <div className="mx-auto max-w-7xl space-y-6 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between">
                    <Link
                        href={route('admin.booking-plans.index')}
                        className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Plans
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
                                    onChange={(event) => form.setData('tour_booking_id', event.target.value)}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                >
                                    <option value="">Select booking</option>
                                    {bookings.map((booking) => (
                                        <option key={booking.id} value={booking.id}>
                                            #{booking.id} - {booking.customer_name} - {booking.tour_package?.title ?? 'Package'}
                                        </option>
                                    ))}
                                </select>
                                {form.errors.tour_booking_id && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.tour_booking_id}</p>
                                )}
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Assigned Admin
                                </label>
                                <select
                                    value={form.data.assigned_user_id}
                                    onChange={(event) => form.setData('assigned_user_id', event.target.value)}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                >
                                    <option value="">Not assigned</option>
                                    {users.map((user) => (
                                        <option key={user.id} value={user.id}>
                                            {user.name} ({user.email})
                                        </option>
                                    ))}
                                </select>
                                {form.errors.assigned_user_id && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.assigned_user_id}</p>
                                )}
                            </div>
                        </div>

                        {selectedBooking && (
                            <div className="mt-6 grid gap-4 lg:grid-cols-3">
                                <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
                                    <h4 className="mb-2 font-semibold text-gray-900">Customer Details</h4>
                                    <div className="space-y-1 text-sm text-gray-600">
                                        <p><span className="font-medium text-gray-800">Name:</span> {selectedBooking.customer_name}</p>
                                        <p><span className="font-medium text-gray-800">Email:</span> {selectedBooking.customer_email}</p>
                                        <p><span className="font-medium text-gray-800">Phone:</span> {selectedBooking.customer_phone}</p>
                                        <p><span className="font-medium text-gray-800">Country:</span> {selectedBooking.customer_country ?? '-'}</p>
                                        <p><span className="font-medium text-gray-800">Travel Date:</span> {selectedBooking.travel_date ?? '-'}</p>
                                        <p><span className="font-medium text-gray-800">Guests:</span> {selectedBooking.adults ?? 0} adults, {selectedBooking.children ?? 0} children</p>
                                    </div>
                                </div>

                                <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
                                    <h4 className="mb-2 font-semibold text-gray-900">Selected Package</h4>
                                    <div className="space-y-1 text-sm text-gray-600">
                                        <p className="font-medium text-gray-900">{tourPackage?.title ?? '-'}</p>
                                        <p>Duration: {tourPackage?.duration_days ?? '-'} days / {tourPackage?.duration_nights ?? '-'} nights</p>
                                        <p>Base Price: {tourPackage?.currency ?? 'USD'} {tourPackage?.starting_price ?? '-'}</p>
                                    </div>
                                </div>

                                <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
                                    <h4 className="mb-2 font-semibold text-gray-900">Customer Message</h4>
                                    <p className="text-sm text-gray-600">
                                        {selectedBooking.message || 'No message provided. A rare moment of peace.'}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>

                    {selectedBooking && (
                        <div className="grid gap-6 lg:grid-cols-2">
                            <div className="rounded-2xl bg-white p-6 shadow-sm">
                                <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900">
                                    <Hotel className="h-5 w-5 text-indigo-600" />
                                    Selected Hotel Option
                                </h3>

                                {hotelOption ? (
                                    <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-4">
                                        <h4 className="font-semibold text-gray-900">{hotelOption.title}</h4>
                                        <p className="mt-1 text-sm text-gray-600">{hotelOption.subtitle}</p>
                                        <p className="mt-1 text-sm text-gray-600">
                                            Stars: {hotelOption.star_rating ?? '-'}
                                        </p>
                                        <p className="mt-2 font-semibold text-indigo-700">{moneyLabel(hotelOption)}</p>
                                    </div>
                                ) : (
                                    <p className="text-sm text-gray-500">No hotel option selected.</p>
                                )}
                            </div>

                            <div className="rounded-2xl bg-white p-6 shadow-sm">
                                <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900">
                                    <ClipboardCheck className="h-5 w-5 text-indigo-600" />
                                    Selected Vehicle Option
                                </h3>

                                {vehicleOption ? (
                                    <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-4">
                                        <h4 className="font-semibold text-gray-900">{vehicleOption.title}</h4>
                                        <p className="mt-1 text-sm text-gray-600">{vehicleOption.subtitle}</p>
                                        <p className="mt-1 text-sm text-gray-600">
                                            Capacity: {vehicleOption.capacity ?? '-'}
                                        </p>
                                        <p className="mt-2 font-semibold text-indigo-700">{moneyLabel(vehicleOption)}</p>
                                    </div>
                                ) : (
                                    <p className="text-sm text-gray-500">No vehicle option selected.</p>
                                )}
                            </div>
                        </div>
                    )}

                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <h3 className="mb-4 text-lg font-semibold text-gray-900">
                            Planning Status & Pickup Details
                        </h3>

                        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Status <span className="text-red-500">*</span>
                                </label>
                                <select
                                    value={form.data.status}
                                    onChange={(event) => form.setData('status', event.target.value)}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                >
                                    {Object.entries(statuses).map(([value, label]) => (
                                        <option key={value} value={value}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                                {form.errors.status && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.status}</p>
                                )}
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Pickup Date
                                </label>
                                <input
                                    type="date"
                                    value={form.data.pickup_date}
                                    onChange={(event) => form.setData('pickup_date', event.target.value)}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                />
                                {form.errors.pickup_date && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.pickup_date}</p>
                                )}
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Pickup Time
                                </label>
                                <input
                                    type="time"
                                    value={form.data.pickup_time}
                                    onChange={(event) => form.setData('pickup_time', event.target.value)}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                />
                                {form.errors.pickup_time && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.pickup_time}</p>
                                )}
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Currency
                                </label>
                                <select
                                    value={form.data.currency}
                                    onChange={(event) => form.setData('currency', event.target.value)}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                >
                                    {Object.entries(currencies).map(([value, label]) => (
                                        <option key={value} value={value}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                                {form.errors.currency && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.currency}</p>
                                )}
                            </div>

                            <div className="md:col-span-2">
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Pickup Location
                                </label>
                                <input
                                    type="text"
                                    value={form.data.pickup_location}
                                    onChange={(event) => form.setData('pickup_location', event.target.value)}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    placeholder="Airport, hotel, city..."
                                />
                                {form.errors.pickup_location && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.pickup_location}</p>
                                )}
                            </div>

                            <div className="md:col-span-2">
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Dropoff Location
                                </label>
                                <input
                                    type="text"
                                    value={form.data.dropoff_location}
                                    onChange={(event) => form.setData('dropoff_location', event.target.value)}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    placeholder="Final hotel, airport, city..."
                                />
                                {form.errors.dropoff_location && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.dropoff_location}</p>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900">
                            <Wallet className="h-5 w-5 text-indigo-600" />
                            Pricing
                        </h3>

                        <div className="grid gap-5 md:grid-cols-3">
                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Final Price
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    value={form.data.final_price}
                                    onChange={(event) => form.setData('final_price', event.target.value)}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                />
                                {form.errors.final_price && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.final_price}</p>
                                )}
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Deposit Amount
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    value={form.data.deposit_amount}
                                    onChange={(event) => form.setData('deposit_amount', event.target.value)}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                />
                                {form.errors.deposit_amount && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.deposit_amount}</p>
                                )}
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Balance Amount
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    value={form.data.balance_amount}
                                    onChange={(event) => form.setData('balance_amount', event.target.value)}
                                    className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                />
                                {form.errors.balance_amount && (
                                    <p className="mt-1 text-sm text-red-600">{form.errors.balance_amount}</p>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <h3 className="mb-4 text-lg font-semibold text-gray-900">
                            Internal Planning Notes
                        </h3>

                        <div className="grid gap-5 md:grid-cols-2">
                            <TextareaField
                                label="Internal Itinerary Notes"
                                value={form.data.internal_itinerary_notes}
                                onChange={(value) => form.setData('internal_itinerary_notes', value)}
                                error={form.errors.internal_itinerary_notes}
                            />

                            <TextareaField
                                label="Hotel Notes"
                                value={form.data.hotel_notes}
                                onChange={(value) => form.setData('hotel_notes', value)}
                                error={form.errors.hotel_notes}
                            />

                            <TextareaField
                                label="Vehicle Notes"
                                value={form.data.vehicle_notes}
                                onChange={(value) => form.setData('vehicle_notes', value)}
                                error={form.errors.vehicle_notes}
                            />

                            <TextareaField
                                label="Meal Notes"
                                value={form.data.meal_notes}
                                onChange={(value) => form.setData('meal_notes', value)}
                                error={form.errors.meal_notes}
                            />

                            <TextareaField
                                label="Special Arrangement Notes"
                                value={form.data.special_arrangement_notes}
                                onChange={(value) => form.setData('special_arrangement_notes', value)}
                                error={form.errors.special_arrangement_notes}
                            />

                            <TextareaField
                                label="Internal Admin Note"
                                value={form.data.internal_admin_note}
                                onChange={(value) => form.setData('internal_admin_note', value)}
                                error={form.errors.internal_admin_note}
                            />

                            <div className="md:col-span-2">
                                <TextareaField
                                    label="Customer Visible Note"
                                    value={form.data.customer_visible_note}
                                    onChange={(value) => form.setData('customer_visible_note', value)}
                                    error={form.errors.customer_visible_note}
                                    rows={4}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <div className="mb-4 flex items-center justify-between gap-4">
                            <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
                                <CheckCircle2 className="h-5 w-5 text-indigo-600" />
                                Admin Checklist
                            </h3>

                            <button
                                type="button"
                                onClick={addChecklistItem}
                                className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                            >
                                <Plus className="h-4 w-4" />
                                Add Item
                            </button>
                        </div>

                        <div className="space-y-3">
                            {(form.data.admin_checklist ?? []).map((item, index) => (
                                <div key={index} className="flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50 p-3">
                                    <input
                                        type="checkbox"
                                        checked={Boolean(item.checked)}
                                        onChange={(event) => setChecklistItem(index, 'checked', event.target.checked)}
                                        className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                    />

                                    <input
                                        type="text"
                                        value={item.label ?? ''}
                                        onChange={(event) => setChecklistItem(index, 'label', event.target.value)}
                                        className="flex-1 rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                        placeholder="Checklist item"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => removeChecklistItem(index)}
                                        className="rounded-lg p-2 text-red-600 transition hover:bg-red-50"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            ))}

                            {(form.data.admin_checklist ?? []).length === 0 && (
                                <p className="rounded-xl bg-gray-50 p-4 text-sm text-gray-500">
                                    No checklist items. Bold strategy.
                                </p>
                            )}
                        </div>

                        {form.errors.admin_checklist && (
                            <p className="mt-2 text-sm text-red-600">{form.errors.admin_checklist}</p>
                        )}
                    </div>

                    <div className="flex items-center justify-end gap-3 rounded-2xl bg-white p-6 shadow-sm">
                        <Link
                            href={route('admin.booking-plans.index')}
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
                                    ? 'Create Plan'
                                    : 'Update Plan'}
                        </button>
                    </div>
                </form>
            </div>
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
