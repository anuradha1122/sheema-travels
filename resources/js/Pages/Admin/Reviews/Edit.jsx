import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import Form from './Form';

export default function Edit({
    review,
    statusOptions = {},
    packages = [],
}) {
    const { data, setData, post, processing, errors } = useForm({
        _method: 'put',
        tour_package_id: review.tour_package_id ?? '',
        customer_name: review.customer_name ?? '',
        country: review.country ?? '',
        rating: review.rating ?? 5,
        review_text: review.review_text ?? '',
        image: null,
        remove_image: false,
        status: review.status ?? 'active',
        is_featured: review.is_featured ?? false,
        sort_order: review.sort_order ?? 0,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('admin.reviews.update', review.uuid), {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-xl font-bold text-slate-900">
                        Edit Review
                    </h1>
                    <p className="text-sm text-slate-500">
                        Update customer testimonial details.
                    </p>
                </div>
            }
        >
            <Head title={`Edit Review - ${review.customer_name}`} />

            <Form
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                statusOptions={statusOptions}
                packages={packages}
                submitLabel="Update Review"
                onSubmit={submit}
                review={review}
            />
        </AdminLayout>
    );
}
