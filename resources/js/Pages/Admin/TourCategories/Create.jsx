import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import Form from './Form';

export default function Create({ statusOptions, defaults }) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        slug: '',
        description: '',
        status: defaults.status ?? 'active',
        sort_order: defaults.sort_order ?? 0,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('admin.tour-categories.store'));
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-xl font-bold text-slate-900">
                        Create Tour Category
                    </h1>
                    <p className="text-sm text-slate-500">
                        Add a package category for tours.
                    </p>
                </div>
            }
        >
            <Head title="Create Tour Category" />

            <Form
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                onSubmit={submit}
                statusOptions={statusOptions}
                submitLabel="Create Category"
            />
        </AdminLayout>
    );
}
