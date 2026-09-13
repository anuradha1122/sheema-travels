import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import Form from './Form';

export default function Create({
    categories,
    statuses,
    destinations,
    tourPackages,
    defaults,
}) {
    const { props } = usePage();

    const form = useForm({
        destination_id: '',
        tour_package_id: '',
        title: '',
        slug: '',
        caption: '',
        description: '',
        category: defaults.category || 'other',
        image: null,
        alt_text: '',
        status: defaults.status || 'draft',
        is_featured: defaults.is_featured || false,
        sort_order: defaults.sort_order || 0,
        meta_title: '',
        meta_description: '',
    });

    const submit = (e) => {
        e.preventDefault();

        form.post(route('admin.media-galleries.store'), {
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
                        Create Gallery Image
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Add a new public photo to the media gallery.
                    </p>
                </div>
            }
        >
            <Head title="Create Gallery Image" />

            <div className="py-6">
                <div className="mx-auto max-w-5xl sm:px-6 lg:px-8">
                    <Form
                        form={form}
                        submit={submit}
                        categories={categories}
                        statuses={statuses}
                        destinations={destinations}
                        tourPackages={tourPackages}
                        submitLabel="Create Gallery Image"
                    />
                </div>
            </div>
        </AdminLayout>
    );
}
