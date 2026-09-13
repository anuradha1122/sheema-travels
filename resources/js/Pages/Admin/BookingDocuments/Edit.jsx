import AdminLayout from '@/Layouts/AdminLayout';
import BookingDocumentPdfActions from '@/Components/Admin/BookingDocumentPdfActions';
import BookingTemplateEmailPanel from '@/Components/Admin/BookingTemplateEmailPanel';
import { Head, useForm, usePage } from '@inertiajs/react';
import Form from './Form';

export default function Edit({
    bookingDocument,
    bookings = [],
    users = [],
    documentTypes = {},
    statuses = {},
    emailTemplates = [],
    supportedEmailVariables = [],
    can = {},
}) {
    const { props } = usePage();

    const form = useForm({
        _method: 'put',
        tour_booking_id: bookingDocument.tour_booking_id ?? '',
        booking_plan_id: bookingDocument.booking_plan_id ?? '',
        booking_payment_id: bookingDocument.booking_payment_id ?? '',
        document_type: bookingDocument.document_type ?? 'booking_confirmation',
        status: bookingDocument.status ?? 'draft',
        title: bookingDocument.title ?? '',
        document_number: bookingDocument.document_number ?? '',
        issue_date: bookingDocument.issue_date ?? '',
        valid_from: bookingDocument.valid_from ?? '',
        valid_until: bookingDocument.valid_until ?? '',
        document_content: bookingDocument.document_content ?? '',
        customer_visible_note: bookingDocument.customer_visible_note ?? '',
        internal_admin_note: bookingDocument.internal_admin_note ?? '',
        document_file: null,
        remove_document_file: false,
        sent_at: bookingDocument.sent_at ?? '',
        issued_by: bookingDocument.issued_by ?? '',
    });

    const submit = (event) => {
        event.preventDefault();

        form.post(route('admin.booking-documents.update', bookingDocument.uuid), {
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
                        Edit Booking Document
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Update document details, file, status, notes, PDF export and email sending.
                    </p>
                </div>
            }
        >
            <Head title="Edit Booking Document" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                            <div>
                                <h3 className="text-base font-semibold text-gray-900">
                                    PDF Export
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Generate, preview or download this booking document as a PDF.
                                </p>

                                {bookingDocument.generated_file_url && (
                                    <p className="mt-2 text-xs font-medium text-emerald-700">
                                        PDF already generated.
                                    </p>
                                )}
                            </div>

                            <BookingDocumentPdfActions
                                document={bookingDocument}
                                canGenerate={can.generate_pdf}
                                canView={can.view}
                            />
                        </div>
                    </div>

                    <Form
                        mode="edit"
                        form={form}
                        bookings={bookings}
                        users={users}
                        documentTypes={documentTypes}
                        statuses={statuses}
                        existingDocument={bookingDocument}
                        onSubmit={submit}
                    />

                    {can.send_email && (
                        <BookingTemplateEmailPanel
                            bookings={bookings}
                            emailTemplates={emailTemplates}
                            supportedEmailVariables={supportedEmailVariables}
                            defaultBookingId={bookingDocument?.tour_booking_id}
                            defaultDocumentId={bookingDocument?.id}
                        />
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}
