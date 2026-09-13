import AdminLayout from '@/Layouts/AdminLayout';
import { Head, usePage } from '@inertiajs/react';
import Form from './Form';

export default function Create({
    types = {},
    statuses = {},
    placeholders = [],
    defaults = {},
}) {
    const { props } = usePage();
    const user = props.auth?.user;

    return (
        <AdminLayout
            user={user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Create Email Template
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Add a reusable email or notification template.
                    </p>
                </div>
            }
        >
            <Head title="Create Email Template" />

            <Form
                mode="create"
                types={types}
                statuses={statuses}
                placeholders={placeholders}
                defaults={defaults}
            />
        </AdminLayout>
    );
}
