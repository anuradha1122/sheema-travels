import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import Form from './Form';

export default function Edit({ tourCategory, statusOptions }) {
    const { data, setData, put, processing, errors } = useForm({
        name: tourCategory.name ?? '',
        slug: tourCategory.slug ?? '',
        description: tourCategory.description ?? '',
        status: tourCategory.status ?? 'active',
        sort_order: tourCategory.sort_order ?? 0,
    });

    const submit = (e) => {
        e.preventDefault();

        put(route('admin.tour-categories.update', tourCategory.uuid));
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-xl font-bold text-slate-900">
                        Edit Tour Category
                    </h1>
                    <p className="text-sm text-slate-500">
                        Update package category details.
                    </p>
                </div>
            }
        >
            <Head title={`Edit ${tourCategory.name}`} />

            <Form
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                onSubmit={submit}
                statusOptions={statusOptions}
                submitLabel="Update Category"
            />
        </AdminLayout>
    );
}
