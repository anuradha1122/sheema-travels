import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import Form from './Form';

export default function Edit({
    teamMember,
    statusOptions = {},
}) {
    const { data, setData, post, processing, errors } = useForm({
        _method: 'put',
        name: teamMember.name ?? '',
        designation: teamMember.designation ?? '',
        bio: teamMember.bio ?? '',
        photo: null,
        remove_photo: false,
        email: teamMember.email ?? '',
        phone: teamMember.phone ?? '',
        facebook_url: teamMember.facebook_url ?? '',
        instagram_url: teamMember.instagram_url ?? '',
        linkedin_url: teamMember.linkedin_url ?? '',
        status: teamMember.status ?? 'active',
        is_featured: teamMember.is_featured ?? false,
        sort_order: teamMember.sort_order ?? 0,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('admin.team-members.update', teamMember.uuid), {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-xl font-bold text-slate-900">
                        Edit Team Member
                    </h1>
                    <p className="text-sm text-slate-500">
                        Update team member profile and display settings.
                    </p>
                </div>
            }
        >
            <Head title={`Edit Team Member - ${teamMember.name}`} />

            <Form
                data={data}
                setData={setData}
                errors={errors}
                processing={processing}
                statusOptions={statusOptions}
                submitLabel="Update Team Member"
                onSubmit={submit}
                teamMember={teamMember}
            />
        </AdminLayout>
    );
}
