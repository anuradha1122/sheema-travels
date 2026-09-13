import AdminLayout from '@/Layouts/AdminLayout';
import {
    Head,
    Link,
    router,
    useForm,
    usePage,
} from '@inertiajs/react';
import {
    ArrowLeft,
    BadgePercent,
    BedDouble,
    Car,
    FileText,
    ReceiptText,
    Save,
    Trash2,
    Utensils,
} from 'lucide-react';

function formatMoney(value, currency = 'USD') {
    const amount = Number(value || 0);

    return `${currency} ${amount.toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;
}

function formatSelectedOption(option) {
    if (!option) {
        return 'Not selected';
    }

    if (
        option.price_type === 'included'
        || Number(option.extra_price || 0) <= 0
    ) {
        return `${option.title} — Included`;
    }

    const suffix =
        option.price_type === 'per_person'
            ? ' / PP'
            : option.price_type === 'per_booking'
                ? ' / booking'
                : '';

    return `${option.title} — +${option.currency || 'USD'} ${Number(
        option.extra_price
    ).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}${suffix}`;
}

function SelectedOptionCard({
    icon: Icon,
    title,
    option,
    fallback = null,
    tone = 'amber',
}) {
    const toneClasses = {
        amber: {
            wrapper: 'bg-amber-50 ring-amber-100',
            icon: 'bg-amber-100 text-amber-700',
            label: 'text-amber-700',
        },
        teal: {
            wrapper: 'bg-teal-50 ring-teal-100',
            icon: 'bg-teal-100 text-teal-700',
            label: 'text-teal-700',
        },
        emerald: {
            wrapper: 'bg-emerald-50 ring-emerald-100',
            icon: 'bg-emerald-100 text-emerald-700',
            label: 'text-emerald-700',
        },
        blue: {
            wrapper: 'bg-blue-50 ring-blue-100',
            icon: 'bg-blue-100 text-blue-700',
            label: 'text-blue-700',
        },
    };

    const classes =
        toneClasses[tone]
        || toneClasses.amber;

    return (
        <div
            className={`rounded-2xl p-5 ring-1 ${classes.wrapper}`}
        >
            <div className="flex items-start gap-4">
                <div
                    className={`rounded-xl p-3 ${classes.icon}`}
                >
                    <Icon className="h-5 w-5" />
                </div>

                <div className="min-w-0 flex-1">
                    <p
                        className={`text-xs font-bold uppercase tracking-wide ${classes.label}`}
                    >
                        {title}
                    </p>

                    <p className="mt-2 text-base font-semibold text-gray-900">
                        {option
                            ? formatSelectedOption(option)
                            : fallback || 'Not selected'}
                    </p>

                    {option?.subtitle && (
                        <p className="mt-1 text-sm text-gray-600">
                            {option.subtitle}
                        </p>
                    )}

                    {option?.description && (
                        <p className="mt-2 text-sm leading-6 text-gray-500">
                            {option.description}
                        </p>
                    )}

                    {option?.star_rating && (
                        <p className="mt-2 text-xs font-semibold text-gray-500">
                            Star Rating: {option.star_rating}
                        </p>
                    )}

                    {option?.capacity && (
                        <p className="mt-2 text-xs font-semibold text-gray-500">
                            Capacity: Up to {option.capacity} pax
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}

function PromoCodeCard({ tourBooking }) {
    if (!tourBooking?.promo_code) {
        return null;
    }

    const currency =
        tourBooking.currency || 'USD';

    return (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                    <div className="rounded-xl bg-emerald-100 p-3 text-emerald-700">
                        <BadgePercent className="h-5 w-5" />
                    </div>

                    <div>
                        <p className="text-xs font-black uppercase tracking-wide text-emerald-700">
                            Promo Code Applied
                        </p>

                        <h3 className="mt-2 text-lg font-black text-emerald-950">
                            {tourBooking.promo_code}
                        </h3>

                        <p className="mt-1 text-sm font-semibold text-emerald-700">
                            Customer used a discount code during booking.
                        </p>
                    </div>
                </div>

                <div className="rounded-2xl bg-white px-4 py-3 text-left shadow-sm ring-1 ring-emerald-100 sm:text-right">
                    <p className="text-xs font-bold uppercase tracking-wide text-emerald-600">
                        Discount
                    </p>

                    <p className="mt-1 text-xl font-black text-emerald-900">
                        {formatMoney(
                            tourBooking.promo_discount_amount,
                            currency
                        )}
                    </p>
                </div>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-3">
                <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-emerald-100">
                    <p className="text-xs font-bold uppercase tracking-wide text-gray-500">
                        Original Price
                    </p>

                    <p className="mt-2 text-base font-black text-gray-900">
                        {formatMoney(
                            tourBooking.original_price,
                            currency
                        )}
                    </p>
                </div>

                <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-emerald-100">
                    <p className="text-xs font-bold uppercase tracking-wide text-gray-500">
                        Discount Amount
                    </p>

                    <p className="mt-2 text-base font-black text-emerald-700">
                        -{' '}
                        {formatMoney(
                            tourBooking.promo_discount_amount,
                            currency
                        )}
                    </p>
                </div>

                <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-emerald-100">
                    <p className="text-xs font-bold uppercase tracking-wide text-gray-500">
                        Final Price
                    </p>

                    <p className="mt-2 text-base font-black text-gray-900">
                        {formatMoney(
                            tourBooking.final_price_after_discount,
                            currency
                        )}
                    </p>
                </div>
            </div>
        </div>
    );
}

function FinancialDocumentsCard({
    tourBooking,
}) {
    const documents =
        tourBooking.financial_documents || [];

    const generateInvoice = () => {
        router.post(
            route(
                'admin.tour-bookings.generate-invoice',
                tourBooking.uuid
            ),
            {},
            {
                preserveScroll: true,
            }
        );
    };

    const generateReceipt = () => {
        router.post(
            route(
                'admin.tour-bookings.generate-receipt',
                tourBooking.uuid
            ),
            {},
            {
                preserveScroll: true,
            }
        );
    };

    const destroyDocument = (document) => {
        if (
            !confirm(
                `Delete ${document.document_number}?`
            )
        ) {
            return;
        }

        router.delete(
            document.delete_url,
            {
                preserveScroll: true,
            }
        );
    };

    return (
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                        Invoice / Receipt Documents
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                        Generate and download financial PDF documents for this booking.
                    </p>
                </div>

                <div className="flex flex-wrap gap-2">
                    <button
                        type="button"
                        onClick={generateInvoice}
                        className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-gray-800"
                    >
                        <FileText className="h-4 w-4" />
                        Generate Invoice
                    </button>

                    <button
                        type="button"
                        onClick={generateReceipt}
                        className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
                    >
                        <ReceiptText className="h-4 w-4" />
                        Generate Receipt
                    </button>
                </div>
            </div>

            <div className="mt-5 overflow-x-auto rounded-xl border border-gray-100">
                <table className="min-w-full divide-y divide-gray-100 text-sm">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                                Document
                            </th>

                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                                Type
                            </th>

                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                                Amount
                            </th>

                            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                                Status
                            </th>

                            <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-gray-500">
                                Actions
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100 bg-white">
                        {documents.length > 0 ? (
                            documents.map(
                                (document) => (
                                    <tr
                                        key={
                                            document.uuid
                                        }
                                    >
                                        <td className="px-4 py-4">
                                            <p className="font-semibold text-gray-900">
                                                {
                                                    document.document_number
                                                }
                                            </p>

                                            <p className="mt-1 text-xs text-gray-500">
                                                Issue Date:{' '}
                                                {
                                                    document.issue_date
                                                    || '-'
                                                }
                                            </p>

                                            {document.customer_visible && (
                                                <p className="mt-1 text-xs font-semibold text-emerald-700">
                                                    Customer visible
                                                </p>
                                            )}
                                        </td>

                                        <td className="px-4 py-4">
                                            <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold capitalize text-indigo-700">
                                                {
                                                    document.document_type
                                                }
                                            </span>
                                        </td>

                                        <td className="px-4 py-4 text-xs font-semibold text-gray-600">
                                            <p>
                                                Final:{' '}
                                                {formatMoney(
                                                    document.final_amount,
                                                    document.currency
                                                )}
                                            </p>

                                            <p>
                                                Paid:{' '}
                                                {formatMoney(
                                                    document.paid_amount,
                                                    document.currency
                                                )}
                                            </p>

                                            <p>
                                                Balance:{' '}
                                                {formatMoney(
                                                    document.balance_amount,
                                                    document.currency
                                                )}
                                            </p>
                                        </td>

                                        <td className="px-4 py-4">
                                            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold capitalize text-emerald-700">
                                                {
                                                    document.status
                                                }
                                            </span>
                                        </td>

                                        <td className="px-4 py-4">
                                            <div className="flex justify-end gap-2">
                                                {document.has_file ? (
                                                    <a
                                                        href={
                                                            document.download_url
                                                        }
                                                        className="rounded-lg bg-gray-900 px-3 py-2 text-xs font-semibold text-white hover:bg-gray-700"
                                                    >
                                                        Download
                                                    </a>
                                                ) : (
                                                    <span className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-400">
                                                        No file
                                                    </span>
                                                )}

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        destroyDocument(
                                                            document
                                                        )
                                                    }
                                                    className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                                                >
                                                    <Trash2 className="h-3.5 w-3.5" />
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                )
                            )
                        ) : (
                            <tr>
                                <td
                                    colSpan="5"
                                    className="px-4 py-8 text-center text-sm text-gray-500"
                                >
                                    No invoice or receipt documents generated yet.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default function Edit({
    tourBooking,
    roomPreferences = {},
    mealPlans = {},
    paymentStatuses = {},
    bookingStatuses = {},
    tourPackages = [],
    offers = [],
}) {
    const { props } = usePage();

    const {
        data,
        setData,
        put,
        processing,
        errors,
    } = useForm({
        tour_package_id:
            tourBooking.tour_package_id || '',

        offer_id:
            tourBooking.offer_id || '',

        customer_name:
            tourBooking.customer_name || '',

        email:
            tourBooking.email || '',

        phone:
            tourBooking.phone || '',

        country:
            tourBooking.country || '',

        travel_start_date:
            tourBooking.travel_start_date || '',

        travel_end_date:
            tourBooking.travel_end_date || '',

        adults:
            tourBooking.adults || 1,

        children:
            tourBooking.children || 0,

        room_preference:
            tourBooking.room_preference
            || 'not sure',

        meal_plan:
            tourBooking.meal_plan
            || 'not sure',

        pickup_location:
            tourBooking.pickup_location || '',

        special_requirements:
            tourBooking.special_requirements || '',

        estimated_total:
            tourBooking.estimated_total || '',

        payment_status:
            tourBooking.payment_status || 'unpaid',

        booking_status:
            tourBooking.booking_status || 'pending',

        admin_note:
            tourBooking.admin_note || '',
    });

    const submit = (event) => {
        event.preventDefault();

        put(
            route(
                'admin.tour-bookings.update',
                tourBooking.uuid
            ),
            {
                preserveScroll: true,
            }
        );
    };

    const selectedMealOption =
        tourBooking.selected_meal_plan_option
        || tourBooking.selected_options_snapshot
            ?.meal_plan
        || null;

    const selectedRoomOption =
        tourBooking.selected_room_type_option
        || tourBooking.selected_options_snapshot
            ?.room_type
        || null;

    return (
        <AdminLayout
            user={props.auth?.user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Edit Tour Booking
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Review customer booking details and update booking progress.
                    </p>
                </div>
            }
        >
            <Head
                title={`Booking - ${tourBooking.customer_name}`}
            />

            <div className="py-6">
                <div className="mx-auto max-w-5xl sm:px-6 lg:px-8">
                    <form
                        onSubmit={submit}
                        className="space-y-6"
                    >
                        <div>
                            <Link
                                href={route(
                                    'admin.tour-bookings.index'
                                )}
                                className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-amber-700"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                Back to Bookings
                            </Link>
                        </div>

                        {/* Customer Details */}

                        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                            <h3 className="text-lg font-semibold text-gray-900">
                                Customer Details
                            </h3>

                            <div className="mt-6 grid gap-5 md:grid-cols-2">
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Customer Name
                                    </label>

                                    <input
                                        type="text"
                                        value={
                                            data.customer_name
                                        }
                                        onChange={(event) =>
                                            setData(
                                                'customer_name',
                                                event.target.value
                                            )
                                        }
                                        className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                    />

                                    {errors.customer_name && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {
                                                errors.customer_name
                                            }
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Email
                                    </label>

                                    <input
                                        type="email"
                                        value={
                                            data.email
                                        }
                                        onChange={(event) =>
                                            setData(
                                                'email',
                                                event.target.value
                                            )
                                        }
                                        className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                    />

                                    {errors.email && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {
                                                errors.email
                                            }
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Phone
                                    </label>

                                    <input
                                        type="text"
                                        value={
                                            data.phone
                                        }
                                        onChange={(event) =>
                                            setData(
                                                'phone',
                                                event.target.value
                                            )
                                        }
                                        className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                    />

                                    {errors.phone && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {
                                                errors.phone
                                            }
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Country
                                    </label>

                                    <input
                                        type="text"
                                        value={
                                            data.country
                                        }
                                        onChange={(event) =>
                                            setData(
                                                'country',
                                                event.target.value
                                            )
                                        }
                                        className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                    />

                                    {errors.country && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {
                                                errors.country
                                            }
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Selected Options */}

                        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                            <h3 className="text-lg font-semibold text-gray-900">
                                Selected Package Options
                            </h3>

                            <p className="mt-1 text-sm text-gray-500">
                                Package options selected by the customer during public booking.
                            </p>

                            <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                                <SelectedOptionCard
                                    icon={BedDouble}
                                    title="Hotel Comfort Level"
                                    option={
                                        tourBooking.selected_hotel_option
                                    }
                                    tone="amber"
                                />

                                <SelectedOptionCard
                                    icon={BedDouble}
                                    title="Room Type"
                                    option={
                                        selectedRoomOption
                                    }
                                    fallback={
                                        tourBooking.room_preference
                                    }
                                    tone="blue"
                                />

                                <SelectedOptionCard
                                    icon={Utensils}
                                    title="Meal Plan"
                                    option={
                                        selectedMealOption
                                    }
                                    fallback={
                                        tourBooking.meal_plan
                                    }
                                    tone="emerald"
                                />

                                <SelectedOptionCard
                                    icon={Car}
                                    title="Vehicle Preference"
                                    option={
                                        tourBooking.selected_vehicle_option
                                    }
                                    tone="teal"
                                />
                            </div>

                            {tourBooking.selected_options_snapshot && (
                                <details className="mt-5 rounded-xl bg-gray-50 p-4">
                                    <summary className="cursor-pointer text-sm font-semibold text-gray-700">
                                        View stored selected options snapshot
                                    </summary>

                                    <pre className="mt-4 overflow-x-auto rounded-lg bg-gray-900 p-4 text-xs text-gray-100">
                                        {JSON.stringify(
                                            tourBooking.selected_options_snapshot,
                                            null,
                                            2
                                        )}
                                    </pre>
                                </details>
                            )}
                        </div>

                        <PromoCodeCard
                            tourBooking={
                                tourBooking
                            }
                        />

                        <FinancialDocumentsCard
                            tourBooking={
                                tourBooking
                            }
                        />

                        {/* Tour Details */}

                        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                            <h3 className="text-lg font-semibold text-gray-900">
                                Tour Details
                            </h3>

                            <div className="mt-6 grid gap-5 md:grid-cols-2">
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Tour Package
                                    </label>

                                    <select
                                        value={
                                            data.tour_package_id
                                        }
                                        onChange={(event) =>
                                            setData(
                                                'tour_package_id',
                                                event.target.value
                                            )
                                        }
                                        className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                    >
                                        {tourPackages.map(
                                            (
                                                tourPackage
                                            ) => (
                                                <option
                                                    key={
                                                        tourPackage.id
                                                    }
                                                    value={
                                                        tourPackage.id
                                                    }
                                                >
                                                    {
                                                        tourPackage.title
                                                    }
                                                </option>
                                            )
                                        )}
                                    </select>

                                    {errors.tour_package_id && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {
                                                errors.tour_package_id
                                            }
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Offer
                                    </label>

                                    <select
                                        value={
                                            data.offer_id
                                        }
                                        onChange={(event) =>
                                            setData(
                                                'offer_id',
                                                event.target.value
                                            )
                                        }
                                        className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                    >
                                        <option value="">
                                            No offer
                                        </option>

                                        {offers.map(
                                            (offer) => (
                                                <option
                                                    key={
                                                        offer.id
                                                    }
                                                    value={
                                                        offer.id
                                                    }
                                                >
                                                    {
                                                        offer.title
                                                    }{' '}
                                                    {offer.promo_code
                                                        ? `(${offer.promo_code})`
                                                        : ''}
                                                </option>
                                            )
                                        )}
                                    </select>

                                    {errors.offer_id && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {
                                                errors.offer_id
                                            }
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Travel Start Date
                                    </label>

                                    <input
                                        type="date"
                                        value={
                                            data.travel_start_date
                                        }
                                        onChange={(event) =>
                                            setData(
                                                'travel_start_date',
                                                event.target.value
                                            )
                                        }
                                        className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                    />

                                    {errors.travel_start_date && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {
                                                errors.travel_start_date
                                            }
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Travel End Date
                                    </label>

                                    <input
                                        type="date"
                                        value={
                                            data.travel_end_date
                                        }
                                        onChange={(event) =>
                                            setData(
                                                'travel_end_date',
                                                event.target.value
                                            )
                                        }
                                        className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                    />

                                    {errors.travel_end_date && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {
                                                errors.travel_end_date
                                            }
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Adults
                                    </label>

                                    <input
                                        type="number"
                                        min="1"
                                        value={
                                            data.adults
                                        }
                                        onChange={(event) =>
                                            setData(
                                                'adults',
                                                event.target.value
                                            )
                                        }
                                        className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                    />

                                    {errors.adults && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {
                                                errors.adults
                                            }
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Children
                                    </label>

                                    <input
                                        type="number"
                                        min="0"
                                        value={
                                            data.children
                                        }
                                        onChange={(event) =>
                                            setData(
                                                'children',
                                                event.target.value
                                            )
                                        }
                                        className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                    />

                                    {errors.children && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {
                                                errors.children
                                            }
                                        </p>
                                    )}
                                </div>

                                {/* Legacy Room Preference */}

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Room Preference
                                    </label>

                                    <select
                                        value={
                                            data.room_preference
                                        }
                                        onChange={(event) =>
                                            setData(
                                                'room_preference',
                                                event.target.value
                                            )
                                        }
                                        className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                    >
                                        {Object.entries(
                                            roomPreferences
                                        ).map(
                                            ([
                                                value,
                                                label,
                                            ]) => (
                                                <option
                                                    key={
                                                        value
                                                    }
                                                    value={
                                                        value
                                                    }
                                                >
                                                    {
                                                        label
                                                    }
                                                </option>
                                            )
                                        )}
                                    </select>

                                    {errors.room_preference && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {
                                                errors.room_preference
                                            }
                                        </p>
                                    )}
                                </div>

                                {/* Meal Plan */}

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Meal Plan
                                    </label>

                                    {Object.keys(
                                        mealPlans || {}
                                    ).length > 0 ? (
                                        <select
                                            value={
                                                data.meal_plan
                                            }
                                            onChange={(event) =>
                                                setData(
                                                    'meal_plan',
                                                    event.target.value
                                                )
                                            }
                                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                        >
                                            {Object.entries(
                                                mealPlans
                                            ).map(
                                                ([
                                                    value,
                                                    label,
                                                ]) => (
                                                    <option
                                                        key={
                                                            value
                                                        }
                                                        value={
                                                            value
                                                        }
                                                    >
                                                        {
                                                            label
                                                        }
                                                    </option>
                                                )
                                            )}
                                        </select>
                                    ) : (
                                        <input
                                            type="text"
                                            value={
                                                data.meal_plan
                                            }
                                            onChange={(event) =>
                                                setData(
                                                    'meal_plan',
                                                    event.target.value
                                                )
                                            }
                                            className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                        />
                                    )}

                                    {errors.meal_plan && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {
                                                errors.meal_plan
                                            }
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Pickup Location
                                    </label>

                                    <input
                                        type="text"
                                        value={
                                            data.pickup_location
                                        }
                                        onChange={(event) =>
                                            setData(
                                                'pickup_location',
                                                event.target.value
                                            )
                                        }
                                        className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                    />

                                    {errors.pickup_location && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {
                                                errors.pickup_location
                                            }
                                        </p>
                                    )}
                                </div>

                                <div className="md:col-span-2">
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Special Requirements
                                    </label>

                                    <textarea
                                        rows="5"
                                        value={
                                            data.special_requirements
                                        }
                                        onChange={(event) =>
                                            setData(
                                                'special_requirements',
                                                event.target.value
                                            )
                                        }
                                        className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                    />

                                    {errors.special_requirements && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {
                                                errors.special_requirements
                                            }
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Admin Management */}

                        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                            <h3 className="text-lg font-semibold text-gray-900">
                                Admin Management
                            </h3>

                            <div className="mt-6 grid gap-5 md:grid-cols-2">
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Estimated Total
                                    </label>

                                    <input
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        value={
                                            data.estimated_total
                                        }
                                        onChange={(event) =>
                                            setData(
                                                'estimated_total',
                                                event.target.value
                                            )
                                        }
                                        className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                        placeholder="Example: 1200.00"
                                    />

                                    {errors.estimated_total && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {
                                                errors.estimated_total
                                            }
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Payment Status
                                    </label>

                                    <select
                                        value={
                                            data.payment_status
                                        }
                                        onChange={(event) =>
                                            setData(
                                                'payment_status',
                                                event.target.value
                                            )
                                        }
                                        className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                    >
                                        {Object.entries(
                                            paymentStatuses
                                        ).map(
                                            ([
                                                value,
                                                label,
                                            ]) => (
                                                <option
                                                    key={
                                                        value
                                                    }
                                                    value={
                                                        value
                                                    }
                                                >
                                                    {
                                                        label
                                                    }
                                                </option>
                                            )
                                        )}
                                    </select>

                                    {errors.payment_status && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {
                                                errors.payment_status
                                            }
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Booking Status
                                    </label>

                                    <select
                                        value={
                                            data.booking_status
                                        }
                                        onChange={(event) =>
                                            setData(
                                                'booking_status',
                                                event.target.value
                                            )
                                        }
                                        className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                    >
                                        {Object.entries(
                                            bookingStatuses
                                        ).map(
                                            ([
                                                value,
                                                label,
                                            ]) => (
                                                <option
                                                    key={
                                                        value
                                                    }
                                                    value={
                                                        value
                                                    }
                                                >
                                                    {
                                                        label
                                                    }
                                                </option>
                                            )
                                        )}
                                    </select>

                                    {errors.booking_status && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {
                                                errors.booking_status
                                            }
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Timeline
                                    </label>

                                    <div className="rounded-xl bg-gray-50 p-4 text-sm text-gray-600">
                                        <div>
                                            Confirmed:{' '}
                                            <span className="font-semibold">
                                                {tourBooking.confirmed_at
                                                    || 'Not confirmed'}
                                            </span>
                                        </div>

                                        <div className="mt-1">
                                            Cancelled:{' '}
                                            <span className="font-semibold">
                                                {tourBooking.cancelled_at
                                                    || 'Not cancelled'}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="md:col-span-2">
                                    <label className="mb-1 block text-sm font-medium text-gray-700">
                                        Admin Note
                                    </label>

                                    <textarea
                                        rows="5"
                                        value={
                                            data.admin_note
                                        }
                                        onChange={(event) =>
                                            setData(
                                                'admin_note',
                                                event.target.value
                                            )
                                        }
                                        className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-amber-500 focus:ring-amber-500"
                                    />

                                    {errors.admin_note && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {
                                                errors.admin_note
                                            }
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-end gap-3">
                            <Link
                                href={route(
                                    'admin.tour-bookings.index'
                                )}
                                className="rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                            >
                                Cancel
                            </Link>

                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                <Save className="h-4 w-4" />

                                {processing
                                    ? 'Saving...'
                                    : 'Update Booking'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
