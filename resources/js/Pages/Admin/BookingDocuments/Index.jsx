import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { can } from '@/Utils/can';
import BookingDocumentPdfActions from '@/Components/Admin/BookingDocumentPdfActions';
import {
    Edit,
    FileText,
    Plus,
    Search,
    Trash2,
} from 'lucide-react';

export default function Index({
    documents = {},
    filters = {},
    documentTypes = {},
    statuses = {},
    can: permissions = {},
}) {
    const { props } = usePage();
    const user = props.auth?.user;
    const data = documents?.data ?? [];

    const submitFilters = (event) => {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        router.get(route('admin.booking-documents.index'), {
            search: formData.get('search') || '',
            document_type: formData.get('document_type') || '',
            status: formData.get('status') || '',
        }, {
            preserveScroll: true,
            preserveState: true,
        });
    };

    const deleteDocument = (document) => {
        if (!window.confirm('Delete this booking document?')) return;

        router.delete(route('admin.booking-documents.destroy', document.uuid), {
            preserveScroll: true,
        });
    };

    const resetFilters = () => {
        router.get(route('admin.booking-documents.index'), {}, {
            preserveScroll: true,
            preserveState: true,
        });
    };

    const statusClass = (status) => {
        const classes = {
            draft: 'bg-gray-100 text-gray-700',
            issued: 'bg-blue-100 text-blue-700',
            sent: 'bg-green-100 text-green-700',
            cancelled: 'bg-red-100 text-red-700',
        };

        return classes[status] ?? 'bg-gray-100 text-gray-700';
    };

    const canViewDocuments = permissions.view ?? can(user, 'view booking documents');
    const canGeneratePdf = permissions.generate_pdf ?? can(user, 'generate booking document PDFs');

    return (
        <AdminLayout
            user={user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Booking Documents
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage booking confirmations, receipts, vouchers and internal trip summaries.
                    </p>
                </div>
            }
        >
            <Head title="Booking Documents" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-cyan-900 p-6 text-white shadow-xl">
                        <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-cyan-400/20 blur-3xl" />
                        <div className="absolute -bottom-20 left-10 h-52 w-52 rounded-full bg-indigo-400/20 blur-3xl" />

                        <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                            <div>
                                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/80">
                                    <FileText className="h-4 w-4" />
                                    Documents / PDFs
                                </div>

                                <h1 className="mt-4 text-2xl font-bold">
                                    Booking Documents / Vouchers
                                </h1>

                                <p className="mt-2 max-w-2xl text-sm text-gray-200">
                                    Create, generate, preview and download booking confirmations,
                                    receipts, vouchers and trip summaries.
                                </p>
                            </div>

                            {can(user, 'create booking documents') && (
                                <Link
                                    href={route('admin.booking-documents.create')}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-gray-100"
                                >
                                    <Plus className="h-4 w-4" />
                                    Create Document
                                </Link>
                            )}
                        </div>
                    </div>

                    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                        <form onSubmit={submitFilters} className="grid gap-4 md:grid-cols-3">
                            <div>
                                <label className="mb-1 block text-sm font-medium text-gray-700">
                                    Search
                                </label>
                                <div className="relative">
                                    <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                                    <input
                                        type="text"
                                        name="search"
                                        defaultValue={filters.search ?? ''}
                                        placeholder="Title, document number, customer..."
                                        className="w-full rounded-xl border-gray-300 pl-9 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    />
                                </div>
                            </div>

                            <SelectFilter
                                label="Document Type"
                                name="document_type"
                                value={filters.document_type}
                                options={documentTypes}
                            />

                            <SelectFilter
                                label="Status"
                                name="status"
                                value={filters.status}
                                options={statuses}
                            />

                            <div className="flex flex-wrap gap-2 md:col-span-3">
                                <button
                                    type="submit"
                                    className="rounded-xl bg-gray-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-gray-800"
                                >
                                    Apply Filters
                                </button>

                                <button
                                    type="button"
                                    onClick={resetFilters}
                                    className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                                >
                                    Reset
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                        <div className="border-b border-gray-100 px-5 py-4">
                            <h3 className="text-base font-semibold text-gray-900">
                                Documents
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">
                                Generate PDFs directly from existing booking document content.
                            </p>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 text-sm">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <Th>Document</Th>
                                        <Th>Customer</Th>
                                        <Th>Package</Th>
                                        <Th>Dates</Th>
                                        <Th>Status</Th>
                                        <Th>PDF Export</Th>
                                        <Th className="text-right">Actions</Th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100 bg-white">
                                    {data.length === 0 && (
                                        <tr>
                                            <td colSpan="7" className="px-4 py-10 text-center text-gray-500">
                                                No booking documents found. Paperwork has briefly spared us.
                                            </td>
                                        </tr>
                                    )}

                                    {data.map((document) => {
                                        const booking = document.tour_booking;
                                        const tourPackage = booking?.tour_package;

                                        return (
                                            <tr key={document.uuid || document.id} className="hover:bg-gray-50">
                                                <Td>
                                                    <div className="font-semibold text-gray-900">
                                                        {document.title}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        {document.document_number ?? '-'}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        {documentTypes[document.document_type] ?? document.document_type}
                                                    </div>
                                                </Td>

                                                <Td>
                                                    <div className="font-medium text-gray-900">
                                                        {booking?.customer_name ?? document.customer_name ?? '-'}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        {booking?.customer_email ?? '-'}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        {booking?.customer_phone ?? '-'}
                                                    </div>
                                                </Td>

                                                <Td>
                                                    <div className="font-medium text-gray-900">
                                                        {tourPackage?.title ?? document.tour_package_title ?? '-'}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        Travel: {booking?.travel_date ?? '-'}
                                                    </div>
                                                </Td>

                                                <Td>
                                                    <div className="text-gray-900">
                                                        Issue: {document.issue_date ?? '-'}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        Valid: {document.valid_from ?? '-'} to {document.valid_until ?? '-'}
                                                    </div>
                                                </Td>

                                                <Td>
                                                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusClass(document.status)}`}>
                                                        {statuses[document.status] ?? document.status}
                                                    </span>
                                                </Td>

                                                <Td>
                                                    <BookingDocumentPdfActions
                                                        document={document}
                                                        canGenerate={canGeneratePdf}
                                                        canView={canViewDocuments}
                                                        size="xs"
                                                    />
                                                </Td>

                                                <Td className="text-right">
                                                    <div className="flex justify-end gap-2">
                                                        {can(user, 'edit booking documents') && (
                                                            <Link
                                                                href={route('admin.booking-documents.edit', document.uuid)}
                                                                className="inline-flex rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-100"
                                                                title="Edit document"
                                                            >
                                                                <Edit className="h-4 w-4" />
                                                            </Link>
                                                        )}

                                                        {can(user, 'delete booking documents') && (
                                                            <button
                                                                type="button"
                                                                onClick={() => deleteDocument(document)}
                                                                className="inline-flex rounded-lg border border-red-200 p-2 text-red-600 transition hover:bg-red-50"
                                                                title="Delete document"
                                                            >
                                                                <Trash2 className="h-4 w-4" />
                                                            </button>
                                                        )}
                                                    </div>
                                                </Td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        {documents?.links?.length > 0 && (
                            <div className="border-t border-gray-100 px-4 py-4">
                                <div className="flex flex-wrap gap-2">
                                    {documents.links.map((link, index) => (
                                        <Link
                                            key={index}
                                            href={link.url ?? '#'}
                                            preserveScroll
                                            preserveState
                                            className={`rounded-lg px-3 py-1 text-sm ${
                                                link.active
                                                    ? 'bg-indigo-600 text-white'
                                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                            } ${!link.url ? 'pointer-events-none opacity-50' : ''}`}
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}

function SelectFilter({ label, name, value, options }) {
    return (
        <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
                {label}
            </label>

            <select
                name={name}
                defaultValue={value ?? ''}
                className="w-full rounded-xl border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            >
                <option value="">All</option>
                {Object.entries(options).map(([key, optionLabel]) => (
                    <option key={key} value={key}>
                        {optionLabel}
                    </option>
                ))}
            </select>
        </div>
    );
}

function Th({ children, className = '' }) {
    return (
        <th className={`whitespace-nowrap px-4 py-3 text-left font-semibold text-gray-600 ${className}`}>
            {children}
        </th>
    );
}

function Td({ children, className = '' }) {
    return (
        <td className={`whitespace-nowrap px-4 py-4 text-sm text-gray-600 ${className}`}>
            {children}
        </td>
    );
}
