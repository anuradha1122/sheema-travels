import { Link } from '@inertiajs/react';
import { Quote, Star } from 'lucide-react';

function imageUrl(path) {
    return path ? `/storage/${path}` : '/images/package-placeholder.jpg';
}

function Stars({ rating }) {
    return (
        <div className="flex items-center gap-1 text-amber-400">
            {[1, 2, 3, 4, 5].map((value) => (
                <Star
                    key={value}
                    className={`h-4 w-4 ${value <= rating ? 'fill-current' : ''}`}
                />
            ))}
        </div>
    );
}

export default function ReviewsSection({
    reviews = [],
    title = 'What Our Travelers Say',
    subtitle = 'Real stories from travelers who explored Sri Lanka with us.',
}) {
    if (!reviews.length) {
        return null;
    }

    return (
        <section className="bg-white py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-3xl text-center">
                    <span className="inline-flex rounded-full bg-teal-50 px-4 py-2 text-sm font-bold text-teal-800">
                        Testimonials
                    </span>

                    <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
                        {title}
                    </h2>

                    <p className="mt-4 text-base leading-7 text-slate-500">
                        {subtitle}
                    </p>
                </div>

                <div className="mt-10 grid gap-6 md:grid-cols-3">
                    {reviews.map((review) => (
                        <article
                            key={review.id}
                            className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm"
                        >
                            <div className="flex items-center justify-between gap-4">
                                <Stars rating={review.rating} />
                                <Quote className="h-8 w-8 text-teal-700/20" />
                            </div>

                            <p className="mt-5 line-clamp-5 text-sm leading-7 text-slate-600">
                                “{review.review_text}”
                            </p>

                            <div className="mt-6 flex items-center gap-4">
                                <img
                                    src={imageUrl(review.image)}
                                    alt={review.customer_name}
                                    className="h-14 w-14 rounded-2xl object-cover"
                                />

                                <div>
                                    <p className="font-black text-slate-900">
                                        {review.customer_name}
                                    </p>

                                    {review.country && (
                                        <p className="text-sm text-slate-500">
                                            {review.country}
                                        </p>
                                    )}

                                    {review.tour_package && (
                                        <Link
                                            href={route('public.tour-packages.show', review.tour_package.slug)}
                                            className="mt-1 inline-flex text-xs font-bold text-teal-700 hover:text-teal-800"
                                        >
                                            {review.tour_package.title}
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
