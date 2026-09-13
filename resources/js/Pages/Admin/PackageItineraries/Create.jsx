import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import Form from './Form';

export default function Create({
    tourPackages,
    statusOptions,
    defaults,
}) {
    const { data, setData, post, processing, errors } = useForm({
        tour_package_id: defaults.tour_package_id ?? '',
        day_number: '',
        title: '',
        location_name: '',
        latitude: '',
        longitude: '',
        description: '',
        activities_text: '',
        highlights_text: '',
        accommodation: '',
        meal_plan: '',
        travel_time: '',
        transport_mode: '',

        image: null,
        gallery_images: [],
        gallery_captions: [],
        gallery_existing_captions: {},
        replace_gallery: false,

        status: defaults.status ?? 'active',
        sort_order: defaults.sort_order ?? 0,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('admin.package-itineraries.store'), {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-xl font-bold text-slate-900">
                        Create Itinerary Day
                    </h1>
                    <p className="text-sm text-slate-500">
                        Add a day-by-day plan to a tour package.
                    </p>
                </div>
            }
        >
            <Head title="Create Itinerary Day" />

            <Form
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                onSubmit={submit}
                tourPackages={tourPackages}
                statusOptions={statusOptions}
                submitLabel="Create Itinerary Day"
            />
        </AdminLayout>
    );
}
