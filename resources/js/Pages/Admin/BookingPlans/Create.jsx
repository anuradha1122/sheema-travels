import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import Form from './Form';

export default function Create({
    bookings = [],
    users = [],
    statuses = {},
    defaultChecklist = [],
    currencies = {},
}) {
    const { props } = usePage();

    const form = useForm({
        tour_booking_id: '',
        status: 'draft',
        pickup_date: '',
        pickup_time: '',
        pickup_location: '',
        dropoff_location: '',
        final_price: '',
        deposit_amount: '',
        balance_amount: '',
        currency: 'USD',
        internal_itinerary_notes: '',
        hotel_notes: '',
        vehicle_notes: '',
        meal_notes: '',
        special_arrangement_notes: '',
        admin_checklist: defaultChecklist,
        customer_visible_note: '',
        internal_admin_note: '',
        assigned_user_id: '',
    });

    const submit = (event) => {
        event.preventDefault();

        form.post(route('admin.booking-plans.store'), {
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            user={props.auth?.user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Create Booking Plan
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Create an internal trip plan for a submitted booking.
                    </p>
                </div>
            }
        >
            <Head title="Create Booking Plan" />

            <Form
                mode="create"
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
