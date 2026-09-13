import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import {
    AlertTriangle,
    Globe2,
    Image,
    Mail,
    MapPin,
    Save,
    Search,
    Share2,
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

            {error && (
                <p className="mt-1 text-sm text-red-600">
                    {error}
                </p>
            )}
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

            {error && (
                <p className="mt-1 text-sm text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}

function FileInput({
    label,
    currentUrl,
    onChange,
    error,
    helper,
}) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
                {label}
            </label>

            {currentUrl && (
                <img
                    src={currentUrl}
                    alt={label}
                    className="mb-3 h-16 rounded-lg border border-slate-200 bg-white object-contain p-2"
                />
            )}

            <input
                type="file"
                accept="image/*"
                onChange={(event) => {
                    const file = event.target.files?.[0] ?? null;
                    onChange(file);
                }}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm"
            />

            {helper && (
                <p className="mt-1 text-xs font-semibold text-slate-500">
                    {helper}
                </p>
            )}

            {error && (
                <p className="mt-1 text-sm text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}

function Section({
    icon: Icon,
    title,
    description,
    children,
}) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-start gap-3">
                <div className="rounded-xl bg-teal-50 p-2 text-teal-700">
                    <Icon className="h-5 w-5" />
                </div>

                <div>
                    <h2 className="text-lg font-bold text-slate-900">
                        {title}
                    </h2>

                    {description && (
                        <p className="mt-1 text-sm text-slate-500">
                            {description}
                        </p>
                    )}
                </div>
            </div>

            {children}
        </div>
    );
}

export default function Edit({ setting }) {
    const {
        data,
        setData,
        post,
        processing,
        errors,
    } = useForm({
        _method: 'put',

        site_name: setting.site_name ?? '',
        tagline: setting.tagline ?? '',

        logo: null,
        footer_logo: null,
        favicon: null,

        email: setting.email ?? '',
        phone: setting.phone ?? '',
        secondary_phone: setting.secondary_phone ?? '',
        whatsapp: setting.whatsapp ?? '',

        address: setting.address ?? '',

        facebook_url: setting.facebook_url ?? '',
        instagram_url: setting.instagram_url ?? '',
        youtube_url: setting.youtube_url ?? '',
        tiktok_url: setting.tiktok_url ?? '',
        tripadvisor_url: setting.tripadvisor_url ?? '',
        linkedin_url: setting.linkedin_url ?? '',

        google_map_embed: setting.google_map_embed ?? '',

        meta_title: setting.meta_title ?? '',
        meta_description: setting.meta_description ?? '',
        meta_keywords: setting.meta_keywords ?? '',

        google_analytics_id:
            setting.google_analytics_id ?? '',

        meta_pixel_id:
            setting.meta_pixel_id ?? '',

        footer_text: setting.footer_text ?? '',
        copyright_text: setting.copyright_text ?? '',

        maintenance_mode:
            Boolean(setting.maintenance_mode),

        maintenance_message:
            setting.maintenance_message ?? '',
    });

    const submit = (event) => {
        event.preventDefault();

        post(route('admin.site-settings.update'), {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h1 className="text-xl font-bold text-slate-900">
                        Site Settings
                    </h1>

                    <p className="text-sm text-slate-500">
                        Manage website branding, contact
                        information, social links, SEO and
                        footer settings.
                    </p>
                </div>
            }
        >
            <Head title="Site Settings" />

            <form
                onSubmit={submit}
                className="space-y-8"
            >
                <Section
                    icon={Globe2}
                    title="Branding"
                    description="Website name, tagline, logo and favicon."
                >
                    <div className="grid gap-6 md:grid-cols-2">
                        <Input
                            label="Site Name"
                            value={data.site_name}
                            onChange={(event) =>
                                setData(
                                    'site_name',
                                    event.target.value
                                )
                            }
                            error={errors.site_name}
                        />

                        <Input
                            label="Tagline"
                            value={data.tagline}
                            onChange={(event) =>
                                setData(
                                    'tagline',
                                    event.target.value
                                )
                            }
                            error={errors.tagline}
                        />

                        <FileInput
                            label="Logo"
                            currentUrl={
                                setting.logo_url
                                || (
                                    setting.logo
                                        ? `/storage/${setting.logo}`
                                        : null
                                )
                            }
                            onChange={(file) =>
                                setData('logo', file)
                            }
                            error={errors.logo}
                            helper="Main public website logo."
                        />

                        <FileInput
                            label="Footer Logo"
                            currentUrl={
                                setting.footer_logo_url
                                || (
                                    setting.footer_logo
                                        ? `/storage/${setting.footer_logo}`
                                        : null
                                )
                            }
                            onChange={(file) =>
                                setData('footer_logo', file)
                            }
                            error={errors.footer_logo}
                            helper="Optional. Uses main logo when empty."
                        />

                        <FileInput
                            label="Favicon"
                            currentUrl={
                                setting.favicon_url
                                || (
                                    setting.favicon
                                        ? `/storage/${setting.favicon}`
                                        : null
                                )
                            }
                            onChange={(file) =>
                                setData('favicon', file)
                            }
                            error={errors.favicon}
                            helper="Browser tab icon."
                        />
                    </div>
                </Section>

                <Section
                    icon={Mail}
                    title="Contact Details"
                    description="Public email, phone numbers, WhatsApp and address."
                >
                    <div className="grid gap-6 md:grid-cols-2">
                        <Input
                            label="Email"
                            type="email"
                            value={data.email}
                            onChange={(event) =>
                                setData(
                                    'email',
                                    event.target.value
                                )
                            }
                            error={errors.email}
                        />

                        <Input
                            label="Phone"
                            type="tel"
                            value={data.phone}
                            onChange={(event) =>
                                setData(
                                    'phone',
                                    event.target.value
                                )
                            }
                            error={errors.phone}
                        />

                        <Input
                            label="Secondary Phone"
                            type="tel"
                            value={data.secondary_phone}
                            onChange={(event) =>
                                setData(
                                    'secondary_phone',
                                    event.target.value
                                )
                            }
                            error={errors.secondary_phone}
                        />

                        <Input
                            label="WhatsApp Number"
                            type="tel"
                            placeholder="+94 77 123 4567"
                            value={data.whatsapp}
                            onChange={(event) =>
                                setData(
                                    'whatsapp',
                                    event.target.value
                                )
                            }
                            error={errors.whatsapp}
                        />

                        <div className="md:col-span-2">
                            <Textarea
                                label="Address"
                                rows={3}
                                value={data.address}
                                onChange={(event) =>
                                    setData(
                                        'address',
                                        event.target.value
                                    )
                                }
                                error={errors.address}
                            />
                        </div>
                    </div>
                </Section>

                <Section
                    icon={Share2}
                    title="Social Media Links"
                    description="These links appear in the website footer and as floating social buttons."
                >
                    <div className="grid gap-6 md:grid-cols-2">
                        <Input
                            label="Facebook URL"
                            type="url"
                            placeholder="https://www.facebook.com/your-page"
                            value={data.facebook_url}
                            onChange={(event) =>
                                setData(
                                    'facebook_url',
                                    event.target.value
                                )
                            }
                            error={errors.facebook_url}
                        />

                        <Input
                            label="Instagram URL"
                            type="url"
                            placeholder="https://www.instagram.com/your-page"
                            value={data.instagram_url}
                            onChange={(event) =>
                                setData(
                                    'instagram_url',
                                    event.target.value
                                )
                            }
                            error={errors.instagram_url}
                        />

                        <Input
                            label="YouTube URL"
                            type="url"
                            placeholder="https://www.youtube.com/@your-channel"
                            value={data.youtube_url}
                            onChange={(event) =>
                                setData(
                                    'youtube_url',
                                    event.target.value
                                )
                            }
                            error={errors.youtube_url}
                        />

                        <Input
                            label="TikTok URL"
                            type="url"
                            placeholder="https://www.tiktok.com/@your-page"
                            value={data.tiktok_url}
                            onChange={(event) =>
                                setData(
                                    'tiktok_url',
                                    event.target.value
                                )
                            }
                            error={errors.tiktok_url}
                        />

                        <Input
                            label="TripAdvisor URL"
                            type="url"
                            placeholder="https://www.tripadvisor.com/..."
                            value={data.tripadvisor_url}
                            onChange={(event) =>
                                setData(
                                    'tripadvisor_url',
                                    event.target.value
                                )
                            }
                            error={errors.tripadvisor_url}
                        />

                        <Input
                            label="LinkedIn URL"
                            type="url"
                            placeholder="https://www.linkedin.com/company/your-company"
                            value={data.linkedin_url}
                            onChange={(event) =>
                                setData(
                                    'linkedin_url',
                                    event.target.value
                                )
                            }
                            error={errors.linkedin_url}
                        />
                    </div>

                    <p className="mt-5 rounded-xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600">
                        Leave a social media URL empty to hide
                        that social icon from the public website.
                    </p>
                </Section>

                <Section
                    icon={MapPin}
                    title="Map"
                    description="Google Maps iframe or embed code."
                >
                    <Textarea
                        label="Google Map Embed"
                        rows={4}
                        value={data.google_map_embed}
                        onChange={(event) =>
                            setData(
                                'google_map_embed',
                                event.target.value
                            )
                        }
                        error={errors.google_map_embed}
                    />
                </Section>

                <Section
                    icon={Search}
                    title="SEO & Tracking"
                    description="Default metadata and optional tracking IDs."
                >
                    <div className="grid gap-6">
                        <Input
                            label="Meta Title"
                            value={data.meta_title}
                            onChange={(event) =>
                                setData(
                                    'meta_title',
                                    event.target.value
                                )
                            }
                            error={errors.meta_title}
                        />

                        <Textarea
                            label="Meta Description"
                            rows={3}
                            value={data.meta_description}
                            onChange={(event) =>
                                setData(
                                    'meta_description',
                                    event.target.value
                                )
                            }
                            error={errors.meta_description}
                        />

                        <Textarea
                            label="Meta Keywords"
                            rows={2}
                            value={data.meta_keywords}
                            onChange={(event) =>
                                setData(
                                    'meta_keywords',
                                    event.target.value
                                )
                            }
                            error={errors.meta_keywords}
                        />

                        <div className="grid gap-6 md:grid-cols-2">
                            <Input
                                label="Google Analytics ID"
                                placeholder="G-XXXXXXXXXX"
                                value={
                                    data.google_analytics_id
                                }
                                onChange={(event) =>
                                    setData(
                                        'google_analytics_id',
                                        event.target.value
                                    )
                                }
                                error={
                                    errors.google_analytics_id
                                }
                            />

                            <Input
                                label="Meta Pixel ID"
                                value={data.meta_pixel_id}
                                onChange={(event) =>
                                    setData(
                                        'meta_pixel_id',
                                        event.target.value
                                    )
                                }
                                error={errors.meta_pixel_id}
                            />
                        </div>
                    </div>
                </Section>

                <Section
                    icon={Image}
                    title="Footer Content"
                    description="Public footer description and copyright text."
                >
                    <div className="grid gap-6">
                        <Textarea
                            label="Footer Text"
                            rows={3}
                            value={data.footer_text}
                            onChange={(event) =>
                                setData(
                                    'footer_text',
                                    event.target.value
                                )
                            }
                            error={errors.footer_text}
                        />

                        <Input
                            label="Copyright Text"
                            placeholder="© 2026 Friendly Tours. All rights reserved."
                            value={data.copyright_text}
                            onChange={(event) =>
                                setData(
                                    'copyright_text',
                                    event.target.value
                                )
                            }
                            error={errors.copyright_text}
                        />
                    </div>
                </Section>

                <Section
                    icon={AlertTriangle}
                    title="Maintenance Notice"
                    description="Show a notice banner on public pages without blocking the website."
                >
                    <div className="space-y-5">
                        <label className="flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
                            <input
                                type="checkbox"
                                checked={
                                    data.maintenance_mode
                                }
                                onChange={(event) =>
                                    setData(
                                        'maintenance_mode',
                                        event.target.checked
                                    )
                                }
                                className="rounded border-amber-300 text-amber-600 focus:ring-amber-500"
                            />

                            <div>
                                <p className="text-sm font-bold text-amber-900">
                                    Enable Maintenance Notice
                                </p>

                                <p className="text-xs font-semibold text-amber-700">
                                    A warning banner will appear
                                    above the public navigation.
                                </p>
                            </div>
                        </label>

                        <Textarea
                            label="Maintenance Message"
                            rows={3}
                            value={
                                data.maintenance_message
                            }
                            onChange={(event) =>
                                setData(
                                    'maintenance_message',
                                    event.target.value
                                )
                            }
                            error={
                                errors.maintenance_message
                            }
                        />
                    </div>
                </Section>

                <div className="flex justify-end">
                    <button
                        type="submit"
                        disabled={processing}
                        className="inline-flex items-center gap-2 rounded-xl bg-teal-800 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <Save className="h-4 w-4" />

                        {processing
                            ? 'Saving...'
                            : 'Save Settings'}
                    </button>
                </div>
            </form>
        </AdminLayout>
    );
}
