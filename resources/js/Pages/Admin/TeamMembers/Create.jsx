import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import Form from './Form';

export default function Create({
    statusOptions = {},
    defaults = {},
}) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        designation: '',
        bio: '',
        photo: null,
        email: '',
        phone: '',
        facebook_url: '',
        instagram_url: '',
        linkedin_url: '',
        status: defaults.status ?? 'active',
        is_featured: defaults.is_featured ?? false,
        sort_order: defaults.sort_order ?? 0,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('admin.team-members.store'), {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-xl font-bold text-slate-900">
                        Create Team Member
                    </h1>
                    <p className="text-sm text-slate-500">
                        Add a team member profile for the public website.
                    </p>
                </div>
            }
        >
            <Head title="Create Team Member" />

            <Form
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                statusOptions={statusOptions}
                submitLabel="Create Team Member"
                onSubmit={submit}
            />
        </AdminLayout>
    );
}
