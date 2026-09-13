import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import Form from './Form';

export default function Edit({
    packageGallery,
    tourPackages,
    statusOptions,
}) {
    const { data, setData, post, processing, errors } = useForm({
        _method: 'put',

        tour_package_id: packageGallery.tour_package_id ?? '',
        image: null,
        caption: packageGallery.caption ?? '',
        status: packageGallery.status ?? 'active',
        sort_order: packageGallery.sort_order ?? 0,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('admin.package-galleries.update', packageGallery.uuid), {
            forceFormData: true,
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-xl font-bold text-slate-900">
                        Edit Gallery Image
                    </h1>
                    <p className="text-sm text-slate-500">
                        Update gallery image, caption and publishing status.
                    </p>
                </div>
            }
        >
            <Head title="Edit Gallery Image" />

            <Form
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                onSubmit={submit}
                tourPackages={tourPackages}
                statusOptions={statusOptions}
                packageGallery={packageGallery}
                submitLabel="Update Gallery Image"
            />
        </AdminLayout>
    );
}
