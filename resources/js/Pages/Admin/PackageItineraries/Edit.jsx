import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import Form from './Form';

export default function Edit({
    packageItinerary,
    tourPackages,
    statusOptions,
}) {
    const { data, setData, post, processing, errors, transform } = useForm({
        _method: 'put',

        tour_package_id: packageItinerary.tour_package_id ?? '',
        day_number: packageItinerary.day_number ?? '',
        title: packageItinerary.title ?? '',
        location_name: packageItinerary.location_name ?? '',
        latitude: packageItinerary.latitude ?? '',
        longitude: packageItinerary.longitude ?? '',
        description: packageItinerary.description ?? '',
        activities_text: packageItinerary.activities_text ?? '',
        highlights_text: packageItinerary.highlights_text ?? '',
        accommodation: packageItinerary.accommodation ?? '',
        meal_plan: packageItinerary.meal_plan ?? '',
        travel_time: packageItinerary.travel_time ?? '',
        transport_mode: packageItinerary.transport_mode ?? '',

        image: null,
        gallery_images: [],
        gallery_captions: [],
        gallery_existing_captions: Object.fromEntries(
            (packageItinerary.galleries || []).map((image) => [
                image.id,
                image.caption || '',
            ])
        ),
        replace_gallery: false,

        status: packageItinerary.status ?? 'active',
        sort_order: packageItinerary.sort_order ?? 0,
    });

    const submit = (e) => {
        e.preventDefault();

        transform((formData) => {
            const payload = { ...formData };

            if (!payload.image) {
                delete payload.image;
            }

            if (!payload.gallery_images || payload.gallery_images.length === 0) {
                delete payload.gallery_images;
                delete payload.gallery_captions;
                payload.replace_gallery = false;
            }

            return payload;
        });

        post(route('admin.package-itineraries.update', packageItinerary.uuid), {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-xl font-bold text-slate-900">
                        Edit Itinerary Day
                    </h1>
                    <p className="text-sm text-slate-500">
                        Update day plan, activities, stay, meals and transport.
                    </p>
                </div>
            }
        >
            <Head title={`Edit Day ${packageItinerary.day_number}`} />

            <Form
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                onSubmit={submit}
                tourPackages={tourPackages}
                statusOptions={statusOptions}
                packageItinerary={packageItinerary}
                submitLabel="Update Itinerary Day"
            />
        </AdminLayout>
    );
}
