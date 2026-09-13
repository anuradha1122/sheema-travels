import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import Form from './Form';

export default function Edit({
    tourPackage,
    categories,
    destinations,
    themes = [],
    statusOptions,
    tourTypeOptions,
    difficultyOptions,
}) {
    const { data, setData, post, processing, errors, transform } = useForm({
        _method: 'put',

        tour_category_id: tourPackage.tour_category_id ?? '',
        title: tourPackage.title ?? '',
        slug: tourPackage.slug ?? '',
        short_description: tourPackage.short_description ?? '',
        description: tourPackage.description ?? '',
        duration_days: tourPackage.duration_days ?? 1,
        duration_nights: tourPackage.duration_nights ?? 0,
        starting_price: tourPackage.starting_price ?? '',
        currency: tourPackage.currency ?? 'USD',

        cover_image: null,
        banner_image: null,

        tour_type: tourPackage.tour_type ?? '',
        difficulty_level: tourPackage.difficulty_level ?? '',
        pickup_location: tourPackage.pickup_location ?? '',
        dropoff_location: tourPackage.dropoff_location ?? '',
        latitude: tourPackage.latitude ?? '',
        longitude: tourPackage.longitude ?? '',
        is_featured: Boolean(tourPackage.is_featured),
        is_popular: Boolean(tourPackage.is_popular),
        status: tourPackage.status ?? 'active',
        sort_order: tourPackage.sort_order ?? 0,
        meta_title: tourPackage.meta_title ?? '',
        meta_description: tourPackage.meta_description ?? '',
        destination_ids: tourPackage.destination_ids ?? [],
        theme_ids: tourPackage.theme_ids ?? [],
    });

    const submit = (e) => {
        e.preventDefault();

        transform((formData) => {
            const payload = { ...formData };

            if (!payload.cover_image) {
                delete payload.cover_image;
            }

            if (!payload.banner_image) {
                delete payload.banner_image;
            }

            return payload;
        });

        post(route('admin.tour-packages.update', tourPackage.uuid), {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-xl font-bold text-slate-900">
                        Edit Tour Package
                    </h1>
                    <p className="text-sm text-slate-500">
                        Update package details, destinations, themes and images.
                    </p>
                </div>
            }
        >
            <Head title={`Edit ${tourPackage.title}`} />

            <Form
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                onSubmit={submit}
                categories={categories}
                destinations={destinations}
                themes={themes}
                statusOptions={statusOptions}
                tourTypeOptions={tourTypeOptions}
                difficultyOptions={difficultyOptions}
                tourPackage={tourPackage}
                submitLabel="Update Package"
            />
        </AdminLayout>
    );
}
