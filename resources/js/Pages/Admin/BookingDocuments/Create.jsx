import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import Form from './Form';

export default function Create({
    bookings = [],
    users = [],
    documentTypes = {},
    statuses = {},
}) {
    const { props } = usePage();

    const form = useForm({
        tour_booking_id: '',
        booking_plan_id: '',
        booking_payment_id: '',
        document_type: 'booking_confirmation',
        status: 'draft',
        title: '',
        document_number: '',
        issue_date: '',
        valid_from: '',
        valid_until: '',
        document_content: '',
        customer_visible_note: '',
        internal_admin_note: '',
        document_file: null,
        sent_at: '',
        issued_by: '',
    });

    const submit = (event) => {
        event.preventDefault();

        form.post(route('admin.booking-documents.store'), {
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
                        Create Booking Document
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Create a booking confirmation, voucher, receipt or internal document.
                    </p>
                </div>
            }
        >
            <Head title="Create Booking Document" />

            <Form
                mode="create"
                form={form}
                bookings={bookings}
                users={users}
                documentTypes={documentTypes}
                statuses={statuses}
                onSubmit={submit}
            />
        </AdminLayout>
    );
}
