import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import Form from './Form';

export default function Create({
    statusOptions = {},
    defaults = {},
}) {
    const { data, setData, post, processing, errors } = useForm({
        name: defaults.name || '',
        slug: defaults.slug || '',
        icon: defaults.icon || '',
        image: null,
        description: defaults.description || '',
        status: defaults.status || 'active',
        sort_order: defaults.sort_order ?? 0,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('admin.package-themes.store'), {
            preserveScroll: true,
            forceFormData: true,
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Create Package Theme
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Add a reusable theme for tour packages.
                    </p>
                </div>
            }
        >
            <Head title="Create Package Theme" />

            <div className="py-6">
                <div className="mx-auto max-w-4xl sm:px-6 lg:px-8">
                    <Form
                        data={data}
                        setData={setData}
                        errors={errors}
                        processing={processing}
                        statusOptions={statusOptions}
                        submitLabel="Create Theme"
                        onSubmit={submit}
                    />
                </div>
            </div>
        </AdminLayout>
    );
}
