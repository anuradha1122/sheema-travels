import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import Form from './Form';

export default function Create({ categoryOptions, statusOptions, defaults }) {
    const { props } = usePage();

    const { data, setData, post, processing, errors } = useForm({
        title: '',
        slug: '',
        short_description: '',
        description: '',
        category: defaults?.category ?? 'travel guide',
        file: null,
        featured_image: null,
        status: defaults?.status ?? 'draft',
        is_featured: defaults?.is_featured ?? false,
        sort_order: defaults?.sort_order ?? 0,
        meta_title: '',
        meta_description: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('admin.travel-resources.store'), {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            user={props.auth?.user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Create Travel Resource
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Add a downloadable travel guide or document.
                    </p>
                </div>
            }
        >
            <Head title="Create Travel Resource" />

            <div className="py-6">
                <div className="mx-auto max-w-6xl sm:px-6 lg:px-8">
                    <Form
                        data={data}
                        setData={setData}
                        errors={errors}
                        processing={processing}
                        onSubmit={submit}
                        submitLabel="Create Resource"
                        categoryOptions={categoryOptions}
                        statusOptions={statusOptions}
                    />
                </div>
            </div>
        </AdminLayout>
    );
}
