import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import Form from './Form';

export default function Create({
    packages = [],
    typeOptions = {},
    statusOptions = {},
    defaults = {},
}) {
    const { data, setData, post, processing, errors } = useForm({
        tour_package_id: defaults.tour_package_id || '',
        type: defaults.type || 'inclusion',
        title: defaults.title || '',
        description: defaults.description || '',
        status: defaults.status || 'active',
        sort_order: defaults.sort_order ?? 0,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('admin.package-inclusions.store'), {
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Create Package Item
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Add an inclusion, exclusion, or booking condition for a tour package.
                    </p>
                </div>
            }
        >
            <Head title="Create Package Item" />

            <div className="py-6">
                <div className="mx-auto max-w-4xl sm:px-6 lg:px-8">
                    <Form
                        data={data}
                        setData={setData}
                        errors={errors}
                        processing={processing}
                        packages={packages}
                        typeOptions={typeOptions}
                        statusOptions={statusOptions}
                        submitLabel="Create Item"
                        onSubmit={submit}
                    />
                </div>
            </div>
        </AdminLayout>
    );
}
