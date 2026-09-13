import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import Form from './Form';

export default function Create({
    categories,
    destinations,
    themes = [],
    statusOptions,
    tourTypeOptions,
    difficultyOptions,
    defaults,
}) {
    const { data, setData, post, processing, errors, transform } = useForm({
        tour_category_id: '',
        title: '',
        slug: '',
        short_description: '',
        description: '',
        duration_days: defaults.duration_days ?? 7,
        duration_nights: defaults.duration_nights ?? 6,
        starting_price: '',
        currency: defaults.currency ?? 'USD',

        cover_image: null,
        banner_image: null,

        tour_type: '',
        difficulty_level: '',
        pickup_location: '',
        dropoff_location: '',
        latitude: '',
        longitude: '',
        is_featured: defaults.is_featured ?? false,
        is_popular: defaults.is_popular ?? false,
        status: defaults.status ?? 'active',
        sort_order: defaults.sort_order ?? 0,
        meta_title: '',
        meta_description: '',
        destination_ids: defaults.destination_ids ?? [],
        theme_ids: defaults.theme_ids ?? [],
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

        post(route('admin.tour-packages.store'), {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-xl font-bold text-slate-900">
                        Create Tour Package
                    </h1>
                    <p className="text-sm text-slate-500">
                        Add a new Sri Lanka tour package with destinations and pricing.
                    </p>
                </div>
            }
        >
            <Head title="Create Tour Package" />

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
                submitLabel="Create Package"
            />
        </AdminLayout>
    );
}
