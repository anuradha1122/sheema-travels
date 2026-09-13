import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import Form from './Form';

export default function Edit({
    destination,
    statusOptions = {},
}) {
    const { data, setData, post, processing, errors } = useForm({
        _method: 'put',

        name: destination.name ?? '',
        slug: destination.slug ?? '',

        short_description: destination.short_description ?? '',
        description: destination.description ?? '',

        province: destination.province ?? '',
        district: destination.district ?? '',

        best_time_to_visit: destination.best_time_to_visit ?? '',
        highlights: destination.highlights ?? '',

        latitude: destination.latitude ?? '',
        longitude: destination.longitude ?? '',

        featured_image: null,
        banner_image: null,

        remove_featured_image: false,
        remove_banner_image: false,

        status: destination.status ?? 'active',
        is_featured: Boolean(destination.is_featured),
        sort_order: destination.sort_order ?? 0,

        meta_title: destination.meta_title ?? '',
        meta_description: destination.meta_description ?? '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(
            route('admin.destinations.update', destination.uuid),
            {
                forceFormData: true,
                preserveScroll: true,
            }
        );
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-xl font-bold text-slate-900">
                        Edit Destination
                    </h1>

                    <p className="text-sm text-slate-500">
                        Update destination page content, images and SEO settings.
                    </p>
                </div>
            }
        >
            <Head
                title={`Edit Destination - ${destination.name}`}
            />

            <Form
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                statusOptions={statusOptions}
                submitLabel="Update Destination"
                onSubmit={submit}
                destination={destination}
            />
        </AdminLayout>
    );
}
