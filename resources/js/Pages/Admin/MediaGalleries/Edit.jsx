import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import Form from './Form';

export default function Edit({
    mediaGallery,
    categories,
    statuses,
    destinations,
    tourPackages,
}) {
    const { props } = usePage();

    const form = useForm({
        _method: 'put',
        destination_id: mediaGallery.destination_id || '',
        tour_package_id: mediaGallery.tour_package_id || '',
        title: mediaGallery.title || '',
        slug: mediaGallery.slug || '',
        caption: mediaGallery.caption || '',
        description: mediaGallery.description || '',
        category: mediaGallery.category || 'other',
        image: null,
        alt_text: mediaGallery.alt_text || '',
        status: mediaGallery.status || 'draft',
        is_featured: Boolean(mediaGallery.is_featured),
        sort_order: mediaGallery.sort_order || 0,
        meta_title: mediaGallery.meta_title || '',
        meta_description: mediaGallery.meta_description || '',
    });

    const submit = (e) => {
        e.preventDefault();

        form.post(route('admin.media-galleries.update', mediaGallery.uuid), {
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
                        Edit Gallery Image
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Update gallery image details and visibility.
                    </p>
                </div>
            }
        >
            <Head title={`Edit ${mediaGallery.title}`} />

            <div className="py-6">
                <div className="mx-auto max-w-5xl sm:px-6 lg:px-8">
                    <Form
                        form={form}
                        submit={submit}
                        categories={categories}
                        statuses={statuses}
                        destinations={destinations}
                        tourPackages={tourPackages}
                        mediaGallery={mediaGallery}
                        submitLabel="Update Gallery Image"
                    />
                </div>
            </div>
        </AdminLayout>
    );
}
