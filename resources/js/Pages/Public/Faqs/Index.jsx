import PublicLayout from '@/Layouts/PublicLayout';
import { Head, Link } from '@inertiajs/react';
import {
    ChevronDown,
    HelpCircle,
    MessageCircle,
} from 'lucide-react';
import { useState } from 'react';

function FaqItem({ faq, defaultOpen = false }) {
    const [open, setOpen] = useState(defaultOpen);

    return (
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <button
                type="button"
                onClick={() => setOpen(!open)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
                <span className="font-bold text-slate-900">
                    {faq.question}
                </span>

                <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-400 transition ${
                        open ? 'rotate-180' : ''
                    }`}
                />
            </button>

            {open && (
                <div className="border-t border-slate-100 px-5 py-4">
                    <p className="whitespace-pre-line text-sm leading-7 text-slate-600">
                        {faq.answer}
                    </p>
                </div>
            )}
        </div>
    );
}

export default function Index({
    faqs = {},
    featuredFaqs = [],
    seo = {},
}) {
    const groupedFaqs = Object.entries(faqs);

    return (
        <PublicLayout>
            <Head>
                <title>{seo.title || 'Frequently Asked Questions'}</title>
                <meta
                    name="description"
                    content={
                        seo.description ||
                        'Find answers to common questions about Sri Lanka tours and travel planning.'
                    }
                />
            </Head>

            <section className="bg-gradient-to-br from-teal-50 via-white to-amber-50 py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex rounded-full bg-teal-50 px-4 py-2 text-sm font-bold text-teal-800 ring-1 ring-teal-100">
                            FAQs
                        </span>

                        <h1 className="mt-5 text-4xl font-black tracking-tight text-teal-950 md:text-6xl">
                            Frequently Asked Questions
                        </h1>

                        <p className="mt-6 text-base leading-8 text-slate-600">
                            Find quick answers about Sri Lanka tours, travel planning,
                            payments, weather, visas and custom itineraries.
                        </p>
                    </div>
                </div>
            </section>

            {featuredFaqs.length > 0 && (
                <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
                    <div className="mb-8 flex items-center gap-3">
                        <HelpCircle className="h-7 w-7 text-teal-700" />
                        <div>
                            <h2 className="text-3xl font-black text-slate-900">
                                Popular Questions
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                The questions most travelers ask before planning.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {featuredFaqs.map((faq, index) => (
                            <FaqItem
                                key={faq.id}
                                faq={faq}
                                defaultOpen={index === 0}
                            />
                        ))}
                    </div>
                </section>
            )}

            <section className="bg-slate-50 py-16">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                    {groupedFaqs.length > 0 ? (
                        <div className="space-y-12">
                            {groupedFaqs.map(([category, items]) => (
                                <div key={category}>
                                    <h2 className="text-2xl font-black text-slate-900">
                                        {category}
                                    </h2>

                                    <div className="mt-6 space-y-4">
                                        {items.map((faq) => (
                                            <FaqItem key={faq.id} faq={faq} />
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-sm">
                            <HelpCircle className="mx-auto h-12 w-12 text-slate-300" />

                            <h2 className="mt-4 text-xl font-black text-slate-900">
                                No FAQs available
                            </h2>

                            <p className="mt-2 text-sm text-slate-500">
                                Please check again later.
                            </p>
                        </div>
                    )}

                    <div className="mt-14 rounded-3xl bg-teal-900 p-8 text-center text-white shadow-sm">
                        <MessageCircle className="mx-auto h-10 w-10 text-amber-300" />

                        <h2 className="mt-4 text-2xl font-black">
                            Still have a question?
                        </h2>

                        <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-teal-100">
                            Send us your travel inquiry and our team will help you plan your Sri Lanka holiday.
                        </p>

                        <Link
                            href={route('public.contact.index')}
                            className="mt-6 inline-flex rounded-xl bg-white px-6 py-3 text-sm font-black text-teal-900 hover:bg-amber-50"
                        >
                            Contact Us
                        </Link>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
