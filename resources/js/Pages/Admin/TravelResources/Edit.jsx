import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import Form from './Form';

export default function Edit({ travelResource, categoryOptions, statusOptions }) {
    const { props } = usePage();

    const { data, setData, post, processing, errors } = useForm({
        _method: 'put',
        title: travelResource.title ?? '',
        slug: travelResource.slug ?? '',
        short_description: travelResource.short_description ?? '',
        description: travelResource.description ?? '',
        category: travelResource.category ?? '',
        file: null,
        featured_image: null,
        remove_file: false,
        remove_featured_image: false,
        status: travelResource.status ?? 'draft',
        is_featured: travelResource.is_featured ?? false,
        sort_order: travelResource.sort_order ?? 0,
        meta_title: travelResource.meta_title ?? '',
        meta_description: travelResource.meta_description ?? '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('admin.travel-resources.update', travelResource.uuid), {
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
                        Edit Travel Resource
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Update resource details, downloadable file, and SEO.
                    </p>
                </div>
            }
        >
            <Head title={`Edit ${travelResource.title}`} />

            <div className="py-6">
                <div className="mx-auto max-w-6xl sm:px-6 lg:px-8">
                    <Form
                        data={data}
                        setData={setData}
                        errors={errors}
                        processing={processing}
                        onSubmit={submit}
                        submitLabel="Update Resource"
                        categoryOptions={categoryOptions}
                        statusOptions={statusOptions}
                        travelResource={travelResource}
                    />
                </div>
            </div>
        </AdminLayout>
    );
}
