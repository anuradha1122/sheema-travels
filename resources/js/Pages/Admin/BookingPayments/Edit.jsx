import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import Form from './Form';

export default function Edit({
    bookingPayment,
    bookings = [],
    users = [],
    paymentTypes = {},
    statuses = {},
    paymentMethods = {},
    currencies = {},
}) {
    const { props } = usePage();

    const form = useForm({
        _method: 'put',
        tour_booking_id: bookingPayment.tour_booking_id ?? '',
        booking_plan_id: bookingPayment.booking_plan_id ?? '',
        payment_type: bookingPayment.payment_type ?? 'deposit',
        status: bookingPayment.status ?? 'pending',
        amount: bookingPayment.amount ?? '',
        currency: bookingPayment.currency ?? 'USD',
        payment_date: bookingPayment.payment_date ?? '',
        payment_method: bookingPayment.payment_method ?? '',
        transaction_reference: bookingPayment.transaction_reference ?? '',
        payment_proof: null,
        remove_payment_proof: false,
        admin_verification_note: bookingPayment.admin_verification_note ?? '',
        internal_note: bookingPayment.internal_note ?? '',
        verified_by: bookingPayment.verified_by ?? '',
        verified_at: bookingPayment.verified_at ?? '',
    });

    const submit = (event) => {
        event.preventDefault();

        form.post(route('admin.booking-payments.update', bookingPayment.uuid), {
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
                        Edit Booking Payment
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Update payment status, proof, verification and internal notes.
                    </p>
                </div>
            }
        >
            <Head title="Edit Booking Payment" />

            <Form
                mode="edit"
                form={form}
                bookings={bookings}
                users={users}
                paymentTypes={paymentTypes}
                statuses={statuses}
                paymentMethods={paymentMethods}
                currencies={currencies}
                existingPayment={bookingPayment}
                onSubmit={submit}
            />
        </AdminLayout>
    );
}
