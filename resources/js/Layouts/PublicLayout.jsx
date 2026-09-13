import { Link, usePage } from '@inertiajs/react';
import GoogleAnalytics from '@/Components/Public/GoogleAnalytics';
import MetaPixel from '@/Components/Public/MetaPixel';
import {
    ChevronDown,
    Mail,
    MapPin,
    Menu,
    Phone,
    Search,
    X,
} from 'lucide-react';
import { useState } from 'react';

import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaTiktok,
    FaTripadvisor,
    FaWhatsapp,
    FaYoutube,
} from 'react-icons/fa';

function FloatingSocialLinks({
    settings,
    whatsappUrl,
}) {
    const links = [
        {
            label: 'WhatsApp',
            href: whatsappUrl,
            icon: FaWhatsapp,
            className:
                'bg-emerald-500 hover:bg-emerald-600',
        },
        {
            label: 'Facebook',
            href: settings.facebook_url,
            icon: FaFacebookF,
            className:
                'bg-blue-600 hover:bg-blue-700',
        },
        {
            label: 'Instagram',
            href: settings.instagram_url,
            icon: FaInstagram,
            className:
                'bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 hover:opacity-90',
        },
        {
            label: 'YouTube',
            href: settings.youtube_url,
            icon: FaYoutube,
            className:
                'bg-red-600 hover:bg-red-700',
        },
        {
            label: 'TikTok',
            href: settings.tiktok_url,
            icon: FaTiktok,
            className:
                'bg-slate-950 hover:bg-black',
        },
        {
            label: 'TripAdvisor',
            href: settings.tripadvisor_url,
            icon: FaTripadvisor,
            className:
                'bg-green-700 hover:bg-green-800',
        },
        {
            label: 'LinkedIn',
            href: settings.linkedin_url,
            icon: FaLinkedinIn,
            className:
                'bg-sky-700 hover:bg-sky-800',
        },
    ].filter((link) => Boolean(link.href));

    if (links.length === 0) {
        return null;
    }

    return (
        <div className="fixed bottom-5 right-4 z-[60] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
            {links.map((link) => {
                const Icon = link.icon;

                return (
                    <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.label}
                        title={link.label}
                        className={`group flex h-12 w-12 items-center justify-center rounded-full text-white shadow-xl shadow-slate-950/25 ring-1 ring-white/20 transition hover:-translate-y-1 hover:shadow-2xl sm:h-13 sm:w-13 ${link.className}`}
                    >
                        <Icon className="h-5 w-5 transition group-hover:scale-110" />
                    </a>
                );
            })}
        </div>
    );
}

function FooterSocialLinks({ settings }) {
    const links = [
        {
            label: 'Facebook',
            href: settings.facebook_url,
            icon: FaFacebookF,
        },
        {
            label: 'Instagram',
            href: settings.instagram_url,
            icon: FaInstagram,
        },
        {
            label: 'YouTube',
            href: settings.youtube_url,
            icon: FaYoutube,
        },
        {
            label: 'TikTok',
            href: settings.tiktok_url,
            icon: FaTiktok,
        },
        {
            label: 'TripAdvisor',
            href: settings.tripadvisor_url,
            icon: FaTripadvisor,
        },
        {
            label: 'LinkedIn',
            href: settings.linkedin_url,
            icon: FaLinkedinIn,
        },
    ].filter((link) => Boolean(link.href));

    if (links.length === 0) {
        return null;
    }

    return (
        <div className="mt-6 flex flex-wrap gap-3">
            {links.map((link) => {
                const Icon = link.icon;

                return (
                    <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.label}
                        title={link.label}
                        className="rounded-full bg-white/10 p-2.5 text-white transition hover:-translate-y-0.5 hover:bg-white/20"
                    >
                        <Icon className="h-4 w-4" />
                    </a>
                );
            })}
        </div>
    );
}

export default function PublicLayout({ children }) {
    const page = usePage();

    const {
        site,
        siteSetting,
        auth,
    } = page.props;

    const { url } = page;

    const [mobileMenuOpen, setMobileMenuOpen] =
        useState(false);

    const [mobileTravelOpen, setMobileTravelOpen] =
        useState(false);

    const settings = siteSetting || site || {};

    const whatsappUrl = settings.whatsapp_url
        ? settings.whatsapp_url
        : settings.whatsapp
            ? `https://wa.me/${String(
                settings.whatsapp
            ).replace(/\D/g, '')}`
            : null;

    const logoUrl =
        settings.logo_url
        || (
            settings.logo
                ? `/storage/${settings.logo}`
                : null
        );

    const footerLogoUrl =
        settings.footer_logo_url
        || (
            settings.footer_logo
                ? `/storage/${settings.footer_logo}`
                : logoUrl
        );

    const siteName =
        settings.site_name || 'Friendly Tours';

    const tagline =
        settings.tagline
        || 'Your trusted travel partner in Sri Lanka.';

    const companyCredentials = [
        {
            label: 'Friendly Tours (Pvt) Ltd',
            value: 'PV 00355802',
        },
        {
            label: 'Sheema Travels (Pvt) Ltd',
            value: 'PV 00238750',
        },
        {
            label: 'SLTDA Provisional Registration',
            value: '2026/SLTDA/SQA/PRO/TA/01170/1953',
        },
        {
            label: 'SLTDA Travel Agent Licence',
            value: 'TA/2026/0440',
        },
        {
            label: 'SLTDA Travel Agent Registration',
            value: 'SLTDA/SQA/TA/02519',
        },
    ];

    const currentUrl =
        url || window.location.pathname;

    const isActive = (path) => {
        if (path === '/') {
            return currentUrl === '/';
        }

        return currentUrl.startsWith(path);
    };

    const navClass = (path) => (
        isActive(path)
            ? 'text-amber-600'
            : 'text-slate-700 hover:text-amber-600'
    );

    const mobileNavClass = (path) => (
        isActive(path)
            ? 'bg-amber-50 text-amber-700'
            : 'text-slate-700 hover:bg-slate-50 hover:text-amber-700'
    );

    const safeRoute = (
        routeName,
        fallback = '#'
    ) => {
        try {
            return route(routeName);
        } catch {
            return fallback;
        }
    };

    const feedbackLink = {
        label: 'Feedback',
        href: safeRoute(
            'public.customer-feedback.create',
            '/feedback'
        ),
        path: '/feedback',
    };

    const mainNav = [
        {
            label: 'Home',
            href: safeRoute('home', '/'),
            path: '/',
        },
        {
            label: 'Packages',
            href: safeRoute(
                'public.tour-packages.index',
                '/tour-packages'
            ),
            path: '/tour-packages',
        },
        {
            label: 'Rentals',
            href: safeRoute(
                'public.rentals.index',
                '/rentals'
            ),
            path: '/rentals',
        },
        {
            label: 'Destinations',
            href: safeRoute(
                'public.destinations.index',
                '/destinations'
            ),
            path: '/destinations',
        },
        {
            label: 'Custom Trip',
            href: safeRoute(
                'public.custom-trip-enquiries.create',
                '/custom-trip'
            ),
            path: '/custom-trip',
        },
        {
            label: 'About',
            href: safeRoute(
                'public.about',
                '/about-us'
            ),
            path: '/about-us',
        },
        {
            label: 'Contact',
            href: safeRoute(
                'public.contact.index',
                '/contact'
            ),
            path: '/contact',
        },
    ];

    const travelLinks = [
        {
            label: 'Travel Resources',
            href: safeRoute(
                'public.travel-resources.index',
                '/travel-resources'
            ),
            path: '/travel-resources',
        },
        {
            label: 'Blog',
            href: safeRoute(
                'public.blogs.index',
                '/blogs'
            ),
            path: '/blogs',
        },
        {
            label: 'Gallery',
            href: safeRoute(
                'public.media-galleries.index',
                '/gallery'
            ),
            path: '/gallery',
        },
        {
            label: 'Hotels',
            href: safeRoute(
                'public.hotels.index',
                '/hotels'
            ),
            path: '/hotels',
        },
        {
            label: 'FAQs',
            href: safeRoute(
                'public.faqs.index',
                '/faqs'
            ),
            path: '/faqs',
        },
        {
            label: 'Terms & Conditions',
            href: safeRoute(
                'public.terms',
                '/terms-and-conditions'
            ),
            path: '/terms-and-conditions',
        },
        {
            label: 'Privacy Policy',
            href: safeRoute(
                'public.privacy',
                '/privacy-policy'
            ),
            path: '/privacy-policy',
        },
        {
            label: 'Cancellation Policy',
            href: safeRoute(
                'public.cancellation-policy',
                '/cancellation-policy'
            ),
            path: '/cancellation-policy',
        },
        feedbackLink,
    ];

    const footerExploreLinks = [
        {
            label: 'Tour Packages',
            href: safeRoute(
                'public.tour-packages.index',
                '/tour-packages'
            ),
        },
        {
            label: 'Rental Services',
            href: safeRoute(
                'public.rentals.index',
                '/rentals'
            ),
        },
        {
            label: 'Destinations',
            href: safeRoute(
                'public.destinations.index',
                '/destinations'
            ),
        },
        {
            label: 'Custom Trip',
            href: safeRoute(
                'public.custom-trip-enquiries.create',
                '/custom-trip'
            ),
        },
        {
            label: 'Hotels',
            href: safeRoute(
                'public.hotels.index',
                '/hotels'
            ),
        },
    ];

    const footerInfoLinks = [
        {
            label: 'Travel Resources',
            href: safeRoute(
                'public.travel-resources.index',
                '/travel-resources'
            ),
        },
        {
            label: 'Blog',
            href: safeRoute(
                'public.blogs.index',
                '/blogs'
            ),
        },
        {
            label: 'Gallery',
            href: safeRoute(
                'public.media-galleries.index',
                '/gallery'
            ),
        },
        {
            label: 'FAQs',
            href: safeRoute(
                'public.faqs.index',
                '/faqs'
            ),
        },
        {
            label: 'Contact',
            href: safeRoute(
                'public.contact.index',
                '/contact'
            ),
        },
        {
            label: 'About Us',
            href: safeRoute(
                'public.about',
                '/about-us'
            ),
        },
        {
            label: 'Terms & Conditions',
            href: safeRoute(
                'public.terms',
                '/terms-and-conditions'
            ),
        },
        {
            label: 'Privacy Policy',
            href: safeRoute(
                'public.privacy',
                '/privacy-policy'
            ),
        },
        {
            label: 'Cancellation Policy',
            href: safeRoute(
                'public.cancellation-policy',
                '/cancellation-policy'
            ),
        },
    ];

    const footerSupportLinks = [
        {
            label: 'Check Booking Status',
            href: safeRoute(
                'public.booking-status.index',
                '/booking-status'
            ),
        },
        {
            label: 'Submit Feedback',
            href: safeRoute(
                'public.customer-feedback.create',
                '/feedback'
            ),
        },
    ];

    return (
        <div className="min-h-screen bg-white text-slate-900">
            <GoogleAnalytics />
            <MetaPixel />

            {settings.maintenance_mode && (
                <div className="bg-amber-400 px-4 py-2 text-center text-sm font-black text-slate-950">
                    {settings.maintenance_message
                        || 'Website maintenance is currently in progress.'}
                </div>
            )}

            {/* Top Bar */}
            <div className="bg-teal-950 text-white">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm sm:px-6 lg:px-8">
                    <div className="flex flex-wrap items-center gap-5">
                        {settings.phone && (
                            <a
                                href={`tel:${settings.phone}`}
                                className="flex items-center gap-2 font-semibold hover:text-amber-300"
                            >
                                <Phone className="h-4 w-4 text-amber-300" />
                                {settings.phone}
                            </a>
                        )}

                        {settings.email && (
                            <a
                                href={`mailto:${settings.email}`}
                                className="flex items-center gap-2 font-semibold hover:text-amber-300"
                            >
                                <Mail className="h-4 w-4 text-amber-300" />
                                {settings.email}
                            </a>
                        )}

                        {settings.address && (
                            <span className="hidden items-center gap-2 md:flex">
                                <MapPin className="h-4 w-4 text-amber-300" />

                                <span className="line-clamp-1 max-w-md">
                                    {settings.address}
                                </span>
                            </span>
                        )}
                    </div>

                    <div className="flex items-center gap-3">
                        {whatsappUrl && (
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-3 py-1.5 text-xs font-black text-white hover:bg-emerald-400"
                            >
                                <FaWhatsapp className="h-4 w-4" />
                                WhatsApp
                            </a>
                        )}

                        <span className="hidden text-xs font-bold uppercase tracking-wide text-amber-300 sm:inline">
                            Speak to a Travel Expert
                        </span>
                    </div>
                </div>
            </div>

            {/* Header */}
            <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur">
                <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <Link
                        href={safeRoute('home', '/')}
                        className="flex min-w-0 items-center gap-3"
                    >
                        {logoUrl ? (
                            <img
                                src={logoUrl}
                                alt={siteName}
                                className="h-12 w-auto max-w-[150px] object-contain"
                            />
                        ) : (
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-2xl">
                                🌴
                            </div>
                        )}

                        <div className="hidden min-w-0 sm:block">
                            <p className="truncate text-xl font-black tracking-wide text-teal-950">
                                {siteName}
                            </p>

                            <p className="text-xs uppercase tracking-[0.3em] text-amber-600">
                                Sri Lanka
                            </p>
                        </div>
                    </Link>

                    <nav className="hidden items-center gap-4 text-sm font-black uppercase tracking-wide xl:flex">
                        {mainNav.map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                className={navClass(item.path)}
                            >
                                {item.label}
                            </Link>
                        ))}

                        <div className="group relative">
                            <button
                                type="button"
                                className="inline-flex items-center gap-1 text-slate-700 hover:text-amber-600"
                            >
                                Travel Info

                                <ChevronDown className="h-4 w-4" />
                            </button>

                            <div className="invisible absolute right-0 top-full z-50 w-60 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100">
                                <div className="rounded-2xl border border-slate-100 bg-white p-2 shadow-xl">
                                    {travelLinks.map((item) => (
                                        <Link
                                            key={item.label}
                                            href={item.href}
                                            className={`block rounded-xl px-4 py-3 text-sm font-bold normal-case tracking-normal ${
                                                isActive(item.path)
                                                    ? 'bg-amber-50 text-amber-700'
                                                    : 'text-slate-700 hover:bg-slate-50 hover:text-amber-700'
                                            }`}
                                        >
                                            {item.label}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </nav>

                    <div className="flex items-center gap-3">
                        {auth?.user && (
                            <Link
                                href={safeRoute(
                                    'admin.dashboard',
                                    '/admin'
                                )}
                                className="hidden rounded-full border border-teal-700 px-5 py-3 text-sm font-black text-teal-800 hover:bg-teal-50 sm:inline-flex"
                            >
                                Admin
                            </Link>
                        )}

                        <button
                            type="button"
                            onClick={() =>
                                setMobileMenuOpen(
                                    (value) => !value
                                )
                            }
                            className="rounded-xl border border-slate-200 p-3 xl:hidden"
                            aria-label="Toggle navigation"
                        >
                            {mobileMenuOpen ? (
                                <X className="h-5 w-5" />
                            ) : (
                                <Menu className="h-5 w-5" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {mobileMenuOpen && (
                    <div className="border-t border-slate-100 bg-white px-4 py-4 shadow-lg xl:hidden">
                        <div className="space-y-2">
                            {mainNav.map((item) => (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    onClick={() =>
                                        setMobileMenuOpen(false)
                                    }
                                    className={`block rounded-xl px-4 py-3 text-sm font-black ${mobileNavClass(item.path)}`}
                                >
                                    {item.label}
                                </Link>
                            ))}

                            <button
                                type="button"
                                onClick={() =>
                                    setMobileTravelOpen(
                                        (value) => !value
                                    )
                                }
                                className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-black text-slate-700 hover:bg-slate-50"
                            >
                                Travel Info

                                <ChevronDown
                                    className={`h-4 w-4 transition ${
                                        mobileTravelOpen
                                            ? 'rotate-180'
                                            : ''
                                    }`}
                                />
                            </button>

                            {mobileTravelOpen && (
                                <div className="space-y-1 pl-4">
                                    {travelLinks.map((item) => (
                                        <Link
                                            key={item.label}
                                            href={item.href}
                                            onClick={() =>
                                                setMobileMenuOpen(false)
                                            }
                                            className={`block rounded-xl px-4 py-3 text-sm font-bold ${mobileNavClass(item.path)}`}
                                        >
                                            {item.label}
                                        </Link>
                                    ))}
                                </div>
                            )}

                            {auth?.user && (
                                <Link
                                    href={safeRoute(
                                        'admin.dashboard',
                                        '/admin'
                                    )}
                                    onClick={() =>
                                        setMobileMenuOpen(false)
                                    }
                                    className="block rounded-xl px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 hover:text-amber-700"
                                >
                                    Admin Panel
                                </Link>
                            )}

                            <div className="pt-3">
                                <Link
                                    href={safeRoute(
                                        'public.tour-packages.index',
                                        '/tour-packages'
                                    )}
                                    onClick={() =>
                                        setMobileMenuOpen(false)
                                    }
                                    className="block rounded-xl bg-teal-800 px-4 py-3 text-center text-sm font-black text-white"
                                >
                                    Get a Quote
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </header>

            <main>{children}</main>

            {/* Footer */}
            <footer className="bg-teal-950 text-white">
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

                    {/* Main Footer Grid */}
                    <div className="grid gap-10 lg:grid-cols-5">
                        {/* Company */}
                        <div className="lg:col-span-2">
                            {footerLogoUrl ? (
                                <img
                                    src={footerLogoUrl}
                                    alt={siteName}
                                    className="h-14 w-auto object-contain"
                                />
                            ) : (
                                <p className="text-2xl font-black">
                                    {siteName}
                                </p>
                            )}

                            <p className="mt-4 max-w-md text-sm leading-6 text-teal-100">
                                {settings.footer_text || tagline}
                            </p>

                            <p className="mt-4 max-w-lg text-xs leading-6 text-teal-200">
                                Friendly Tours (Pvt) Ltd is a subsidiary
                                of Sheema Travels (Pvt) Ltd. Sheema Travels
                                has served Sri Lanka&apos;s tourism industry
                                since 2015 and is registered with the Sri
                                Lanka Tourism Development Authority (SLTDA).
                            </p>

                            <FooterSocialLinks
                                settings={settings}
                            />
                        </div>

                        {/* Explore */}
                        <div>
                            <h3 className="text-sm font-black uppercase tracking-wide text-amber-300">
                                Explore
                            </h3>

                            <div className="mt-4 space-y-3 text-sm text-teal-100">
                                {footerExploreLinks.map((item) => (
                                    <p key={item.label}>
                                        <Link
                                            href={item.href}
                                            className="hover:text-amber-300"
                                        >
                                            {item.label}
                                        </Link>
                                    </p>
                                ))}
                            </div>
                        </div>

                        {/* Travel Info */}
                        <div>
                            <h3 className="text-sm font-black uppercase tracking-wide text-amber-300">
                                Travel Info
                            </h3>

                            <div className="mt-4 space-y-3 text-sm text-teal-100">
                                {footerInfoLinks.map((item) => (
                                    <p key={item.label}>
                                        <Link
                                            href={item.href}
                                            className="hover:text-amber-300"
                                        >
                                            {item.label}
                                        </Link>
                                    </p>
                                ))}

                                {footerSupportLinks.map((item) => (
                                    <p key={item.label}>
                                        <Link
                                            href={item.href}
                                            className="hover:text-amber-300"
                                        >
                                            {item.label}
                                        </Link>
                                    </p>
                                ))}
                            </div>
                        </div>

                        {/* Contact */}
                        <div>
                            <h3 className="text-sm font-black uppercase tracking-wide text-amber-300">
                                Get in Touch
                            </h3>

                            <div className="mt-4 space-y-4 text-sm text-teal-100">
                                {settings.phone && (
                                    <p className="flex items-start gap-2">
                                        <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />

                                        <a
                                            href={`tel:${settings.phone}`}
                                            className="hover:text-amber-300"
                                        >
                                            {settings.phone}
                                        </a>
                                    </p>
                                )}

                                {settings.secondary_phone && (
                                    <p className="flex items-start gap-2">
                                        <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />

                                        <a
                                            href={`tel:${settings.secondary_phone}`}
                                            className="hover:text-amber-300"
                                        >
                                            {settings.secondary_phone}
                                        </a>
                                    </p>
                                )}

                                {settings.email && (
                                    <p className="flex items-start gap-2">
                                        <Mail className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />

                                        <a
                                            href={`mailto:${settings.email}`}
                                            className="hover:text-amber-300"
                                        >
                                            {settings.email}
                                        </a>
                                    </p>
                                )}

                                {settings.address && (
                                    <p className="flex items-start gap-2">
                                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />

                                        <span>
                                            {settings.address}
                                        </span>
                                    </p>
                                )}

                                {whatsappUrl && (
                                    <a
                                        href={whatsappUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-black text-white hover:bg-emerald-400"
                                    >
                                        <FaWhatsapp className="h-4 w-4" />
                                        Chat on WhatsApp
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Credentials */}
                    <div className="mt-10 border-t border-white/10 pt-8">
                        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
                            <div>
                                <h3 className="text-sm font-black uppercase tracking-wide text-amber-300">
                                    Company & Tourism Credentials
                                </h3>

                                <p className="mt-2 max-w-3xl text-xs leading-5 text-teal-200">
                                    Company registration and tourism
                                    credentials associated with Friendly
                                    Tours and its parent company,
                                    Sheema Travels (Pvt) Ltd.
                                </p>

                                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                                    {companyCredentials.map(
                                        (credential) => (
                                            <div
                                                key={credential.label}
                                                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3"
                                            >
                                                <p className="text-[11px] font-bold uppercase tracking-wide text-teal-300">
                                                    {credential.label}
                                                </p>

                                                <p className="mt-1 break-words text-xs font-semibold leading-5 text-white">
                                                    {credential.value}
                                                </p>
                                            </div>
                                        )
                                    )}
                                </div>
                            </div>

                            {/* Logos */}
                            <div>
                                <h3 className="text-sm font-black uppercase tracking-wide text-amber-300">
                                    Tourism Organisations
                                </h3>

                                <div className="mt-5 grid grid-cols-2 gap-4">
                                    <div className="flex min-h-[110px] items-center justify-center rounded-2xl bg-white p-4">
                                        <img
                                            src="/images/partners/sltda-logo.jpeg"
                                            alt="Sri Lanka Tourism Development Authority"
                                            className="max-h-16 max-w-full object-contain"
                                        />
                                    </div>

                                    <div className="flex min-h-[110px] items-center justify-center rounded-2xl bg-white p-4">
                                        <img
                                            src="/images/partners/wttc-logo.jpeg"
                                            alt="World Travel and Tourism Council"
                                            className="max-h-16 max-w-full object-contain"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10">
                    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-center text-xs text-teal-100 sm:px-6 md:flex-row lg:px-8">
                        <p>
                            {settings.copyright_text
                                || `© ${new Date().getFullYear()} ${siteName}. All rights reserved.`}
                        </p>

                        <p className="inline-flex items-center gap-1">
                            Designed for Sri Lanka travel experiences

                            <Search className="h-3.5 w-3.5 text-amber-300" />
                        </p>
                    </div>
                </div>
            </footer>

            <FloatingSocialLinks
                settings={settings}
                whatsappUrl={whatsappUrl}
            />
        </div>
    );
}
