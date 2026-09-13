import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import Form from './Form';

export default function Edit({
    rentalVehicle,
    statusOptions,
    vehicleTypeOptions,
}) {
    const { data, setData, post, processing, errors, transform } = useForm({
        _method: 'put',
        name: rentalVehicle.name || '',
        slug: rentalVehicle.slug || '',
        vehicle_type: rentalVehicle.vehicle_type || '',
        short_description: rentalVehicle.short_description || '',
        description: rentalVehicle.description || '',
        passenger_capacity: rentalVehicle.passenger_capacity || '',
        luggage_capacity: rentalVehicle.luggage_capacity || '',
        transmission: rentalVehicle.transmission || '',
        fuel_type: rentalVehicle.fuel_type || '',
        has_ac: Boolean(rentalVehicle.has_ac),
        image: null,
        remove_image: false,
        base_price: rentalVehicle.base_price || '',
        currency: rentalVehicle.currency || 'USD',
        status: rentalVehicle.status || 'active',
        is_featured: Boolean(rentalVehicle.is_featured),
        sort_order: rentalVehicle.sort_order || 0,
    });

    const submit = (e) => {
        e.preventDefault();

        transform((payload) => {
            const nextPayload = { ...payload };

            if (!nextPayload.image) {
                delete nextPayload.image;
            }

            return nextPayload;
        });

        post(route('admin.rental-vehicles.update', rentalVehicle.uuid), {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-xl font-bold text-slate-900">
                        Edit Rental Vehicle
                    </h1>
                    <p className="text-sm text-slate-500">
                        Update vehicle details, image and status.
                    </p>
                </div>
            }
        >
            <Head title={`Edit ${rentalVehicle.name}`} />

            <Form
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                onSubmit={submit}
                statusOptions={statusOptions}
                vehicleTypeOptions={vehicleTypeOptions}
                rentalVehicle={rentalVehicle}
                submitLabel="Update Vehicle"
            />
        </AdminLayout>
    );
}
