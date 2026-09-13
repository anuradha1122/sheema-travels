import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import Form from './Form';

export default function Create({
    statusOptions = {},
    defaults = {},
}) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        slug: '',

        short_description: '',
        description: '',

        province: '',
        district: '',

        best_time_to_visit: '',
        highlights: '',

        latitude: '',
        longitude: '',

        featured_image: null,
        banner_image: null,

        status: defaults.status ?? 'active',
        is_featured: defaults.is_featured ?? false,
        sort_order: defaults.sort_order ?? 0,

        meta_title: '',
        meta_description: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('admin.destinations.store'), {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-xl font-bold text-slate-900">
                        Create Destination
                    </h1>

                    <p className="text-sm text-slate-500">
                        Add a destination detail page for the public website.
                    </p>
                </div>
            }
        >
            <Head title="Create Destination" />

            <Form
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                statusOptions={statusOptions}
                submitLabel="Create Destination"
                onSubmit={submit}
            />
        </AdminLayout>
    );
}
