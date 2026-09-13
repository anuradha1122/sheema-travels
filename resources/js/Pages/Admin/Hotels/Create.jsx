import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import Form from './Form';

export default function Create({
    destinations = [],
    statuses = {},
    accommodationTypes = {},
    priceRanges = {},
    starRatings = {},
    defaults = {},
}) {
    const { props } = usePage();

    const form = useForm({
        destination_id: '',
        name: '',
        slug: '',
        short_description: '',
        description: '',
        featured_image: null,
        gallery_images: [],
        address: '',
        city: '',
        district: '',
        province: '',
        star_rating: '',
        accommodation_type: defaults.accommodation_type || 'hotel',
        price_range: defaults.price_range || 'mid-range',
        contact_email: '',
        contact_phone: '',
        website_url: '',
        latitude: '',
        longitude: '',
        amenities: '',
        check_in_time: '',
        check_out_time: '',
        status: defaults.status || 'draft',
        is_featured: Boolean(defaults.is_featured),
        is_preferred_partner: Boolean(defaults.is_preferred_partner),
        sort_order: defaults.sort_order || 0,
        meta_title: '',
        meta_description: '',
    });

    const submit = (e) => {
        e.preventDefault();

        form.post(route('admin.hotels.store'), {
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
                        Create Hotel
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Add a new hotel or accommodation partner.
                    </p>
                </div>
            }
        >
            <Head title="Create Hotel" />

            <div className="py-6">
                <div className="mx-auto max-w-5xl sm:px-6 lg:px-8">
                    <Form
                        form={form}
                        submit={submit}
                        destinations={destinations}
                        statuses={statuses}
                        accommodationTypes={accommodationTypes}
                        priceRanges={priceRanges}
                        starRatings={starRatings}
                        submitLabel="Create Hotel"
                    />
                </div>
            </div>
        </AdminLayout>
    );
}
