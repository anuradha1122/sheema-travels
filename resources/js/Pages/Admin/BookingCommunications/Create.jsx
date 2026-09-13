import AdminLayout from '@/Layouts/AdminLayout';
import BookingTemplateEmailPanel from '@/Components/Admin/BookingTemplateEmailPanel';
import { Head, useForm, usePage } from '@inertiajs/react';
import Form from './Form';

export default function Create({
    bookings = [],
    users = [],
    communicationTypes = {},
    directions = {},
    statuses = {},
    emailTemplates = [],
    supportedEmailVariables = [],
}) {
    const { props } = usePage();

    const form = useForm({
        tour_booking_id: '',
        booking_plan_id: '',
        booking_payment_id: '',
        booking_document_id: '',
        email_template_id: '',
        communication_type: 'email',
        direction: 'outgoing',
        status: 'draft',
        recipient_email: '',
        subject: '',
        message: '',
        communication_date: '',
        next_follow_up_date: '',
        attachment: null,
        customer_response_summary: '',
        internal_admin_note: '',
        handled_by: props.auth?.user?.id || '',
    });

    const submit = (event) => {
        event.preventDefault();

        form.post(route('admin.booking-communications.store'), {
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
                        Create Booking Communication
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Record customer communication or send a template-based email.
                    </p>
                </div>
            }
        >
            <Head title="Create Booking Communication" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
                    <Form
                        mode="create"
                        form={form}
                        bookings={bookings}
                        users={users}
                        communicationTypes={communicationTypes}
                        directions={directions}
                        statuses={statuses}
                        existingCommunication={null}
                        onSubmit={submit}
                    />

                    <BookingTemplateEmailPanel
                        bookings={bookings}
                        emailTemplates={emailTemplates}
                        supportedEmailVariables={supportedEmailVariables}
                    />
                </div>
            </div>
        </AdminLayout>
    );
}
