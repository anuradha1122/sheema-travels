import { useForm, usePage } from '@inertiajs/react';
import axios from 'axios';
import {
    BadgePercent,
    BedDouble,
    CalendarDays,
    Car,
    CheckCircle2,
    Loader2,
    Mail,
    MapPin,
    MessageSquare,
    Phone,
    Send,
    Star,
    User,
    Users,
    Utensils,
} from 'lucide-react';
import { useMemo, useState } from 'react';

function todayDate() {
    return new Date().toISOString().split('T')[0];
}

function money(value, currency = 'USD') {
    const amount = Number(value || 0);

    if (amount <= 0) {
        return 'Included';
    }

    return `${currency} ${amount.toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;
}

function optionPriceLabel(option) {
    if (!option) {
        return '';
    }

    if (
        option.price_type === 'included'
        || Number(option.extra_price || 0) <= 0
    ) {
        return 'Included';
    }

    const suffixes = {
        per_person: '/ PP',
        per_booking: '/ booking',
    };

    return `+ ${money(
        option.extra_price,
        option.currency
    )} ${suffixes[option.price_type] || ''}`;
}

function FieldError({ message }) {
    if (!message) {
        return null;
    }

    return (
        <p className="mt-1 text-sm font-semibold text-red-600">
            {message}
        </p>
    );
}

function TextInput({
    label,
    icon: Icon,
    required = false,
    type = 'text',
    value,
    onChange,
    error,
    placeholder,
    min,
}) {
    return (
        <div>
            <label className="mb-1 block text-sm font-black text-slate-700">
                {label}

                {required && (
                    <span className="text-red-600"> *</span>
                )}
            </label>

            <div className="relative">
                {Icon && (
                    <Icon className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                )}

                <input
                    type={type}
                    required={required}
                    min={min}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className={`w-full rounded-xl border px-4 py-3 text-sm focus:outline-none focus:ring-2 ${
                        Icon ? 'pl-10' : ''
                    } ${
                        error
                            ? 'border-red-300 focus:border-red-500 focus:ring-red-100'
                            : 'border-slate-300 focus:border-teal-700 focus:ring-teal-100'
                    }`}
                />
            </div>

            <FieldError message={error} />
        </div>
    );
}

function OptionStars({ count = 0 }) {
    const starCount = Number(count || 0);

    if (!starCount) {
        return null;
    }

    return (
        <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((index) => (
                <Star
                    key={index}
                    className={`h-4 w-4 ${
                        index <= starCount
                            ? 'fill-amber-500 text-amber-500'
                            : 'fill-slate-200 text-slate-200'
                    }`}
                />
            ))}
        </div>
    );
}

function BookingOptionCard({
    option,
    selected,
    onClick,
    icon: Icon,
    showStars = false,
    showCapacity = false,
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`relative h-full w-full rounded-2xl border p-5 text-left transition ${
                selected
                    ? 'border-amber-500 bg-amber-50 shadow-sm ring-2 ring-amber-100'
                    : 'border-slate-200 bg-white hover:border-amber-300 hover:bg-amber-50/40'
            }`}
        >
            {selected && (
                <CheckCircle2 className="absolute right-4 top-4 h-5 w-5 text-amber-600" />
            )}

            <div className="flex items-start gap-4">
                {Icon && (
                    <div
                        className={`rounded-2xl p-3 ${
                            selected
                                ? 'bg-amber-500 text-white'
                                : 'bg-slate-100 text-slate-500'
                        }`}
                    >
                        <Icon className="h-5 w-5" />
                    </div>
                )}

                <div className="min-w-0 flex-1">
                    {showStars && (
                        <OptionStars count={option.star_rating} />
                    )}

                    <h4
                        className={`font-black text-emerald-950 ${
                            showStars ? 'mt-4 text-xl' : 'text-lg'
                        }`}
                    >
                        {option.title}
                    </h4>

                    {option.subtitle && (
                        <p className="mt-2 text-sm font-semibold leading-6 text-slate-500">
                            {option.subtitle}
                        </p>
                    )}

                    {showCapacity && option.capacity && (
                        <p className="mt-2 text-xs font-black uppercase tracking-wide text-slate-400">
                            Up to {option.capacity} pax
                        </p>
                    )}

                    {option.description && (
                        <p className="mt-3 text-sm leading-6 text-slate-500">
                            {option.description}
                        </p>
                    )}

                    <p className="mt-4 text-sm font-black uppercase tracking-[0.2em] text-emerald-950">
                        {optionPriceLabel(option)}
                    </p>
                </div>
            </div>
        </button>
    );
}

function SectionHeader({
    icon: Icon,
    step,
    title,
    subtitle,
}) {
    return (
        <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-white shadow-sm">
                {Icon ? (
                    <Icon className="h-5 w-5" />
                ) : (
                    step
                )}
            </div>

            <div>
                <p className="text-xs font-black uppercase tracking-[0.25em] text-amber-600">
                    Step {step}
                </p>

                <h4 className="mt-1 text-xl font-black text-slate-950">
                    {title}
                </h4>

                {subtitle && (
                    <p className="mt-1 text-sm font-semibold text-slate-500">
                        {subtitle}
                    </p>
                )}
            </div>
        </div>
    );
}

function SummaryItem({
    label,
    value,
}) {
    return (
        <div className="rounded-2xl bg-white p-4">
            <p className="text-xs font-black uppercase tracking-wide text-slate-400">
                {label}
            </p>

            <p className="mt-1 font-black text-slate-900">
                {value}
            </p>
        </div>
    );
}

export default function BookingForm({
    tourPackage,
    offers = [],
    bookingOptions = {},
}) {
    const { props } = usePage();

    const flash = props.flash || {};

    const [promoChecking, setPromoChecking] =
        useState(false);

    const [promoMessage, setPromoMessage] =
        useState('');

    const [promoError, setPromoError] =
        useState('');

    /*
    |--------------------------------------------------------------------------
    | Booking Options
    |--------------------------------------------------------------------------
    */

    const hotelOptions = useMemo(() => {
        return (
            bookingOptions.hotel_level
            || bookingOptions.hotel
            || bookingOptions.hotelComfortOptions
            || []
        );
    }, [bookingOptions]);

    const roomTypeOptions = useMemo(() => {
        return (
            bookingOptions.room_type
            || bookingOptions.room
            || bookingOptions.roomTypeOptions
            || []
        );
    }, [bookingOptions]);

    const mealPlanOptions = useMemo(() => {
        return (
            bookingOptions.meal_plan
            || bookingOptions.meal
            || bookingOptions.mealPlanOptions
            || []
        );
    }, [bookingOptions]);

    const vehicleOptions = useMemo(() => {
        return (
            bookingOptions.vehicle_preference
            || bookingOptions.vehicle
            || bookingOptions.vehiclePreferenceOptions
            || []
        );
    }, [bookingOptions]);

    const addonOptions = useMemo(() => {
        return (
            bookingOptions.addon
            || bookingOptions.addons
            || bookingOptions.addonOptions
            || []
        );
    }, [bookingOptions]);

    /*
    |--------------------------------------------------------------------------
    | Default Options
    |--------------------------------------------------------------------------
    */

    const defaultHotelOption =
        hotelOptions.find((item) => item.is_default)
        || hotelOptions[0]
        || null;

    const defaultRoomTypeOption =
        roomTypeOptions.find((item) => item.is_default)
        || roomTypeOptions[0]
        || null;

    const defaultMealPlanOption =
        mealPlanOptions.find((item) => item.is_default)
        || mealPlanOptions[0]
        || null;

    const defaultVehicleOption =
        vehicleOptions.find((item) => item.is_default)
        || vehicleOptions[0]
        || null;

    const basePackagePrice =
        Number(tourPackage?.starting_price || 0);

    const packageCurrency =
        tourPackage?.currency || 'USD';

    /*
    |--------------------------------------------------------------------------
    | Form
    |--------------------------------------------------------------------------
    */

    const {
        data,
        setData,
        post,
        processing,
        errors,
        reset,
    } = useForm({
        tour_package_id:
            tourPackage?.id || '',

        offer_id: '',

        customer_name: '',
        email: '',
        phone: '',
        country: '',

        travel_start_date: '',
        travel_end_date: '',

        adults: 1,
        children: 0,

        /*
         * Keep these compatible with current backend validation.
         */
        room_preference: 'not sure',
        meal_plan: 'not sure',

        selected_hotel_option_id:
            defaultHotelOption?.id || '',

        selected_room_type_option_id:
            defaultRoomTypeOption?.id || '',

        selected_meal_plan_option_id:
            defaultMealPlanOption?.id || '',

        selected_vehicle_option_id:
            defaultVehicleOption?.id || '',

        selected_addon_option_ids: [],

        pickup_location: '',

        promo_code: '',
        promo_code_id: '',

        promo_discount_amount: 0,

        original_price:
            basePackagePrice,

        final_price_after_discount:
            basePackagePrice,

        message: '',
    });

    /*
    |--------------------------------------------------------------------------
    | Selected Options
    |--------------------------------------------------------------------------
    */

    const selectedHotel =
        hotelOptions.find(
            (item) =>
                Number(item.id)
                === Number(
                    data.selected_hotel_option_id
                )
        );

    const selectedRoomType =
        roomTypeOptions.find(
            (item) =>
                Number(item.id)
                === Number(
                    data.selected_room_type_option_id
                )
        );

    const selectedMealPlan =
        mealPlanOptions.find(
            (item) =>
                Number(item.id)
                === Number(
                    data.selected_meal_plan_option_id
                )
        );

    const selectedVehicle =
        vehicleOptions.find(
            (item) =>
                Number(item.id)
                === Number(
                    data.selected_vehicle_option_id
                )
        );

    /*
    |--------------------------------------------------------------------------
    | Selection Handlers
    |--------------------------------------------------------------------------
    */

    const selectRoomType = (option) => {
        setData(
            'selected_room_type_option_id',
            option.id
        );
    };

    const selectMealPlan = (option) => {
        setData(
            'selected_meal_plan_option_id',
            option.id
        );
    };

    const toggleAddon = (optionId) => {
        const current =
            data.selected_addon_option_ids || [];

        const selected =
            current
                .map(Number)
                .includes(
                    Number(optionId)
                );

        if (selected) {
            setData(
                'selected_addon_option_ids',
                current.filter(
                    (id) =>
                        Number(id)
                        !== Number(optionId)
                )
            );

            return;
        }

        setData(
            'selected_addon_option_ids',
            [
                ...current,
                optionId,
            ]
        );
    };

    /*
    |--------------------------------------------------------------------------
    | Promo Code
    |--------------------------------------------------------------------------
    */

    const applyPromoCode = async () => {
        setPromoMessage('');
        setPromoError('');

        if (!data.promo_code) {
            setPromoError(
                'Please enter a promo code.'
            );

            return;
        }

        const bookingAmount =
            Number(
                data.original_price
                || basePackagePrice
                || 0
            );

        if (
            !bookingAmount
            || bookingAmount <= 0
        ) {
            setPromoError(
                'Booking amount is missing. Please check package price.'
            );

            return;
        }

        setPromoChecking(true);

        try {
            const response =
                await axios.post(
                    route(
                        'public.promo-codes.validate'
                    ),
                    {
                        code:
                            data.promo_code,

                        booking_amount:
                            bookingAmount,

                        customer_email:
                            data.email || '',

                        tour_package_id:
                            data.tour_package_id
                            || tourPackage?.id
                            || '',
                    }
                );

            setData({
                ...data,

                promo_code:
                    response.data
                        .promo_code.code,

                promo_code_id:
                    response.data
                        .promo_code.id,

                promo_discount_amount:
                    response.data
                        .discount_amount,

                original_price:
                    response.data
                        .booking_amount,

                final_price_after_discount:
                    response.data
                        .final_amount,
            });

            setPromoMessage(
                response.data.message
                || 'Promo code applied successfully.'
            );
        } catch (error) {
            setData({
                ...data,

                promo_code_id: '',

                promo_discount_amount: 0,

                original_price:
                    bookingAmount,

                final_price_after_discount:
                    bookingAmount,
            });

            setPromoError(
                error.response
                    ?.data
                    ?.message
                || 'Promo code could not be applied.'
            );
        } finally {
            setPromoChecking(false);
        }
    };

    const clearPromoCode = () => {
        setPromoMessage('');
        setPromoError('');

        setData({
            ...data,

            promo_code: '',
            promo_code_id: '',

            promo_discount_amount: 0,

            original_price:
                basePackagePrice,

            final_price_after_discount:
                basePackagePrice,
        });
    };

    /*
    |--------------------------------------------------------------------------
    | Reset Form
    |--------------------------------------------------------------------------
    */

    const resetBookingForm = () => {
        reset();

        setPromoMessage('');
        setPromoError('');

        setData({
            tour_package_id:
                tourPackage?.id || '',

            offer_id: '',

            customer_name: '',
            email: '',
            phone: '',
            country: '',

            travel_start_date: '',
            travel_end_date: '',

            adults: 1,
            children: 0,

            room_preference:
                'not sure',

            meal_plan:
                'not sure',

            selected_hotel_option_id:
                defaultHotelOption?.id
                || '',

            selected_room_type_option_id:
                defaultRoomTypeOption?.id
                || '',

            selected_meal_plan_option_id:
                defaultMealPlanOption?.id
                || '',

            selected_vehicle_option_id:
                defaultVehicleOption?.id
                || '',

            selected_addon_option_ids:
                [],

            pickup_location: '',

            promo_code: '',
            promo_code_id: '',

            promo_discount_amount: 0,

            original_price:
                basePackagePrice,

            final_price_after_discount:
                basePackagePrice,

            message: '',
        });
    };

    /*
    |--------------------------------------------------------------------------
    | Submit
    |--------------------------------------------------------------------------
    */

    const submit = (event) => {
        event.preventDefault();

        post(
            route(
                'public.tour-bookings.store'
            ),
            {
                preserveScroll: true,

                onSuccess: () => {
                    resetBookingForm();

                    /*
                     * The success message is displayed at the top
                     * of this booking component. Scroll back to it
                     * after the Inertia redirect finishes.
                     */
                    setTimeout(() => {
                        document
                            .getElementById(
                                'booking-form'
                            )
                            ?.scrollIntoView({
                                behavior:
                                    'smooth',

                                block:
                                    'start',
                            });
                    }, 150);
                },

                onError: (
                    validationErrors
                ) => {
                    console.error(
                        'Booking validation errors:',
                        validationErrors
                    );

                    const messages =
                        Object.values(
                            validationErrors
                        );

                    if (
                        messages.length > 0
                    ) {
                        alert(
                            messages.join(
                                '\n'
                            )
                        );
                    }
                },
            }
        );
    };

    /*
    |--------------------------------------------------------------------------
    | UI
    |--------------------------------------------------------------------------
    */

    return (
        <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl">

            {/* Header */}

            <div className="bg-gradient-to-br from-slate-950 via-teal-950 to-slate-900 px-6 py-8 text-white sm:px-8">
                <p className="text-sm font-black uppercase tracking-[0.25em] text-amber-300">
                    Booking Request
                </p>

                <h3 className="mt-3 text-3xl font-black">
                    Reserve This Tour
                </h3>

                <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-200">
                    Choose your hotel comfort
                    level, room type, meal plan,
                    vehicle preference and travel
                    requirements.
                </p>
            </div>

            {/* Success Message */}

            {flash.success && (
                <div className="mx-6 mt-6 rounded-3xl border border-emerald-200 bg-emerald-50 p-5 shadow-sm sm:mx-8">
                    <div className="flex items-start gap-3">
                        <div className="rounded-full bg-emerald-500 p-2 text-white">
                            <CheckCircle2 className="h-5 w-5" />
                        </div>

                        <div className="min-w-0 flex-1">
                            <p className="font-black text-emerald-900">
                                Booking Request Submitted
                            </p>

                            <p className="mt-1 text-sm leading-6 text-emerald-800">
                                {flash.success}
                            </p>

                            {flash.booking_reference && (
                                <div className="mt-4 rounded-2xl border border-amber-200 bg-white p-4">
                                    <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-700">
                                        Booking Reference
                                    </p>

                                    <p className="mt-2 break-all text-base font-black text-slate-950">
                                        {
                                            flash.booking_reference
                                        }
                                    </p>

                                    <p className="mt-2 text-xs leading-5 text-slate-500">
                                        Please keep this
                                        reference for future
                                        communication about
                                        your booking.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Error Flash */}

            {flash.error && (
                <div className="mx-6 mt-6 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm font-semibold text-red-700 sm:mx-8">
                    {flash.error}
                </div>
            )}

            <form
                onSubmit={submit}
                className="space-y-8 p-6 sm:p-8"
            >

                {/* Customer */}

                <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6">
                    <SectionHeader
                        icon={User}
                        step="01"
                        title="Customer Details"
                        subtitle="Tell us who is making the booking."
                    />

                    <div className="mt-6 grid gap-4 md:grid-cols-2">
                        <TextInput
                            label="Name"
                            icon={User}
                            required
                            value={
                                data.customer_name
                            }
                            onChange={(event) =>
                                setData(
                                    'customer_name',
                                    event.target.value
                                )
                            }
                            error={
                                errors.customer_name
                            }
                            placeholder="Your name"
                        />

                        <TextInput
                            label="Email"
                            icon={Mail}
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
                            error={
                                errors.email
                            }
                            placeholder="you@example.com"
                        />

                        <TextInput
                            label="Phone / WhatsApp"
                            icon={Phone}
                            required
                            value={
                                data.phone
                            }
                            onChange={(event) =>
                                setData(
                                    'phone',
                                    event.target.value
                                )
                            }
                            error={
                                errors.phone
                            }
                            placeholder="+94..."
                        />

                        <TextInput
                            label="Country"
                            icon={MapPin}
                            value={
                                data.country
                            }
                            onChange={(event) =>
                                setData(
                                    'country',
                                    event.target.value
                                )
                            }
                            error={
                                errors.country
                            }
                            placeholder="Country"
                        />
                    </div>
                </section>

                {/* Travel */}

                <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6">
                    <SectionHeader
                        icon={CalendarDays}
                        step="02"
                        title="Travel Details"
                        subtitle="Select travel dates and number of travelers."
                    />

                    <div className="mt-6 grid gap-4 md:grid-cols-2">
                        <TextInput
                            label="Travel Start Date"
                            icon={
                                CalendarDays
                            }
                            type="date"
                            required
                            min={
                                todayDate()
                            }
                            value={
                                data.travel_start_date
                            }
                            onChange={(event) =>
                                setData(
                                    'travel_start_date',
                                    event.target.value
                                )
                            }
                            error={
                                errors.travel_start_date
                            }
                        />

                        <TextInput
                            label="Travel End Date"
                            icon={
                                CalendarDays
                            }
                            type="date"
                            min={
                                data.travel_start_date
                                || todayDate()
                            }
                            value={
                                data.travel_end_date
                            }
                            onChange={(event) =>
                                setData(
                                    'travel_end_date',
                                    event.target.value
                                )
                            }
                            error={
                                errors.travel_end_date
                            }
                        />

                        <TextInput
                            label="Adults"
                            icon={
                                Users
                            }
                            required
                            type="number"
                            min="1"
                            value={
                                data.adults
                            }
                            onChange={(event) =>
                                setData(
                                    'adults',
                                    Number(
                                        event
                                            .target
                                            .value
                                        || 1
                                    )
                                )
                            }
                            error={
                                errors.adults
                            }
                        />

                        <TextInput
                            label="Children"
                            icon={
                                Users
                            }
                            type="number"
                            min="0"
                            value={
                                data.children
                            }
                            onChange={(event) =>
                                setData(
                                    'children',
                                    Number(
                                        event
                                            .target
                                            .value
                                        || 0
                                    )
                                )
                            }
                            error={
                                errors.children
                            }
                        />
                    </div>
                </section>

                {/* Hotel */}

                {hotelOptions.length > 0 && (
                    <section className="rounded-3xl border border-slate-200 bg-amber-50/40 p-5 sm:p-6">
                        <SectionHeader
                            icon={
                                BedDouble
                            }
                            step="03"
                            title="Hotel Comfort Level"
                            subtitle="Choose the accommodation category preferred for this package."
                        />

                        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                            {hotelOptions.map(
                                (option) => (
                                    <BookingOptionCard
                                        key={
                                            option.id
                                        }
                                        option={
                                            option
                                        }
                                        icon={
                                            BedDouble
                                        }
                                        showStars
                                        selected={
                                            Number(
                                                data.selected_hotel_option_id
                                            )
                                            === Number(
                                                option.id
                                            )
                                        }
                                        onClick={() =>
                                            setData(
                                                'selected_hotel_option_id',
                                                option.id
                                            )
                                        }
                                    />
                                )
                            )}
                        </div>

                        <FieldError
                            message={
                                errors.selected_hotel_option_id
                            }
                        />
                    </section>
                )}

                {/* Room Type */}

                {roomTypeOptions.length > 0 && (
                    <section className="rounded-3xl border border-slate-200 bg-blue-50/40 p-5 sm:p-6">
                        <SectionHeader
                            icon={
                                BedDouble
                            }
                            step="04"
                            title="Room Type"
                            subtitle="Choose your preferred room arrangement."
                        />

                        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                            {roomTypeOptions.map(
                                (option) => (
                                    <BookingOptionCard
                                        key={
                                            option.id
                                        }
                                        option={
                                            option
                                        }
                                        icon={
                                            BedDouble
                                        }
                                        selected={
                                            Number(
                                                data.selected_room_type_option_id
                                            )
                                            === Number(
                                                option.id
                                            )
                                        }
                                        onClick={() =>
                                            selectRoomType(
                                                option
                                            )
                                        }
                                    />
                                )
                            )}
                        </div>

                        <FieldError
                            message={
                                errors.selected_room_type_option_id
                            }
                        />
                    </section>
                )}

                {/* Meal Plan */}

                {mealPlanOptions.length > 0 && (
                    <section className="rounded-3xl border border-slate-200 bg-emerald-50/40 p-5 sm:p-6">
                        <SectionHeader
                            icon={
                                Utensils
                            }
                            step="05"
                            title="Meal Plan"
                            subtitle="Choose the meal arrangement preferred during your stay."
                        />

                        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                            {mealPlanOptions.map(
                                (option) => (
                                    <BookingOptionCard
                                        key={
                                            option.id
                                        }
                                        option={
                                            option
                                        }
                                        icon={
                                            Utensils
                                        }
                                        selected={
                                            Number(
                                                data.selected_meal_plan_option_id
                                            )
                                            === Number(
                                                option.id
                                            )
                                        }
                                        onClick={() =>
                                            selectMealPlan(
                                                option
                                            )
                                        }
                                    />
                                )
                            )}
                        </div>

                        <FieldError
                            message={
                                errors.selected_meal_plan_option_id
                            }
                        />
                    </section>
                )}

                {/* Vehicle */}

                {vehicleOptions.length > 0 && (
                    <section className="rounded-3xl border border-slate-200 bg-amber-50/40 p-5 sm:p-6">
                        <SectionHeader
                            icon={
                                Car
                            }
                            step="06"
                            title="Vehicle Preference"
                            subtitle="Choose your preferred vehicle type."
                        />

                        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                            {vehicleOptions.map(
                                (option) => (
                                    <BookingOptionCard
                                        key={
                                            option.id
                                        }
                                        option={
                                            option
                                        }
                                        icon={
                                            Car
                                        }
                                        showCapacity
                                        selected={
                                            Number(
                                                data.selected_vehicle_option_id
                                            )
                                            === Number(
                                                option.id
                                            )
                                        }
                                        onClick={() =>
                                            setData(
                                                'selected_vehicle_option_id',
                                                option.id
                                            )
                                        }
                                    />
                                )
                            )}
                        </div>

                        <FieldError
                            message={
                                errors.selected_vehicle_option_id
                            }
                        />
                    </section>
                )}

                {/* Addons */}

                {addonOptions.length > 0 && (
                    <section className="rounded-3xl border border-slate-200 bg-violet-50/40 p-5 sm:p-6">
                        <SectionHeader
                            step="07"
                            title="Optional Add-ons"
                            subtitle="Choose any additional experiences or services."
                        />

                        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                            {addonOptions.map(
                                (option) => {
                                    const selected =
                                        (
                                            data.selected_addon_option_ids
                                            || []
                                        )
                                            .map(
                                                Number
                                            )
                                            .includes(
                                                Number(
                                                    option.id
                                                )
                                            );

                                    return (
                                        <BookingOptionCard
                                            key={
                                                option.id
                                            }
                                            option={
                                                option
                                            }
                                            selected={
                                                selected
                                            }
                                            onClick={() =>
                                                toggleAddon(
                                                    option.id
                                                )
                                            }
                                        />
                                    );
                                }
                            )}
                        </div>

                        <FieldError
                            message={
                                errors.selected_addon_option_ids
                            }
                        />
                    </section>
                )}

                {/* Pickup */}

                <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6">
                    <SectionHeader
                        icon={
                            MapPin
                        }
                        step="08"
                        title="Pickup, Promo & Notes"
                        subtitle="Add pickup location, promotion and special requirements."
                    />

                    <div className="mt-6 space-y-5">
                        <TextInput
                            label="Pickup Location"
                            icon={
                                MapPin
                            }
                            value={
                                data.pickup_location
                            }
                            onChange={(event) =>
                                setData(
                                    'pickup_location',
                                    event.target.value
                                )
                            }
                            error={
                                errors.pickup_location
                            }
                            placeholder="Airport, hotel, city..."
                        />

                        {/* Offer */}

                        {offers.length > 0 && (
                            <div>
                                <label className="mb-1 block text-sm font-black text-slate-700">
                                    Offer / Promotion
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
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100"
                                >
                                    <option value="">
                                        No offer selected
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
                                                }

                                                {offer.promo_code
                                                    ? ` (${offer.promo_code})`
                                                    : ''}
                                            </option>
                                        )
                                    )}
                                </select>

                                <FieldError
                                    message={
                                        errors.offer_id
                                    }
                                />
                            </div>
                        )}

                        {/* Promo */}

                        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
                            <label className="mb-2 flex items-center gap-2 text-sm font-black text-amber-900">
                                <BadgePercent className="h-4 w-4" />

                                Promo Code
                            </label>

                            <div className="flex flex-col gap-2 sm:flex-row">
                                <input
                                    type="text"
                                    value={
                                        data.promo_code
                                        || ''
                                    }
                                    onChange={(
                                        event
                                    ) => {
                                        setPromoMessage(
                                            ''
                                        );

                                        setPromoError(
                                            ''
                                        );

                                        setData(
                                            'promo_code',
                                            event
                                                .target
                                                .value
                                                .toUpperCase()
                                        );
                                    }}
                                    placeholder="Enter promo code"
                                    className="w-full rounded-xl border border-amber-200 px-4 py-3 text-sm font-semibold shadow-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-100"
                                />

                                <button
                                    type="button"
                                    onClick={
                                        applyPromoCode
                                    }
                                    disabled={
                                        promoChecking
                                    }
                                    className="rounded-xl bg-amber-500 px-4 py-3 text-sm font-black text-slate-950 shadow-sm hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {promoChecking
                                        ? 'Checking...'
                                        : 'Apply'}
                                </button>

                                {Number(
                                    data.promo_discount_amount
                                    || 0
                                ) > 0 && (
                                    <button
                                        type="button"
                                        onClick={
                                            clearPromoCode
                                        }
                                        className="rounded-xl border border-amber-300 bg-white px-4 py-3 text-sm font-black text-amber-800 shadow-sm hover:bg-amber-100"
                                    >
                                        Clear
                                    </button>
                                )}
                            </div>

                            {promoMessage && (
                                <p className="mt-2 text-sm font-semibold text-emerald-700">
                                    {
                                        promoMessage
                                    }
                                </p>
                            )}

                            {promoError && (
                                <p className="mt-2 text-sm font-semibold text-red-600">
                                    {
                                        promoError
                                    }
                                </p>
                            )}

                            <FieldError
                                message={
                                    errors.promo_code
                                }
                            />

                            {Number(
                                data.promo_discount_amount
                                || 0
                            ) > 0 && (
                                <div className="mt-3 rounded-xl border border-amber-100 bg-white p-3 text-sm font-semibold text-slate-700">
                                    <div className="flex justify-between gap-3">
                                        <span>
                                            Original Price
                                        </span>

                                        <span>
                                            {money(
                                                data.original_price,
                                                packageCurrency
                                            )}
                                        </span>
                                    </div>

                                    <div className="mt-1 flex justify-between gap-3 text-emerald-700">
                                        <span>
                                            Discount
                                        </span>

                                        <span>
                                            -{' '}
                                            {money(
                                                data.promo_discount_amount,
                                                packageCurrency
                                            )}
                                        </span>
                                    </div>

                                    <div className="mt-2 flex justify-between gap-3 border-t border-amber-100 pt-2 font-black text-slate-900">
                                        <span>
                                            Final Price
                                        </span>

                                        <span>
                                            {money(
                                                data.final_price_after_discount,
                                                packageCurrency
                                            )}
                                        </span>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Message */}

                        <div>
                            <label className="mb-1 block text-sm font-black text-slate-700">
                                Message / Special Requirements
                            </label>

                            <div className="relative">
                                <MessageSquare className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-slate-400" />

                                <textarea
                                    rows="4"
                                    value={
                                        data.message
                                    }
                                    onChange={(event) =>
                                        setData(
                                            'message',
                                            event.target.value
                                        )
                                    }
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 pl-10 text-sm focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-100"
                                    placeholder="Tell us your travel requirements..."
                                />
                            </div>

                            <FieldError
                                message={
                                    errors.message
                                }
                            />
                        </div>
                    </div>
                </section>

                {/* Summary */}

                <section className="rounded-3xl border border-teal-200 bg-teal-50 p-5 sm:p-6">
                    <h4 className="text-xl font-black text-teal-950">
                        Booking Summary
                    </h4>

                    <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                        <SummaryItem
                            label="Package"
                            value={
                                tourPackage?.title
                            }
                        />

                        <SummaryItem
                            label="Hotel"
                            value={
                                selectedHotel
                                    ?.title
                                || 'Not selected'
                            }
                        />

                        <SummaryItem
                            label="Room Type"
                            value={
                                selectedRoomType
                                    ?.title
                                || 'Not selected'
                            }
                        />

                        <SummaryItem
                            label="Meal Plan"
                            value={
                                selectedMealPlan
                                    ?.title
                                || 'Not selected'
                            }
                        />

                        <SummaryItem
                            label="Vehicle"
                            value={
                                selectedVehicle
                                    ?.title
                                || 'Not selected'
                            }
                        />
                    </div>
                </section>

                {/* Submit */}

                <button
                    type="submit"
                    disabled={
                        processing
                    }
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-4 text-sm font-black text-slate-950 shadow-sm hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {processing ? (
                        <>
                            <Loader2 className="h-5 w-5 animate-spin" />

                            Submitting...
                        </>
                    ) : (
                        <>
                            <Send className="h-5 w-5" />

                            Submit Booking Request
                        </>
                    )}
                </button>
            </form>
        </div>
    );
}
