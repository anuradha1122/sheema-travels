import PublicLayout from '@/Layouts/PublicLayout';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, ChevronRight, Home } from 'lucide-react';

export default function StaticPageLayout({
    title,
    subtitle,
    lastUpdated,
    children,
}) {
    return (
        <PublicLayout>
            <Head title={title} />

            <section className="relative overflow-hidden bg-teal-950 text-white">
                <div className="absolute inset-0 bg-gradient-to-br from-teal-950 via-teal-900 to-slate-950" />

                <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
                    <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-teal-100">
                        <Link
                            href={route('home')}
                            className="inline-flex items-center gap-1.5 hover:text-amber-300"
                        >
                            <Home className="h-4 w-4" />
                            Home
                        </Link>

                        <ChevronRight className="h-4 w-4 text-teal-400" />

                        <span className="text-amber-300">
                            {title}
                        </span>
                    </div>

                    <div className="mt-8 max-w-4xl">
                        <p className="text-sm font-black uppercase tracking-[0.25em] text-amber-300">
                            Friendly Tours (Pvt) Ltd
                        </p>

                        <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
                            {title}
                        </h1>

                        {subtitle && (
                            <p className="mt-5 max-w-3xl text-base leading-8 text-teal-100 sm:text-lg">
                                {subtitle}
                            </p>
                        )}

                        {lastUpdated && (
                            <p className="mt-5 text-sm font-semibold text-teal-300">
                                Last updated: {lastUpdated}
                            </p>
                        )}
                    </div>
                </div>
            </section>

            <section className="bg-slate-50 py-12 sm:py-16">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                    <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 lg:p-12">
                        <div className="space-y-8 text-base leading-8 text-slate-700">
                            {children}
                        </div>
                    </article>

                    <div className="mt-8">
                        <Link
                            href={route('home')}
                            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 shadow-sm transition hover:border-teal-700 hover:text-teal-800"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Back to Home
                        </Link>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}

export function PageSection({
    title,
    children,
}) {
    return (
        <section>
            <h2 className="mb-3 text-xl font-black text-teal-950 sm:text-2xl">
                {title}
            </h2>

            <div className="space-y-4">
                {children}
            </div>
        </section>
    );
}

export function BulletList({ items }) {
    return (
        <ul className="space-y-3 pl-1">
            {items.map((item) => (
                <li
                    key={item}
                    className="flex items-start gap-3"
                >
                    <span className="mt-3 h-2 w-2 shrink-0 rounded-full bg-amber-500" />
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    );
}
