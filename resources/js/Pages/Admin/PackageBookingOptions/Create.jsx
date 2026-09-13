import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import Form from './Form';

export default function Create({
    tourPackages = [],
    types = {},
    priceTypes = {},
    statuses = {},
    defaults = {},
}) {
    const { props } = usePage();

    const form = useForm({
        tour_package_id: '',
        type: defaults.type || 'hotel_level',
        title: '',
        subtitle: '',
        description: '',
        star_rating: '',
        capacity: '',
        price_type: defaults.price_type || 'included',
        extra_price: 0,
        currency: defaults.currency || 'USD',
        is_default: Boolean(defaults.is_default),
        status: defaults.status || 'active',
        sort_order: defaults.sort_order || 0,
    });

    const submit = (e) => {
        e.preventDefault();

        form.post(route('admin.package-booking-options.store'), {
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            user={props.auth?.user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Create Booking Option
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Add hotel comfort, vehicle preference or package upgrade option.
                    </p>
                </div>
            }
        >
            <Head title="Create Booking Option" />

            <div className="py-6">
                <div className="mx-auto max-w-5xl sm:px-6 lg:px-8">
                    <Form
                        form={form}
                        submit={submit}
                        tourPackages={tourPackages}
                        types={types}
                        priceTypes={priceTypes}
                        statuses={statuses}
                        submitLabel="Create Option"
                    />
                </div>
            </div>
        </AdminLayout>
    );
}
