import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import Form from './Form';

export default function Edit({
    bookingPlan,
    bookings = [],
    users = [],
    statuses = {},
    defaultChecklist = [],
    currencies = {},
}) {
    const { props } = usePage();

    const form = useForm({
        _method: 'put',
        tour_booking_id: bookingPlan.tour_booking_id ?? '',
        status: bookingPlan.status ?? 'draft',
        pickup_date: bookingPlan.pickup_date ?? '',
        pickup_time: bookingPlan.pickup_time ? String(bookingPlan.pickup_time).slice(0, 5) : '',
        pickup_location: bookingPlan.pickup_location ?? '',
        dropoff_location: bookingPlan.dropoff_location ?? '',
        final_price: bookingPlan.final_price ?? '',
        deposit_amount: bookingPlan.deposit_amount ?? '',
        balance_amount: bookingPlan.balance_amount ?? '',
        currency: bookingPlan.currency ?? 'USD',
        internal_itinerary_notes: bookingPlan.internal_itinerary_notes ?? '',
        hotel_notes: bookingPlan.hotel_notes ?? '',
        vehicle_notes: bookingPlan.vehicle_notes ?? '',
        meal_notes: bookingPlan.meal_notes ?? '',
        special_arrangement_notes: bookingPlan.special_arrangement_notes ?? '',
        admin_checklist: bookingPlan.admin_checklist?.length ? bookingPlan.admin_checklist : defaultChecklist,
        customer_visible_note: bookingPlan.customer_visible_note ?? '',
        internal_admin_note: bookingPlan.internal_admin_note ?? '',
        assigned_user_id: bookingPlan.assigned_user_id ?? '',
    });

    const submit = (event) => {
        event.preventDefault();

        form.post(route('admin.booking-plans.update', bookingPlan.uuid), {
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            user={props.auth?.user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Edit Booking Plan
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Update the internal plan, quotation details and trip notes.
                    </p>
                </div>
            }
        >
            <Head title="Edit Booking Plan" />

            <Form
                mode="edit"
                form={form}
                bookings={bookings}
                users={users}
                statuses={statuses}
                currencies={currencies}
                onSubmit={submit}
            />
        </AdminLayout>
    );
}
