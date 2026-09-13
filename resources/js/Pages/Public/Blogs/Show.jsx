import PublicLayout from '@/Layouts/PublicLayout';
import { Head, Link } from '@inertiajs/react';
import {
    CalendarDays,
    ChevronRight,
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

function RelatedPostCard({ post }) {
    return (
        <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <Link href={route('public.blogs.show', post.slug)}>
                <img
                    src={imageUrl(post.featured_image)}
                    alt={post.title}
                    className="h-44 w-full object-cover"
                />
            </Link>

            <div className="p-5">
                {post.category && (
                    <p className="text-xs font-bold uppercase tracking-wide text-teal-700">
                        {post.category}
                    </p>
                )}

                <h3 className="mt-2 line-clamp-2 text-lg font-black text-slate-900">
                    <Link href={route('public.blogs.show', post.slug)}>
                        {post.title}
                    </Link>
                </h3>

                <Link
                    href={route('public.blogs.show', post.slug)}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-teal-700"
                >
                    Read Article
                    <ChevronRight className="h-4 w-4" />
                </Link>
            </div>
        </article>
    );
}

export default function Show({
    blogPost,
    relatedPosts = [],
    seo = {},
}) {
    return (
        <PublicLayout>
            <Head>
                <title>{seo.title || blogPost.title}</title>
                <meta
                    name="description"
                    content={
                        seo.description ||
                        blogPost.excerpt ||
                        'Read Sri Lanka travel article.'
                    }
                />
            </Head>

            <section className="relative overflow-hidden bg-slate-950 py-28">
                <div className="absolute inset-0">
                    <img
                        src={imageUrl(blogPost.featured_image)}
                        alt={blogPost.title}
                        className="h-full w-full object-cover opacity-45"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/30" />
                </div>

                <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-wrap items-center gap-3 text-sm font-bold text-teal-100">
                        {blogPost.category && (
                            <span className="inline-flex items-center gap-2 rounded-full bg-teal-500/20 px-4 py-2 ring-1 ring-teal-300/20">
                                <Tag className="h-4 w-4" />
                                {blogPost.category}
                            </span>
                        )}

                        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 ring-1 ring-white/20">
                            <CalendarDays className="h-4 w-4" />
                            {formatDate(blogPost.published_at)}
                        </span>
                    </div>

                    <h1 className="mt-6 text-4xl font-black tracking-tight text-white md:text-6xl">
                        {blogPost.title}
                    </h1>

                    {blogPost.excerpt && (
                        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-100">
                            {blogPost.excerpt}
                        </p>
                    )}

                    <p className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-slate-200">
                        <User className="h-4 w-4" />
                        {blogPost.author_name || 'Friendly Tours'}
                    </p>
                </div>
            </section>

            <section className="bg-slate-50 py-16">
                <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_340px] lg:px-8">
                    <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
                        <div className="prose prose-slate max-w-none">
                            <div className="whitespace-pre-line text-base leading-8 text-slate-700">
                                {blogPost.content}
                            </div>
                        </div>

                        {blogPost.tags && (
                            <div className="mt-10 border-t border-slate-200 pt-6">
                                <p className="text-sm font-bold text-slate-900">
                                    Tags
                                </p>

                                <div className="mt-3 flex flex-wrap gap-2">
                                    {blogPost.tags.split(',').map((tag) => (
                                        <span
                                            key={tag.trim()}
                                            className="rounded-full bg-slate-100 px-4 py-2 text-xs font-bold text-slate-600"
                                        >
                                            {tag.trim()}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </article>

                    <aside className="space-y-6">
                        {blogPost.tour_package && (
                            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                                <h2 className="text-xl font-black text-slate-900">
                                    Related Tour Package
                                </h2>

                                <img
                                    src={imageUrl(
                                        blogPost.tour_package.cover_image ||
                                        blogPost.tour_package.banner_image
                                    )}
                                    alt={blogPost.tour_package.title}
                                    className="mt-5 h-44 w-full rounded-2xl object-cover"
                                />

                                <h3 className="mt-4 font-black text-slate-900">
                                    {blogPost.tour_package.title}
                                </h3>

                                <Link
                                    href={route('public.tour-packages.show', blogPost.tour_package.slug)}
                                    className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-teal-800 px-5 py-3 text-sm font-bold text-white hover:bg-teal-700"
                                >
                                    View Package
                                </Link>
                            </div>
                        )}

                        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                            <h2 className="text-xl font-black text-slate-900">
                                Plan Your Trip
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-slate-600">
                                Inspired by this article? Explore our Sri Lanka tour packages and request a custom quote.
                            </p>

                            <Link
                                href={route('public.tour-packages.index')}
                                className="mt-5 inline-flex w-full items-center justify-center rounded-xl border border-teal-700 px-5 py-3 text-sm font-bold text-teal-800 hover:bg-teal-50"
                            >
                                Explore Tours
                            </Link>
                        </div>
                    </aside>
                </div>

                {relatedPosts.length > 0 && (
                    <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mb-8">
                            <h2 className="text-3xl font-black text-slate-900">
                                Related Articles
                            </h2>
                            <p className="mt-2 text-slate-500">
                                More Sri Lanka travel inspiration.
                            </p>
                        </div>

                        <div className="grid gap-8 md:grid-cols-3">
                            {relatedPosts.map((post) => (
                                <RelatedPostCard key={post.id} post={post} />
                            ))}
                        </div>
                    </div>
                )}
            </section>
        </PublicLayout>
    );
}
