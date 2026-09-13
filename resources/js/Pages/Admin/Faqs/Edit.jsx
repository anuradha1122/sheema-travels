import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import Form from './Form';

export default function Edit({
    faq,
    statusOptions = {},
}) {
    const { data, setData, put, processing, errors } = useForm({
        question: faq.question ?? '',
        answer: faq.answer ?? '',
        category: faq.category ?? '',
        status: faq.status ?? 'active',
        is_featured: faq.is_featured ?? false,
        sort_order: faq.sort_order ?? 0,
    });

    const submit = (e) => {
        e.preventDefault();

        put(route('admin.faqs.update', faq.uuid), {
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-xl font-bold text-slate-900">
                        Edit FAQ
                    </h1>
                    <p className="text-sm text-slate-500">
                        Update FAQ content and display settings.
                    </p>
                </div>
            }
        >
            <Head title={`Edit FAQ - ${faq.question}`} />

            <Form
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                statusOptions={statusOptions}
                submitLabel="Update FAQ"
                onSubmit={submit}
            />
        </AdminLayout>
    );
}
