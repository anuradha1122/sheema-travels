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
        title: '',
        slug: '',
        excerpt: '',
        content: '',
        featured_image: null,
        category: '',
        tags: '',
        author_name: defaults.author_name ?? '',
        status: defaults.status ?? 'draft',
        is_featured: defaults.is_featured ?? false,
        published_at: defaults.published_at ?? '',
        sort_order: defaults.sort_order ?? 0,
        meta_title: '',
        meta_description: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('admin.blogs.store'), {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-xl font-bold text-slate-900">
                        Create Blog Article
                    </h1>
                    <p className="text-sm text-slate-500">
                        Add travel guides, destination stories and SEO articles.
                    </p>
                </div>
            }
        >
            <Head title="Create Blog Article" />

            <Form
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                statusOptions={statusOptions}
                packages={packages}
                submitLabel="Create Article"
                onSubmit={submit}
            />
        </AdminLayout>
    );
}
