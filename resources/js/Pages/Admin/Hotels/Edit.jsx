import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import Form from './Form';

export default function Edit({
    hotel = {},
    destinations = [],
    statuses = {},
    accommodationTypes = {},
    priceRanges = {},
    starRatings = {},
}) {
    const { props } = usePage();

    const form = useForm({
        _method: 'put',

        destination_id: hotel.destination_id || '',
        name: hotel.name || '',
        slug: hotel.slug || '',
        short_description: hotel.short_description || '',
        description: hotel.description || '',

        featured_image: null,
        gallery_images: [],

        address: hotel.address || '',
        city: hotel.city || '',
        district: hotel.district || '',
        province: hotel.province || '',

        star_rating: hotel.star_rating || '',
        accommodation_type: hotel.accommodation_type || 'hotel',
        price_range: hotel.price_range || 'mid-range',

        contact_email: hotel.contact_email || '',
        contact_phone: hotel.contact_phone || '',
        website_url: hotel.website_url || '',

        latitude: hotel.latitude || '',
        longitude: hotel.longitude || '',

        amenities: Array.isArray(hotel.amenities)
            ? hotel.amenities.join(', ')
            : '',

        check_in_time: hotel.check_in_time || '',
        check_out_time: hotel.check_out_time || '',

        status: hotel.status || 'draft',
        is_featured: Boolean(hotel.is_featured),
        is_preferred_partner: Boolean(hotel.is_preferred_partner),
        sort_order: hotel.sort_order || 0,

        meta_title: hotel.meta_title || '',
        meta_description: hotel.meta_description || '',
    });

    const submit = (e) => {
        e.preventDefault();

        form.post(route('admin.hotels.update', hotel.uuid), {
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
                        Edit Hotel
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Update hotel details, images, partner status and SEO.
                    </p>
                </div>
            }
        >
            <Head title={`Edit ${hotel.name || 'Hotel'}`} />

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
                        hotel={hotel}
                        submitLabel="Update Hotel"
                    />
                </div>
            </div>
        </AdminLayout>
    );
}
