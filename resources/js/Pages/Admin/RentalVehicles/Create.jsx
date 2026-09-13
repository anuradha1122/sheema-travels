import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import Form from './Form';

export default function Create({
    statusOptions,
    vehicleTypeOptions,
    defaults = {},
}) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        slug: '',
        vehicle_type: '',
        short_description: '',
        description: '',
        passenger_capacity: '',
        luggage_capacity: '',
        transmission: '',
        fuel_type: '',
        has_ac: defaults.has_ac ?? true,
        image: null,
        base_price: '',
        currency: defaults.currency ?? 'USD',
        status: defaults.status ?? 'active',
        is_featured: defaults.is_featured ?? false,
        sort_order: defaults.sort_order ?? 0,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('admin.rental-vehicles.store'), {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-xl font-bold text-slate-900">
                        Add Rental Vehicle
                    </h1>
                    <p className="text-sm text-slate-500">
                        Create a vehicle for public rental service.
                    </p>
                </div>
            }
        >
            <Head title="Add Rental Vehicle" />

            <Form
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                onSubmit={submit}
                statusOptions={statusOptions}
                vehicleTypeOptions={vehicleTypeOptions}
                submitLabel="Create Vehicle"
            />
        </AdminLayout>
    );
}
