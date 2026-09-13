import PublicLayout from '@/Layouts/PublicLayout';
import { Head, Link } from '@inertiajs/react';
import {
    Mail,
    Phone,
    Users,
} from 'lucide-react';
import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
} from 'react-icons/fa';

function imageUrl(path) {
    return path ? `/storage/${path}` : '/images/package-placeholder.jpg';
}

function SocialIcon({ href, children, label }) {
    if (!href) {
        return null;
    }

    return (
        <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-teal-800 hover:text-white"
        >
            {children}
        </a>
    );
}

function TeamMemberCard({ member }) {
    return (
        <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
            <img
                src={imageUrl(member.photo)}
                alt={member.name}
                className="h-72 w-full object-cover"
            />

            <div className="p-6">
                <h2 className="text-xl font-black text-slate-900">
                    {member.name}
                </h2>

                {member.designation && (
                    <p className="mt-1 text-sm font-bold text-teal-700">
                        {member.designation}
                    </p>
                )}

                {member.bio && (
                    <p className="mt-4 line-clamp-4 text-sm leading-7 text-slate-600">
                        {member.bio}
                    </p>
                )}

                <div className="mt-5 space-y-2 text-sm text-slate-500">
                    {member.email && (
                        <p className="flex items-center gap-2">
                            <Mail className="h-4 w-4 text-teal-700" />
                            {member.email}
                        </p>
                    )}

                    {member.phone && (
                        <p className="flex items-center gap-2">
                            <Phone className="h-4 w-4 text-teal-700" />
                            {member.phone}
                        </p>
                    )}
                </div>

                <div className="mt-5 flex gap-2">
                    <SocialIcon href={member.facebook_url} label="Facebook">
                        <FaFacebookF className="h-4 w-4" />
                    </SocialIcon>

                    <SocialIcon href={member.instagram_url} label="Instagram">
                        <FaInstagram className="h-4 w-4" />
                    </SocialIcon>

                    <SocialIcon href={member.linkedin_url} label="LinkedIn">
                        <FaLinkedinIn className="h-4 w-4" />
                    </SocialIcon>
                </div>
            </div>
        </article>
    );
}

export default function Index({
    featuredMembers = [],
    teamMembers = [],
    seo = {},
}) {
    return (
        <PublicLayout>
            <Head>
                <title>{seo.title || 'Our Team'}</title>
                <meta
                    name="description"
                    content={
                        seo.description ||
                        'Meet the travel experts behind our Sri Lanka tours.'
                    }
                />
            </Head>

            <section className="bg-gradient-to-br from-teal-50 via-white to-amber-50 py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex rounded-full bg-teal-50 px-4 py-2 text-sm font-bold text-teal-800 ring-1 ring-teal-100">
                            Our Team
                        </span>

                        <h1 className="mt-5 text-4xl font-black tracking-tight text-teal-950 md:text-6xl">
                            Meet the People Behind Your Journey
                        </h1>

                        <p className="mt-6 text-base leading-8 text-slate-600">
                            Our team brings together travel consultants, destination experts,
                            local guides and operations staff who help craft memorable Sri Lanka holidays.
                        </p>
                    </div>
                </div>
            </section>

            {featuredMembers.length > 0 && (
                <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                    <div className="mb-8 flex items-center gap-3">
                        <Users className="h-7 w-7 text-teal-700" />

                        <div>
                            <h2 className="text-3xl font-black text-slate-900">
                                Featured Team Members
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                Meet some of the people guiding your travel experience.
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {featuredMembers.map((member) => (
                            <TeamMemberCard key={member.id} member={member} />
                        ))}
                    </div>
                </section>
            )}

            <section className="bg-slate-50 py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mb-8">
                        <h2 className="text-3xl font-black text-slate-900">
                            Our Full Team
                        </h2>
                        <p className="mt-2 text-sm text-slate-500">
                            The people who help make your Sri Lanka tour smooth, safe and memorable.
                        </p>
                    </div>

                    {teamMembers.length > 0 ? (
                        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                            {teamMembers.map((member) => (
                                <TeamMemberCard key={member.id} member={member} />
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-sm">
                            <Users className="mx-auto h-12 w-12 text-slate-300" />

                            <h2 className="mt-4 text-xl font-black text-slate-900">
                                No team members available
                            </h2>

                            <p className="mt-2 text-sm text-slate-500">
                                Please check again later.
                            </p>
                        </div>
                    )}

                    <div className="mt-14 rounded-3xl bg-teal-900 p-8 text-center text-white shadow-sm">
                        <h2 className="text-2xl font-black">
                            Ready to plan your Sri Lanka holiday?
                        </h2>

                        <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-teal-100">
                            Our travel team is ready to help you design a private or custom tour.
                        </p>

                        <Link
                            href={route('public.contact.index')}
                            className="mt-6 inline-flex rounded-xl bg-white px-6 py-3 text-sm font-black text-teal-900 hover:bg-amber-50"
                        >
                            Contact Our Team
                        </Link>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
