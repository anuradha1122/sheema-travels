import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import Form from './Form';

export default function Create({
    statusOptions = {},
    packages = [],
    defaults = {},
}) {
    const { data, setData, post, processing, errors } = useForm({
        tour_package_id: '',
        customer_name: '',
        country: '',
        rating: defaults.rating ?? 5,
        review_text: '',
        image: null,
        status: defaults.status ?? 'active',
        is_featured: defaults.is_featured ?? false,
        sort_order: defaults.sort_order ?? 0,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('admin.reviews.store'), {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-xl font-bold text-slate-900">
                        Create Review
                    </h1>
                    <p className="text-sm text-slate-500">
                        Add a customer testimonial for the public website.
                    </p>
                </div>
            }
        >
            <Head title="Create Review" />

            <Form
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                statusOptions={statusOptions}
                packages={packages}
                submitLabel="Create Review"
                onSubmit={submit}
            />
        </AdminLayout>
    );
}
