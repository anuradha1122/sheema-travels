import PublicLayout from '@/Layouts/PublicLayout';
import { Head, Link } from '@inertiajs/react';
import {
    CalendarDays,
    ChevronRight,
    FileText,
    Tag,
    User,
} from 'lucide-react';

function imageUrl(path) {
    return path ? `/storage/${path}` : '/images/package-placeholder.jpg';
}

function formatDate(value) {
    if (!value) {
        return 'Travel Guide';
    }

    return new Date(value).toLocaleDateString();
}

function BlogCard({ post }) {
    return (
        <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
            <Link href={route('public.blogs.show', post.slug)}>
                <img
                    src={imageUrl(post.featured_image)}
                    alt={post.title}
                    className="h-56 w-full object-cover"
                />
            </Link>

            <div className="p-6">
                <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wide text-slate-400">
                    {post.category && (
                        <span className="inline-flex items-center gap-1 text-teal-700">
                            <Tag className="h-3.5 w-3.5" />
                            {post.category}
                        </span>
                    )}

                    <span className="inline-flex items-center gap-1">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {formatDate(post.published_at)}
                    </span>
                </div>

                <h2 className="mt-4 line-clamp-2 text-xl font-black text-slate-900">
                    <Link href={route('public.blogs.show', post.slug)}>
                        {post.title}
                    </Link>
                </h2>

                {post.excerpt && (
                    <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-600">
                        {post.excerpt}
                    </p>
                )}

                <div className="mt-5 flex items-center justify-between">
                    <p className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500">
                        <User className="h-4 w-4" />
                        {post.author_name || 'Friendly Tours'}
                    </p>

                    <Link
                        href={route('public.blogs.show', post.slug)}
                        className="inline-flex items-center gap-1 text-sm font-black text-teal-700 hover:text-teal-800"
                    >
                        Read More
                        <ChevronRight className="h-4 w-4" />
                    </Link>
                </div>
            </div>
        </article>
    );
}

export default function Index({
    featuredPosts = [],
    blogPosts,
    seo = {},
}) {
    return (
        <PublicLayout>
            <Head>
                <title>{seo.title || 'Travel Blog'}</title>
                <meta
                    name="description"
                    content={seo.description || 'Read Sri Lanka travel guides and tourism articles.'}
                />
            </Head>

            <section className="bg-gradient-to-br from-teal-50 via-white to-amber-50 py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex rounded-full bg-teal-50 px-4 py-2 text-sm font-bold text-teal-800 ring-1 ring-teal-100">
                            Travel Blog
                        </span>

                        <h1 className="mt-5 text-4xl font-black tracking-tight text-teal-950 md:text-6xl">
                            Sri Lanka Travel Guides & Stories
                        </h1>

                        <p className="mt-6 text-base leading-8 text-slate-600">
                            Discover travel tips, destination guides, cultural stories and helpful ideas for planning your Sri Lanka holiday.
                        </p>
                    </div>
                </div>
            </section>

            {featuredPosts.length > 0 && (
                <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                    <div className="mb-8 flex items-center gap-3">
                        <FileText className="h-6 w-6 text-teal-700" />
                        <h2 className="text-3xl font-black text-slate-900">
                            Featured Articles
                        </h2>
                    </div>

                    <div className="grid gap-8 md:grid-cols-3">
                        {featuredPosts.map((post) => (
                            <BlogCard key={post.id} post={post} />
                        ))}
                    </div>
                </section>
            )}

            <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <h2 className="text-3xl font-black text-slate-900">
                        Latest Articles
                    </h2>
                    <p className="mt-2 text-slate-500">
                        Fresh travel inspiration and practical Sri Lanka travel advice.
                    </p>
                </div>

                {blogPosts.data?.length > 0 ? (
                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {blogPosts.data.map((post) => (
                            <BlogCard key={post.id} post={post} />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center text-slate-500">
                        No blog articles found.
                    </div>
                )}

                {blogPosts.links?.length > 3 && (
                    <div className="mt-10 flex flex-wrap justify-center gap-2">
                        {blogPosts.links.map((link, index) => (
                            <Link
                                key={index}
                                href={link.url || '#'}
                                preserveScroll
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
                )}
            </section>
        </PublicLayout>
    );
}
