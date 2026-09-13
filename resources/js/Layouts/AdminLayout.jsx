import { Link, usePage } from '@inertiajs/react';
import NotificationBell from '@/Components/Admin/NotificationBell';
import {
    ChevronDown,
    Globe2,
    LogOut,
    Menu,
    User,
    X,
} from 'lucide-react';
import { useState } from 'react';
import AdminSidebar from '@/Components/Admin/AdminSidebar';

export default function AdminLayout({ header, children }) {
    const { auth, flash, site, siteSetting } = usePage().props;

    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);

    const settings = siteSetting || site || {};
    const siteName = settings.site_name || 'Friendly Tours';

    return (
        <div className="min-h-screen bg-slate-100">
            <AdminSidebar />

            {mobileSidebarOpen && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <div
                        className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
                        onClick={() => setMobileSidebarOpen(false)}
                    />

                    <div className="absolute inset-y-0 left-0 w-80 max-w-[88vw] bg-white shadow-2xl">
                        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-700 to-cyan-700 text-white">
                                    <Globe2 className="h-5 w-5" />
                                </div>

                                <div>
                                    <p className="text-sm font-black text-slate-900">
                                        {siteName}
                                    </p>
                                    <p className="text-[10px] font-black uppercase tracking-[0.25em] text-amber-600">
                                        Admin
                                    </p>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() => setMobileSidebarOpen(false)}
                                className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <div className="h-[calc(100vh-4rem)] overflow-y-auto">
                            <AdminSidebar />
                        </div>
                    </div>
                </div>
            )}

            <div className="min-h-screen lg:pl-80">
                <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/85 shadow-sm backdrop-blur-xl">
                    <div className="flex h-20 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                        <div className="flex min-w-0 items-center gap-4">
                            <button
                                type="button"
                                onClick={() => setMobileSidebarOpen(true)}
                                className="rounded-2xl border border-slate-200 bg-white p-3 text-slate-600 shadow-sm transition hover:bg-slate-50 lg:hidden"
                            >
                                <Menu className="h-5 w-5" />
                            </button>

                            <div className="min-w-0">
                                {header ? (
                                    header
                                ) : (
                                    <div>
                                        <p className="text-xs font-black uppercase tracking-[0.25em] text-amber-600">
                                            Admin Panel
                                        </p>
                                        <h1 className="mt-1 truncate text-xl font-black text-slate-950">
                                            Dashboard
                                        </h1>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-3">
                            <div className="hidden rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-bold text-slate-600 xl:block">
                                <span className="text-slate-400">System:</span>{' '}
                                {siteName}
                            </div>

                            <NotificationBell />

                            <div className="relative">
                                <button
                                    type="button"
                                    onClick={() => setUserMenuOpen((value) => !value)}
                                    className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm transition hover:bg-slate-50"
                                >
                                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-700 to-cyan-700 text-white shadow-sm">
                                        <User className="h-5 w-5" />
                                    </div>

                                    <div className="hidden max-w-44 text-left sm:block">
                                        <p className="truncate text-sm font-black text-slate-800">
                                            {auth?.user?.name || 'Admin User'}
                                        </p>
                                        <p className="truncate text-xs font-semibold text-slate-500">
                                            {auth?.user?.email || 'admin@example.com'}
                                        </p>
                                    </div>

                                    <ChevronDown
                                        className={`h-4 w-4 text-slate-400 transition ${
                                            userMenuOpen ? 'rotate-180' : ''
                                        }`}
                                    />
                                </button>

                                {userMenuOpen && (
                                    <div className="absolute right-0 top-full z-50 mt-3 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
                                        <div className="border-b border-slate-100 bg-slate-50 px-4 py-4">
                                            <p className="text-sm font-black text-slate-900">
                                                {auth?.user?.name || 'Admin User'}
                                            </p>
                                            <p className="mt-1 text-xs font-semibold text-slate-500">
                                                {auth?.user?.email || 'admin@example.com'}
                                            </p>
                                        </div>

                                        <div className="p-2">
                                            <Link
                                                href={route('logout')}
                                                method="post"
                                                as="button"
                                                className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-black text-red-600 transition hover:bg-red-50"
                                            >
                                                <LogOut className="h-4 w-4" />
                                                Logout
                                            </Link>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </header>

                <main className="relative p-4 sm:p-6 lg:p-8">
                    <div className="pointer-events-none fixed right-0 top-20 -z-10 h-72 w-72 rounded-full bg-teal-200/40 blur-3xl" />
                    <div className="pointer-events-none fixed bottom-0 left-80 -z-10 h-72 w-72 rounded-full bg-amber-200/40 blur-3xl" />

                    {flash?.success && (
                        <div className="mb-5 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm font-semibold text-emerald-800 shadow-sm">
                            <div className="mt-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500" />
                            <div>{flash.success}</div>
                        </div>
                    )}

                    {flash?.error && (
                        <div className="mb-5 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-semibold text-red-800 shadow-sm">
                            <div className="mt-0.5 h-2.5 w-2.5 rounded-full bg-red-500" />
                            <div>{flash.error}</div>
                        </div>
                    )}

                    <div className="mx-auto max-w-[1600px]">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
