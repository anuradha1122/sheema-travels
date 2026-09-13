import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import { BadgePercent } from 'lucide-react';
import Form from './Form';

export default function Create({
    discountTypes = {},
    statuses = {},
    packages = [],
    defaults = {},
}) {
    const { props } = usePage();

    const form = useForm({
        tour_package_id: '',
        code: '',
        title: '',
        description: '',
        discount_type: defaults.discount_type || 'percentage',
        discount_value: '',
        minimum_booking_amount: '',
        maximum_discount_amount: '',
        usage_limit: '',
        valid_from: '',
        valid_until: '',
        restricted_customer_email: '',
        status: defaults.status || 'active',
        admin_note: '',
    });

    const submit = (event) => {
        event.preventDefault();

        form.post(route('admin.promo-codes.store'), {
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            user={props.auth?.user}
            header={
                <div>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">
                        Create Promo Code
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Add a customer discount code for bookings.
                    </p>
                </div>
            }
        >
            <Head title="Create Promo Code" />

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
                                Create Promo Code
                            </h1>

                            <p className="mt-2 max-w-2xl text-sm text-gray-200">
                                Create discounts customers can apply during booking, because apparently humans love typing magic words for cheaper things.
                            </p>
                        </div>
                    </div>

                    <Form
                        mode="create"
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
