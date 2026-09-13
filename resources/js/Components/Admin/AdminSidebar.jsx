import { Link, usePage } from '@inertiajs/react';
import {
    BadgePercent,
    BarChart3,
    Bell,
    Building2,
    CalendarCheck,
    CalendarDays,
    Car,
    ClipboardList,
    Compass,
    CreditCard,
    FileQuestion,
    FileText,
    Globe2,
    HelpCircle,
    Images,
    LayoutDashboard,
    ListChecks,
    ListOrdered,
    ListPlus,
    Mail,
    MailCheck,
    MapPin,
    MessageCircle,
    MessageSquareHeart,
    MessageSquareText,
    Palette,
    Plane,
    Settings,
    Star,
    Tag,
    Tags,
    UserRound,
    Users,
} from 'lucide-react';
import { can } from '@/Utils/can';

function NavItem({ href, icon: Icon, label, active }) {
    return (
        <Link
            href={href}
            className={`group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition ${
                active
                    ? 'bg-gradient-to-r from-teal-700 to-cyan-700 text-white shadow-lg shadow-teal-900/20'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
            }`}
        >
            <span
                className={`flex h-9 w-9 items-center justify-center rounded-xl transition ${
                    active
                        ? 'bg-white/15 text-white'
                        : 'bg-slate-100 text-slate-500 group-hover:bg-white group-hover:text-teal-700'
                }`}
            >
                <Icon className="h-4.5 w-4.5" />
            </span>

            <span className="flex-1 truncate">{label}</span>

            {active && (
                <span className="h-2 w-2 rounded-full bg-amber-300 shadow-sm" />
            )}
        </Link>
    );
}

function SectionTitle({ title }) {
    return (
        <div className="px-4 pb-2 pt-5">
            <p className="text-[11px] font-black uppercase tracking-[0.22em] text-slate-400">
                {title}
            </p>
        </div>
    );
}

function SidebarSection({ title, items, user }) {
    const visibleItems = items.filter((item) => can(user, item.permission));

    if (visibleItems.length === 0) {
        return null;
    }

    return (
        <div>
            <SectionTitle title={title} />

            <div className="space-y-1">
                {visibleItems.map((item) => (
                    <NavItem
                        key={`${title}-${item.label}`}
                        href={item.href}
                        icon={item.icon}
                        label={item.label}
                        active={item.active}
                    />
                ))}
            </div>
        </div>
    );
}

export default function AdminSidebar() {
    const { auth, site, siteSetting } = usePage().props;
    const user = auth?.user;
    const settings = siteSetting || site || {};

    const safeRoute = (routeName, fallback = '#') => {
        try {
            return route(routeName);
        } catch {
            return fallback;
        }
    };

    const sections = [
        {
            title: 'Overview',
            items: [
                {
                    label: 'Dashboard',
                    href: safeRoute('admin.dashboard'),
                    icon: LayoutDashboard,
                    permission: 'view dashboard',
                    active: route().current('admin.dashboard'),
                },
                {
                    label: 'Notifications',
                    href: safeRoute('admin.notifications.index'),
                    icon: Bell,
                    permission: 'view admin notifications',
                    active: route().current('admin.notifications.*'),
                },
                {
                    label: 'Booking Reports',
                    href: safeRoute('admin.booking-reports.index'),
                    icon: BarChart3,
                    permission: 'view booking reports',
                    active: route().current('admin.booking-reports.*'),
                },
                {
                    label: 'Booking Calendar',
                    href: safeRoute('admin.booking-calendar.index'),
                    icon: CalendarDays,
                    permission: 'view booking calendar',
                    active: route().current('admin.booking-calendar.*'),
                },
            ],
        },
        {
            title: 'Tour Management',
            items: [
                {
                    label: 'Tour Packages',
                    href: safeRoute('admin.tour-packages.index'),
                    icon: Plane,
                    permission: 'view tour packages',
                    active: route().current('admin.tour-packages.*'),
                },
                {
                    label: 'Tour Categories',
                    href: safeRoute('admin.tour-categories.index'),
                    icon: Tags,
                    permission: 'view tour categories',
                    active: route().current('admin.tour-categories.*'),
                },
                {
                    label: 'Destinations',
                    href: safeRoute('admin.destinations.index'),
                    icon: MapPin,
                    permission: 'view destinations',
                    active: route().current('admin.destinations.*'),
                },
                {
                    label: 'Package Itineraries',
                    href: safeRoute('admin.package-itineraries.index'),
                    icon: ListOrdered,
                    permission: 'view package itineraries',
                    active: route().current('admin.package-itineraries.*'),
                },
                {
                    label: 'Package Inclusions',
                    href: safeRoute('admin.package-inclusions.index'),
                    icon: ListChecks,
                    permission: 'view package inclusions',
                    active: route().current('admin.package-inclusions.*'),
                },
                {
                    label: 'Package Gallery',
                    href: safeRoute('admin.package-galleries.index'),
                    icon: Images,
                    permission: 'view package galleries',
                    active: route().current('admin.package-galleries.*'),
                },
                {
                    label: 'Package Themes',
                    href: safeRoute('admin.package-themes.index'),
                    icon: Palette,
                    permission: 'view package themes',
                    active: route().current('admin.package-themes.*'),
                },
                {
                    label: 'Booking Options',
                    href: safeRoute('admin.package-booking-options.index'),
                    icon: ListPlus,
                    permission: 'view package booking options',
                    active: route().current('admin.package-booking-options.*'),
                },
                {
                    label: 'Rental Vehicles',
                    href: safeRoute('admin.rental-vehicles.index'),
                    icon: Car,
                    permission: 'view rental vehicles',
                    active: route().current('admin.rental-vehicles.*'),
                },
            ],
        },
        {
            title: 'Bookings & Customers',
            items: [
                {
                    label: 'Tour Bookings',
                    href: safeRoute('admin.tour-bookings.index'),
                    icon: CalendarCheck,
                    permission: 'view tour bookings',
                    active: route().current('admin.tour-bookings.*'),
                },
                {
                    label: 'Customers',
                    href: safeRoute('admin.customers.index'),
                    icon: Users,
                    permission: 'view customers',
                    active: route().current('admin.customers.*'),
                },
                {
                    label: 'Quote Requests',
                    href: safeRoute('admin.quote-requests.index'),
                    icon: MessageCircle,
                    permission: 'view quote requests',
                    active: route().current('admin.quote-requests.*'),
                },
                {
                    label: 'Rental Requests',
                    href: safeRoute('admin.rental-quote-requests.index'),
                    icon: FileQuestion,
                    permission: 'view rental quote requests',
                    active: route().current('admin.rental-quote-requests.*'),
                },
                {
                    label: 'Custom Trips',
                    href: safeRoute('admin.custom-trip-enquiries.index'),
                    icon: Compass,
                    permission: 'view custom trip enquiries',
                    active: route().current('admin.custom-trip-enquiries.*'),
                },
                {
                    label: 'Booking Plans',
                    href: safeRoute('admin.booking-plans.index'),
                    icon: ClipboardList,
                    permission: 'view booking plans',
                    active: route().current('admin.booking-plans.*'),
                },
                {
                    label: 'Booking Payments',
                    href: safeRoute('admin.booking-payments.index'),
                    icon: CreditCard,
                    permission: 'view booking payments',
                    active: route().current('admin.booking-payments.*'),
                },
                {
                    label: 'Booking Documents',
                    href: safeRoute('admin.booking-documents.index'),
                    icon: FileText,
                    permission: 'view booking documents',
                    active: route().current('admin.booking-documents.*'),
                },
                {
                    label: 'Communications',
                    href: safeRoute('admin.booking-communications.index'),
                    icon: MessageSquareText,
                    permission: 'view booking communications',
                    active: route().current('admin.booking-communications.*'),
                },
            ],
        },
        {
            title: 'Website Content',
            items: [
                {
                    label: 'Blogs',
                    href: safeRoute('admin.blogs.index'),
                    icon: FileText,
                    permission: 'view blogs',
                    active: route().current('admin.blogs.*'),
                },
                {
                    label: 'Travel Resources',
                    href: safeRoute('admin.travel-resources.index'),
                    icon: FileText,
                    permission: 'view travel resources',
                    active: route().current('admin.travel-resources.*'),
                },
                {
                    label: 'Media Gallery',
                    href: safeRoute('admin.media-galleries.index'),
                    icon: Images,
                    permission: 'view media galleries',
                    active: route().current('admin.media-galleries.*'),
                },
                {
                    label: 'Hotels',
                    href: safeRoute('admin.hotels.index'),
                    icon: Building2,
                    permission: 'view hotels',
                    active: route().current('admin.hotels.*'),
                },
                {
                    label: 'FAQs',
                    href: safeRoute('admin.faqs.index'),
                    icon: HelpCircle,
                    permission: 'view faqs',
                    active: route().current('admin.faqs.*'),
                },
                {
                    label: 'Team Members',
                    href: safeRoute('admin.team-members.index'),
                    icon: UserRound,
                    permission: 'view team members',
                    active: route().current('admin.team-members.*'),
                },
            ],
        },
        {
            title: 'Sales & Marketing',
            items: [
                {
                    label: 'Offers',
                    href: safeRoute('admin.offers.index'),
                    icon: Tag,
                    permission: 'view offers',
                    active: route().current('admin.offers.*'),
                },
                {
                    label: 'Promo Codes',
                    href: safeRoute('admin.promo-codes.index'),
                    icon: BadgePercent,
                    permission: 'view promo codes',
                    active: route().current('admin.promo-codes.*'),
                },
                {
                    label: 'Reviews',
                    href: safeRoute('admin.reviews.index'),
                    icon: Star,
                    permission: 'view reviews',
                    active: route().current('admin.reviews.*'),
                },
                {
                    label: 'Customer Feedback',
                    href: safeRoute('admin.customer-feedback.index'),
                    icon: MessageSquareHeart,
                    permission: 'view customer feedback',
                    active: route().current('admin.customer-feedback.*'),
                },
                {
                    label: 'Contact Messages',
                    href: safeRoute('admin.contact-messages.index'),
                    icon: Mail,
                    permission: 'view contact messages',
                    active: route().current('admin.contact-messages.*'),
                },
                {
                    label: 'Email Templates',
                    href: safeRoute('admin.email-templates.index'),
                    icon: MailCheck,
                    permission: 'view email templates',
                    active: route().current('admin.email-templates.*'),
                },
            ],
        },
        {
            title: 'System',
            items: [
                {
                    label: 'Site Settings',
                    href: safeRoute('admin.site-settings.edit'),
                    icon: Settings,
                    permission: 'view site settings',
                    active: route().current('admin.site-settings.*'),
                },
                {
                    label: 'Users',
                    href: safeRoute('admin.users.index', '#'),
                    icon: Users,
                    permission: 'view users',
                    active: route().current('admin.users.*'),
                },
            ],
        },
    ];

    return (
        <aside className="fixed inset-y-0 left-0 z-40 hidden w-80 border-r border-slate-200 bg-slate-50 lg:block">
            <div className="flex h-full flex-col">
                <div className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-teal-950 via-teal-900 to-cyan-900 px-6 py-6 text-white">
                    <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-cyan-400/20 blur-2xl" />
                    <div className="absolute -bottom-12 left-6 h-28 w-28 rounded-full bg-amber-400/20 blur-2xl" />

                    <Link href={safeRoute('admin.dashboard')} className="relative flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-white shadow-sm ring-1 ring-white/20">
                            <Globe2 className="h-6 w-6" />
                        </div>

                        <div className="min-w-0">
                            <p className="truncate text-lg font-black tracking-wide">
                                {settings?.site_name || 'Friendly Tours'}
                            </p>
                            <p className="mt-1 text-xs font-black uppercase tracking-[0.25em] text-amber-300">
                                Admin Panel
                            </p>
                        </div>
                    </Link>

                    <div className="relative mt-5 rounded-2xl bg-white/10 p-4 ring-1 ring-white/10">
                        <p className="text-xs font-semibold uppercase tracking-wide text-teal-100">
                            Tourism CMS
                        </p>
                        <p className="mt-1 text-sm font-bold text-white">
                            Manage website, tours, bookings and reports.
                        </p>
                    </div>
                </div>

                <nav className="flex-1 overflow-y-auto px-4 py-4">
                    {sections.map((section) => (
                        <SidebarSection
                            key={section.title}
                            title={section.title}
                            items={section.items}
                            user={user}
                        />
                    ))}
                </nav>

                <div className="border-t border-slate-200 bg-white p-4">
                    <div className="rounded-2xl bg-gradient-to-br from-amber-50 to-teal-50 p-4 ring-1 ring-amber-100">
                        <div className="mb-2 flex items-center gap-2 text-sm font-black text-teal-950">
                            <BarChart3 className="h-4 w-4 text-amber-600" />
                            Quick Note
                        </div>
                        <p className="text-xs font-semibold leading-5 text-slate-600">
                            Keep content updated before publishing packages and offers.
                        </p>
                    </div>
                </div>
            </div>
        </aside>
    );
}
