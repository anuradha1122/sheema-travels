import AdminLayout from '@/Layouts/AdminLayout';
import { Head, usePage } from '@inertiajs/react';
import Form from './Form';

export default function Edit({
    template = {},
    types = {},
    statuses = {},
    placeholders = [],
}) {
    const { props } = usePage();
    const user = props.auth?.user;

    return (
        <AdminLayout
            user={user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Edit Email Template
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Update reusable email or notification template content.
                    </p>
                </div>
            }
        >
            <Head title={`Edit Template - ${template.title || ''}`} />

            <Form
                mode="edit"
                template={template}
                types={types}
                statuses={statuses}
                placeholders={placeholders}
            />
        </AdminLayout>
    );
}
