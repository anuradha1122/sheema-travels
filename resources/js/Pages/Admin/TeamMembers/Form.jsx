import { Link } from '@inertiajs/react';
import {
    ArrowLeft,
    ImagePlus,
    Save,
} from 'lucide-react';

function Input({ label, error, ...props }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
                {label}
            </label>

            <input
                {...props}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm shadow-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
            />

            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
    );
}

function Select({ label, error, children, ...props }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
                {label}
            </label>

            <select
                {...props}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm shadow-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
            >
                {children}
            </select>

            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
    );
}

function Textarea({ label, error, ...props }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
                {label}
            </label>

            <textarea
                {...props}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm shadow-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
            />

            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
    );
}

function imageUrl(path) {
    return path ? `/storage/${path}` : null;
}

export default function Form({
    data,
    setData,
    errors,
    processing,
    statusOptions = {},
    submitLabel = 'Save Team Member',
    onSubmit,
    teamMember = null,
}) {
    return (
        <form onSubmit={onSubmit} className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    Member Details
                </h2>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <Input
                        label="Name *"
                        required
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        error={errors.name}
                        placeholder="Anuradha Pathirana"
                    />

                    <Input
                        label="Designation"
                        value={data.designation}
                        onChange={(e) => setData('designation', e.target.value)}
                        error={errors.designation}
                        placeholder="Travel Consultant"
                    />

                    <Input
                        label="Email"
                        type="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        error={errors.email}
                        placeholder="name@example.com"
                    />

                    <Input
                        label="Phone"
                        value={data.phone}
                        onChange={(e) => setData('phone', e.target.value)}
                        error={errors.phone}
                        placeholder="+94..."
                    />

                    <div className="md:col-span-2">
                        <Textarea
                            label="Bio"
                            rows="6"
                            value={data.bio}
                            onChange={(e) => setData('bio', e.target.value)}
                            error={errors.bio}
                            placeholder="Short profile about the team member..."
                        />
                    </div>
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    Photo
                </h2>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Upload Photo
                        </label>

                        <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center hover:bg-slate-100">
                            <ImagePlus className="h-8 w-8 text-slate-400" />
                            <span className="mt-2 text-sm font-bold text-slate-700">
                                Select Photo
                            </span>
                            <span className="mt-1 text-xs text-slate-500">
                                JPG, PNG or WEBP up to 4MB
                            </span>

                            <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => setData('photo', e.target.files?.[0] || null)}
                            />
                        </label>

                        {errors.photo && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.photo}
                            </p>
                        )}

                        {data.photo && typeof data.photo !== 'string' && (
                            <p className="mt-2 text-sm font-semibold text-teal-700">
                                Selected: {data.photo.name}
                            </p>
                        )}
                    </div>

                    <div>
                        {teamMember?.photo ? (
                            <div>
                                <p className="mb-2 text-sm font-semibold text-slate-700">
                                    Current Photo
                                </p>

                                <img
                                    src={imageUrl(teamMember.photo)}
                                    alt={teamMember.name}
                                    className="h-56 w-full rounded-2xl object-cover"
                                />

                                <label className="mt-4 flex items-center gap-2 text-sm font-semibold text-red-700">
                                    <input
                                        type="checkbox"
                                        checked={data.remove_photo}
                                        onChange={(e) => setData('remove_photo', e.target.checked)}
                                        className="rounded border-slate-300 text-red-600 focus:ring-red-500"
                                    />
                                    Remove current photo
                                </label>
                            </div>
                        ) : (
                            <div className="flex h-56 items-center justify-center rounded-2xl bg-slate-50 text-sm text-slate-400">
                                No photo uploaded
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    Social Links
                </h2>

                <div className="mt-6 grid gap-6 md:grid-cols-3">
                    <Input
                        label="Facebook URL"
                        value={data.facebook_url}
                        onChange={(e) => setData('facebook_url', e.target.value)}
                        error={errors.facebook_url}
                        placeholder="https://facebook.com/..."
                    />

                    <Input
                        label="Instagram URL"
                        value={data.instagram_url}
                        onChange={(e) => setData('instagram_url', e.target.value)}
                        error={errors.instagram_url}
                        placeholder="https://instagram.com/..."
                    />

                    <Input
                        label="LinkedIn URL"
                        value={data.linkedin_url}
                        onChange={(e) => setData('linkedin_url', e.target.value)}
                        error={errors.linkedin_url}
                        placeholder="https://linkedin.com/in/..."
                    />
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    Display Settings
                </h2>

                <div className="mt-6 grid gap-6 md:grid-cols-3">
                    <Select
                        label="Status *"
                        required
                        value={data.status}
                        onChange={(e) => setData('status', e.target.value)}
                        error={errors.status}
                    >
                        {Object.entries(statusOptions).map(([value, label]) => (
                            <option key={value} value={value}>
                                {label}
                            </option>
                        ))}
                    </Select>

                    <Input
                        label="Sort Order"
                        type="number"
                        min="0"
                        value={data.sort_order}
                        onChange={(e) => setData('sort_order', Number(e.target.value || 0))}
                        error={errors.sort_order}
                    />

                    <div className="flex items-end">
                        <label className="flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                            <input
                                type="checkbox"
                                checked={data.is_featured}
                                onChange={(e) => setData('is_featured', e.target.checked)}
                                className="rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                            />
                            <span className="text-sm font-bold text-slate-700">
                                Featured Team Member
                            </span>
                        </label>
                    </div>
                </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                    href={route('admin.team-members.index')}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                </Link>

                <button
                    type="submit"
                    disabled={processing}
                    className="inline-flex items-center gap-2 rounded-xl bg-teal-800 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-teal-700 disabled:opacity-50"
                >
                    <Save className="h-4 w-4" />
                    {processing ? 'Saving...' : submitLabel}
                </button>
            </div>
        </form>
    );
}
