import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import Form from './Form';

export default function Edit({
    option = {},
    tourPackages = [],
    types = {},
    priceTypes = {},
    statuses = {},
}) {
    const { props } = usePage();

    const form = useForm({
        _method: 'put',
        tour_package_id: option.tour_package_id || '',
        type: option.type || 'hotel_level',
        title: option.title || '',
        subtitle: option.subtitle || '',
        description: option.description || '',
        star_rating: option.star_rating || '',
        capacity: option.capacity || '',
        price_type: option.price_type || 'included',
        extra_price: option.extra_price || 0,
        currency: option.currency || 'USD',
        is_default: Boolean(option.is_default),
        status: option.status || 'active',
        sort_order: option.sort_order || 0,
    });

    const submit = (e) => {
        e.preventDefault();

        form.post(route('admin.package-booking-options.update', option.uuid), {
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            user={props.auth?.user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Edit Booking Option
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Update package booking option details.
                    </p>
                </div>
            }
        >
            <Head title={`Edit ${option.title || 'Booking Option'}`} />

            <div className="py-6">
                <div className="mx-auto max-w-5xl sm:px-6 lg:px-8">
                    <Form
                        form={form}
                        submit={submit}
                        tourPackages={tourPackages}
                        types={types}
                        priceTypes={priceTypes}
                        statuses={statuses}
                        submitLabel="Update Option"
                    />
                </div>
            </div>
        </AdminLayout>
    );
}
