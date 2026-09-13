import AdminLayout from '@/Layouts/AdminLayout';
import BookingTemplateEmailPanel from '@/Components/Admin/BookingTemplateEmailPanel';
import { Head, usePage } from '@inertiajs/react';
import Form from './Form';

export default function Edit({
    bookingCommunication,
    bookings = [],
    users = [],
    communicationTypes = {},
    directions = {},
    statuses = {},
    emailTemplates = [],
    supportedEmailVariables = [],
}) {
    const { props } = usePage();

    return (
        <AdminLayout
            user={props.auth?.user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Edit Booking Communication
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Update communication details or send a template-based email.
                    </p>
                </div>
            }
        >
            <Head title="Edit Booking Communication" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
                    <Form
                        bookingCommunication={bookingCommunication}
                        bookings={bookings}
                        users={users}
                        communicationTypes={communicationTypes}
                        directions={directions}
                        statuses={statuses}
                    />

                    <BookingTemplateEmailPanel
                        bookings={bookings}
                        emailTemplates={emailTemplates}
                        supportedEmailVariables={supportedEmailVariables}
                        defaultBookingId={bookingCommunication?.tour_booking_id}
                    />
                </div>
            </div>
        </AdminLayout>
    );
}
