import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import { BadgePercent } from 'lucide-react';
import Form from './Form';

export default function Edit({
    promoCode,
    discountTypes = {},
    statuses = {},
    packages = [],
}) {
    const { props } = usePage();

    const form = useForm({
        tour_package_id: promoCode.tour_package_id || '',
        code: promoCode.code || '',
        title: promoCode.title || '',
        description: promoCode.description || '',
        discount_type: promoCode.discount_type || 'percentage',
        discount_value: promoCode.discount_value || '',
        minimum_booking_amount: promoCode.minimum_booking_amount || '',
        maximum_discount_amount: promoCode.maximum_discount_amount || '',
        usage_limit: promoCode.usage_limit || '',
        valid_from: promoCode.valid_from || '',
        valid_until: promoCode.valid_until || '',
        restricted_customer_email: promoCode.restricted_customer_email || '',
        status: promoCode.status || 'active',
        admin_note: promoCode.admin_note || '',
        _method: 'put',
    });

    const submit = (event) => {
        event.preventDefault();

        form.post(promoCode.update_url, {
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            user={props.auth?.user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Edit Promo Code
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Update discount rules and validity.
                    </p>
                </div>
            }
        >
            <Head title="Edit Promo Code" />

            <div className="py-6">
                <div className="mx-auto max-w-5xl space-y-6 px-4 sm:px-6 lg:px-8">
                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-cyan-900 p-6 text-white shadow-xl">
                        <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-cyan-400/20 blur-3xl" />
                        <div className="absolute -bottom-20 left-10 h-52 w-52 rounded-full bg-indigo-400/20 blur-3xl" />

                        <div className="relative">
                            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/80">
                                <BadgePercent className="h-4 w-4" />
                                Promo code
                            </div>

                            <h1 className="mt-4 text-2xl font-bold">
                                Edit Promo Code
                            </h1>

                            <p className="mt-2 max-w-2xl text-sm text-gray-200">
                                Change discount rules carefully. One typo and suddenly everyone gets a luxury tour for pocket change. Splendid disaster.
                            </p>
                        </div>
                    </div>

                    <Form
                        mode="edit"
                        form={form}
                        discountTypes={discountTypes}
                        statuses={statuses}
                        packages={packages}
                        onSubmit={submit}
                    />
                </div>
            </div>
        </AdminLayout>
    );
}
