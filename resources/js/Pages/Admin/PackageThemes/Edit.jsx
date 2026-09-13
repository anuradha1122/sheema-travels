import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import Form from './Form';

export default function Edit({
    packageTheme,
    statusOptions = {},
}) {
    const { data, setData, post, processing, errors } = useForm({
        _method: 'put',
        name: packageTheme.name || '',
        slug: packageTheme.slug || '',
        icon: packageTheme.icon || '',
        image: null,
        remove_image: false,
        description: packageTheme.description || '',
        status: packageTheme.status || 'active',
        sort_order: packageTheme.sort_order ?? 0,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('admin.package-themes.update', packageTheme.uuid), {
            preserveScroll: true,
            forceFormData: true,
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Edit Package Theme
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Update reusable tour package theme details.
                    </p>
                </div>
            }
        >
            <Head title="Edit Package Theme" />

            <div className="py-6">
                <div className="mx-auto max-w-4xl sm:px-6 lg:px-8">
                    <Form
                        data={data}
                        setData={setData}
                        errors={errors}
                        processing={processing}
                        statusOptions={statusOptions}
                        submitLabel="Update Theme"
                        onSubmit={submit}
                        existingImage={packageTheme.image}
                    />
                </div>
            </div>
        </AdminLayout>
    );
}
