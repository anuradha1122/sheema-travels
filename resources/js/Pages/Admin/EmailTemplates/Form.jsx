import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import { Link, useForm } from '@inertiajs/react';
import {
    ArrowLeft,
    Eye,
    Mail,
    Save,
} from 'lucide-react';
import { useMemo } from 'react';

export default function Form({
    mode = 'create',
    template = {},
    types = {},
    statuses = {},
    placeholders = [],
    defaults = {},
}) {
    const isEdit = mode === 'edit';

    const { data, setData, post, put, processing, errors } = useForm({
        title: template.title || '',
        slug: template.slug || '',
        template_type: template.template_type || defaults.template_type || 'general',
        subject: template.subject || '',
        body: template.body || '',
        status: template.status || defaults.status || 'active',
        is_default: template.is_default || defaults.is_default || false,
        sort_order: template.sort_order ?? defaults.sort_order ?? 0,
    });

    const previewValues = {
        '{{customer_name}}': 'John Miller',
        '{{customer_email}}': 'john.miller@example.com',
        '{{package_title}}': 'Sri Lanka Classic Tour',
        '{{booking_number}}': 'CEY-BKG-2026-0001',
        '{{travel_date}}': '2026-08-15',
        '{{payment_amount}}': 'USD 500.00',
        '{{balance_amount}}': 'USD 1,200.00',
        '{{document_number}}': 'CEY-DOC-2026-0001',
        '{{company_name}}': 'Friendly Tours',
    };

    const previewSubject = useMemo(() => {
        return replacePlaceholders(data.subject, previewValues);
    }, [data.subject]);

    const previewBody = useMemo(() => {
        return replacePlaceholders(data.body, previewValues);
    }, [data.body]);

    const submit = (event) => {
        event.preventDefault();

        if (isEdit) {
            put(route('admin.email-templates.update', template.uuid), {
                preserveScroll: true,
            });
        } else {
            post(route('admin.email-templates.store'), {
                preserveScroll: true,
            });
        }
    };

    const insertPlaceholder = (placeholder) => {
        setData('body', `${data.body}${data.body ? '\n' : ''}${placeholder}`);
    };

    return (
        <div className="py-6">
            <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
                <div>
                    <Link
                        href={route('admin.email-templates.index')}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-gray-900"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Templates
                    </Link>
                </div>

                <form onSubmit={submit} className="grid gap-6 xl:grid-cols-3">
                    <div className="space-y-6 xl:col-span-2">
                        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                            <div className="mb-5 flex items-center gap-2">
                                <div className="rounded-xl bg-gray-100 p-2 text-gray-700">
                                    <Mail className="h-5 w-5" />
                                </div>
                                <div>
                                    <h3 className="text-base font-semibold text-gray-900">
                                        Template Details
                                    </h3>
                                    <p className="text-sm text-gray-500">
                                        Configure template type, subject and message body.
                                    </p>
                                </div>
                            </div>

                            <div className="grid gap-5 md:grid-cols-2">
                                <div>
                                    <InputLabel htmlFor="title" value="Title" />
                                    <TextInput
                                        id="title"
                                        type="text"
                                        value={data.title}
                                        onChange={(event) => setData('title', event.target.value)}
                                        className="mt-1 block w-full"
                                        placeholder="Booking confirmation template"
                                    />
                                    <InputError message={errors.title} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="slug" value="Slug" />
                                    <TextInput
                                        id="slug"
                                        type="text"
                                        value={data.slug}
                                        onChange={(event) => setData('slug', event.target.value)}
                                        className="mt-1 block w-full"
                                        placeholder="Auto generated if empty"
                                    />
                                    <InputError message={errors.slug} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="template_type" value="Template Type" />
                                    <select
                                        id="template_type"
                                        value={data.template_type}
                                        onChange={(event) => setData('template_type', event.target.value)}
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    >
                                        {Object.entries(types).map(([value, label]) => (
                                            <option key={value} value={value}>
                                                {label}
                                            </option>
                                        ))}
                                    </select>
                                    <InputError message={errors.template_type} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="status" value="Status" />
                                    <select
                                        id="status"
                                        value={data.status}
                                        onChange={(event) => setData('status', event.target.value)}
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    >
                                        {Object.entries(statuses).map(([value, label]) => (
                                            <option key={value} value={value}>
                                                {label}
                                            </option>
                                        ))}
                                    </select>
                                    <InputError message={errors.status} className="mt-2" />
                                </div>

                                <div className="md:col-span-2">
                                    <InputLabel htmlFor="subject" value="Subject" />
                                    <TextInput
                                        id="subject"
                                        type="text"
                                        value={data.subject}
                                        onChange={(event) => setData('subject', event.target.value)}
                                        className="mt-1 block w-full"
                                        placeholder="Your booking confirmation from {{company_name}}"
                                    />
                                    <InputError message={errors.subject} className="mt-2" />
                                </div>

                                <div className="md:col-span-2">
                                    <InputLabel htmlFor="body" value="Body" />
                                    <textarea
                                        id="body"
                                        value={data.body}
                                        onChange={(event) => setData('body', event.target.value)}
                                        rows="14"
                                        className="mt-1 block w-full rounded-md border-gray-300 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                        placeholder={`Dear {{customer_name}},\n\nThank you for choosing {{company_name}}...`}
                                    />
                                    <InputError message={errors.body} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="sort_order" value="Sort Order" />
                                    <TextInput
                                        id="sort_order"
                                        type="number"
                                        min="0"
                                        value={data.sort_order}
                                        onChange={(event) => setData('sort_order', event.target.value)}
                                        className="mt-1 block w-full"
                                    />
                                    <InputError message={errors.sort_order} className="mt-2" />
                                </div>

                                <div className="flex items-end">
                                    <label className="inline-flex items-center gap-2 rounded-xl border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700">
                                        <input
                                            type="checkbox"
                                            checked={data.is_default}
                                            onChange={(event) => setData('is_default', event.target.checked)}
                                            className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                        />
                                        Set as default for this type
                                    </label>
                                    <InputError message={errors.is_default} className="mt-2" />
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end gap-2">
                            <Link
                                href={route('admin.email-templates.index')}
                                className="rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50"
                            >
                                Cancel
                            </Link>

                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-gray-700 disabled:opacity-60"
                            >
                                <Save className="h-4 w-4" />
                                {isEdit ? 'Update Template' : 'Create Template'}
                            </button>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                            <h3 className="text-base font-semibold text-gray-900">
                                Available Placeholders
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">
                                Click to insert into the body. Tiny automation, enormous emotional relief.
                            </p>

                            <div className="mt-4 flex flex-wrap gap-2">
                                {placeholders.map((placeholder) => (
                                    <button
                                        key={placeholder}
                                        type="button"
                                        onClick={() => insertPlaceholder(placeholder)}
                                        className="rounded-lg bg-gray-100 px-2.5 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-200"
                                    >
                                        {placeholder}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                            <div className="mb-4 flex items-center gap-2">
                                <Eye className="h-5 w-5 text-gray-500" />
                                <h3 className="text-base font-semibold text-gray-900">
                                    Preview
                                </h3>
                            </div>

                            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4">
                                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                                    Subject
                                </p>
                                <p className="mt-1 text-sm font-semibold text-gray-900">
                                    {previewSubject || 'Subject preview appears here'}
                                </p>

                                <div className="my-4 border-t border-gray-200" />

                                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                                    Body
                                </p>
                                <div className="mt-2 whitespace-pre-line text-sm leading-6 text-gray-700">
                                    {previewBody || 'Body preview appears here'}
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}

function replacePlaceholders(text, values) {
    let output = text || '';

    Object.entries(values).forEach(([placeholder, value]) => {
        output = output.replaceAll(placeholder, value);
    });

    return output;
}
