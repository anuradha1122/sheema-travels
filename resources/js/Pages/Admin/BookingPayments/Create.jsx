import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import Form from './Form';

export default function Create({
    bookings = [],
    users = [],
    paymentTypes = {},
    statuses = {},
    paymentMethods = {},
    currencies = {},
}) {
    const { props } = usePage();

    const form = useForm({
        tour_booking_id: '',
        booking_plan_id: '',
        payment_type: 'deposit',
        status: 'pending',
        amount: '',
        currency: 'USD',
        payment_date: '',
        payment_method: '',
        transaction_reference: '',
        payment_proof: null,
        admin_verification_note: '',
        internal_note: '',
        verified_by: '',
        verified_at: '',
    });

    const submit = (event) => {
        event.preventDefault();

        form.post(route('admin.booking-payments.store'), {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            user={props.auth?.user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Add Booking Payment
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Record a customer payment against a tour booking.
                    </p>
                </div>
            }
        >
            <Head title="Add Booking Payment" />

            <Form
                mode="create"
                form={form}
                bookings={bookings}
                users={users}
                paymentTypes={paymentTypes}
                statuses={statuses}
                paymentMethods={paymentMethods}
                currencies={currencies}
                onSubmit={submit}
            />
        </AdminLayout>
    );
}
