import AdminLayout from '@/Layouts/AdminLayout';
import { can } from '@/Utils/can';
import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    Pencil,
    Plus,
    Search,
    Star,
    Trash2,
    UserRound,
    X,
} from 'lucide-react';
import { useState } from 'react';

function imageUrl(path) {
    return path ? `/storage/${path}` : '/images/package-placeholder.jpg';
}

function statusClass(status) {
    return {
        active: 'bg-teal-50 text-teal-700 ring-teal-600/20',
        inactive: 'bg-slate-100 text-slate-700 ring-slate-500/20',
    }[status] || 'bg-slate-100 text-slate-700 ring-slate-500/20';
}

export default function Index({
    teamMembers,
    filters = {},
    statusOptions = {},
}) {
    const { props } = usePage();
    const user = props.auth?.user;
    const flash = props.flash || {};

    const canCreate = can(user, 'create team members');
    const canEdit = can(user, 'edit team members');
    const canDelete = can(user, 'delete team members');

    const [search, setSearch] = useState(filters.search || '');
    const [status, setStatus] = useState(filters.status || '');
    const [isFeatured, setIsFeatured] = useState(filters.is_featured ?? '');

    const applyFilters = (e) => {
        e.preventDefault();

        router.get(
            route('admin.team-members.index'),
            {
                search,
                status,
                is_featured: isFeatured,
            },
            {
                preserveState: true,
                replace: true,
            }
        );
    };

    const resetFilters = () => {
        setSearch('');
        setStatus('');
        setIsFeatured('');

        router.get(
            route('admin.team-members.index'),
            {},
            {
                preserveState: true,
                replace: true,
            }
        );
    };

    const destroy = (teamMember) => {
        if (!confirm(`Delete team member "${teamMember.name}"?`)) {
            return;
        }

        router.delete(route('admin.team-members.destroy', teamMember.uuid), {
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-xl font-bold text-slate-900">
                        Team Members
                    </h1>
                    <p className="text-sm text-slate-500">
                        Manage staff, guides and travel consultant profiles.
                    </p>
                </div>
            }
        >
            <Head title="Team Members" />

            <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-black text-slate-900">
                            Team Management
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Add, edit and organize public team profiles.
                        </p>
                    </div>

                    {canCreate && (
                        <Link
                            href={route('admin.team-members.create')}
                            className="inline-flex items-center gap-2 rounded-xl bg-teal-800 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-teal-700"
                        >
                            <Plus className="h-4 w-4" />
                            Add Member
                        </Link>
                    )}
                </div>

                {flash.success && (
                    <div className="rounded-2xl border border-teal-200 bg-teal-50 px-5 py-4 text-sm font-semibold text-teal-800">
                        {flash.success}
                    </div>
                )}

                {flash.error && (
                    <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-semibold text-red-700">
                        {flash.error}
                    </div>
                )}

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <form onSubmit={applyFilters} className="grid gap-4 md:grid-cols-4">
                        <div className="md:col-span-2">
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Search
                            </label>

                            <div className="relative">
                                <Search className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Name, designation, email, phone..."
                                    className="w-full rounded-xl border border-slate-300 py-3 pl-10 pr-4 text-sm shadow-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Status
                            </label>

                            <select
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm shadow-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                            >
                                <option value="">All statuses</option>
                                {Object.entries(statusOptions).map(([value, label]) => (
                                    <option key={value} value={value}>
                                        {label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Featured
                            </label>

                            <select
                                value={isFeatured}
                                onChange={(e) => setIsFeatured(e.target.value)}
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm shadow-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                            >
                                <option value="">All</option>
                                <option value="1">Featured only</option>
                                <option value="0">Not featured</option>
                            </select>
                        </div>

                        <div className="flex justify-end gap-3 md:col-span-4">
                            <button
                                type="button"
                                onClick={resetFilters}
                                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
                            >
                                <X className="h-4 w-4" />
                                Reset
                            </button>

                            <button
                                type="submit"
                                className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-bold text-white hover:bg-black"
                            >
                                Filter
                            </button>
                        </div>
                    </form>
                </div>

                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <div className="border-b border-slate-200 px-5 py-4">
                        <h2 className="text-lg font-bold text-slate-900">
                            Team Member List
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Showing {teamMembers?.total || 0} member(s).
                        </p>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-slate-200">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                        Member
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                        Contact
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                        Status
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                        Sort
                                    </th>
                                    <th className="px-4 py-3 text-right text-xs font-bold uppercase tracking-wider text-slate-500">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-200 bg-white">
                                {teamMembers.data?.length > 0 ? (
                                    teamMembers.data.map((teamMember) => (
                                        <tr key={teamMember.uuid} className="hover:bg-slate-50">
                                            <td className="px-4 py-4 align-top">
                                                <div className="flex items-start gap-4">
                                                    <img
                                                        src={imageUrl(teamMember.photo)}
                                                        alt={teamMember.name}
                                                        className="h-16 w-16 rounded-2xl object-cover"
                                                    />

                                                    <div>
                                                        <div className="flex flex-wrap items-center gap-2">
                                                            <p className="font-bold text-slate-900">
                                                                {teamMember.name}
                                                            </p>

                                                            {teamMember.is_featured && (
                                                                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1 text-xs font-bold text-amber-700 ring-1 ring-amber-200">
                                                                    <Star className="h-3 w-3 fill-current" />
                                                                    Featured
                                                                </span>
                                                            )}
                                                        </div>

                                                        {teamMember.designation && (
                                                            <p className="mt-1 text-sm font-semibold text-teal-700">
                                                                {teamMember.designation}
                                                            </p>
                                                        )}

                                                        {teamMember.bio && (
                                                            <p className="mt-2 line-clamp-2 text-sm text-slate-500">
                                                                {teamMember.bio}
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="px-4 py-4 align-top text-sm text-slate-600">
                                                <p>{teamMember.email || '-'}</p>
                                                <p className="mt-1">{teamMember.phone || '-'}</p>
                                            </td>

                                            <td className="px-4 py-4 align-top">
                                                <span
                                                    className={`inline-flex rounded-full px-2 py-1 text-xs font-bold ring-1 ring-inset ${statusClass(teamMember.status)}`}
                                                >
                                                    {statusOptions[teamMember.status] || teamMember.status}
                                                </span>
                                            </td>

                                            <td className="px-4 py-4 align-top text-sm text-slate-500">
                                                {teamMember.sort_order}
                                            </td>

                                            <td className="px-4 py-4 align-top">
                                                <div className="flex justify-end gap-2">
                                                    {canEdit && (
                                                        <Link
                                                            href={route('admin.team-members.edit', teamMember.uuid)}
                                                            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                                                        >
                                                            <Pencil className="h-3.5 w-3.5" />
                                                            Edit
                                                        </Link>
                                                    )}

                                                    {canDelete && (
                                                        <button
                                                            type="button"
                                                            onClick={() => destroy(teamMember)}
                                                            className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-50"
                                                        >
                                                            <Trash2 className="h-3.5 w-3.5" />
                                                            Delete
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan="5"
                                            className="px-4 py-12 text-center text-sm text-slate-500"
                                        >
                                            <UserRound className="mx-auto mb-3 h-10 w-10 text-slate-300" />
                                            No team members found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {teamMembers.links?.length > 3 && (
                        <div className="border-t border-slate-200 px-4 py-3">
                            <div className="flex flex-wrap gap-2">
                                {teamMembers.links.map((link, index) => (
                                    <Link
                                        key={index}
                                        href={link.url || '#'}
                                        preserveScroll
                                        preserveState
                                        className={`rounded-md px-3 py-1.5 text-sm ${
                                            link.active
                                                ? 'bg-teal-800 text-white'
                                                : link.url
                                                    ? 'bg-white text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50'
                                                    : 'cursor-not-allowed bg-slate-100 text-slate-400'
                                        }`}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}
