import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import Form from './Form';

export default function Edit({
    packageInclusion,
    packages = [],
    typeOptions = {},
    statusOptions = {},
}) {
    const { data, setData, put, processing, errors } = useForm({
        tour_package_id: packageInclusion.tour_package_id || '',
        type: packageInclusion.type || 'inclusion',
        title: packageInclusion.title || '',
        description: packageInclusion.description || '',
        status: packageInclusion.status || 'active',
        sort_order: packageInclusion.sort_order ?? 0,
    });

    const submit = (e) => {
        e.preventDefault();

        put(route('admin.package-inclusions.update', packageInclusion.uuid), {
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Edit Package Item
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Update inclusion, exclusion, or condition details.
                    </p>
                </div>
            }
        >
            <Head title="Edit Package Item" />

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
                        submitLabel="Update Item"
                        onSubmit={submit}
                    />
                </div>
            </div>
        </AdminLayout>
    );
}
