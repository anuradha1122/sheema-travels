import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import Form from './Form';

export default function Create({
    tourPackages,
    statusOptions,
    discountTypeOptions,
    defaults,
}) {
    const { props } = usePage();

    const { data, setData, post, processing, errors } = useForm({
        tour_package_id: '',
        title: '',
        slug: '',
        short_description: '',
        description: '',
        featured_image: null,
        banner_image: null,
        discount_type: defaults?.discount_type ?? 'none',
        discount_value: '',
        start_date: '',
        end_date: '',
        promo_code: '',
        status: defaults?.status ?? 'draft',
        is_featured: defaults?.is_featured ?? false,
        sort_order: defaults?.sort_order ?? 0,
        meta_title: '',
        meta_description: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('admin.offers.store'), {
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
                        Create Offer
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Add a new promotion or seasonal travel deal.
                    </p>
                </div>
            }
        >
            <Head title="Create Offer" />

            <div className="py-6">
                <div className="mx-auto max-w-6xl sm:px-6 lg:px-8">
                    <Form
                        data={data}
                        setData={setData}
                        errors={errors}
                        processing={processing}
                        onSubmit={submit}
                        submitLabel="Create Offer"
                        tourPackages={tourPackages}
                        statusOptions={statusOptions}
                        discountTypeOptions={discountTypeOptions}
                    />
                </div>
            </div>
        </AdminLayout>
    );
}
