import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import Form from './Form';

function toDateTimeLocal(value) {
    if (!value) {
        return '';
    }

    const date = new Date(value);
    const offset = date.getTimezoneOffset();
    const localDate = new Date(date.getTime() - offset * 60 * 1000);

    return localDate.toISOString().slice(0, 16);
}

export default function Edit({
    blogPost,
    statusOptions = {},
    packages = [],
}) {
    const { data, setData, post, processing, errors } = useForm({
        _method: 'put',
        tour_package_id: blogPost.tour_package_id ?? '',
        title: blogPost.title ?? '',
        slug: blogPost.slug ?? '',
        excerpt: blogPost.excerpt ?? '',
        content: blogPost.content ?? '',
        featured_image: null,
        remove_featured_image: false,
        category: blogPost.category ?? '',
        tags: blogPost.tags ?? '',
        author_name: blogPost.author_name ?? '',
        status: blogPost.status ?? 'draft',
        is_featured: blogPost.is_featured ?? false,
        published_at: toDateTimeLocal(blogPost.published_at),
        sort_order: blogPost.sort_order ?? 0,
        meta_title: blogPost.meta_title ?? '',
        meta_description: blogPost.meta_description ?? '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('admin.blogs.update', blogPost.uuid), {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-xl font-bold text-slate-900">
                        Edit Blog Article
                    </h1>
                    <p className="text-sm text-slate-500">
                        Update article content, publishing status and SEO settings.
                    </p>
                </div>
            }
        >
            <Head title={`Edit Blog - ${blogPost.title}`} />

            <Form
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                statusOptions={statusOptions}
                packages={packages}
                submitLabel="Update Article"
                onSubmit={submit}
                blogPost={blogPost}
            />
        </AdminLayout>
    );
}
