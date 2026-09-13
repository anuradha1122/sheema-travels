import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';
import {
    Edit,
    Plus,
    Search,
    Trash2,
    Users,
    Briefcase,
} from 'lucide-react';

function imageUrl(path) {
    if (!path) return null;
    if (path.startsWith('http') || path.startsWith('/')) return path;
    return `/storage/${path}`;
}

export default function Index({
    rentalVehicles,
    filters = {},
    statusOptions = {},
    vehicleTypeOptions = {},
}) {
    const updateFilter = (key, value) => {
        router.get(
            route('admin.rental-vehicles.index'),
            {
                ...filters,
                [key]: value,
            },
            {
                preserveScroll: true,
                preserveState: true,
                replace: true,
            }
        );
    };

    const destroy = (vehicle) => {
        if (!confirm(`Delete ${vehicle.name}?`)) {
            return;
        }

        router.delete(route('admin.rental-vehicles.destroy', vehicle.uuid), {
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            header={
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h1 className="text-xl font-bold text-slate-900">
                            Rental Vehicles
                        </h1>
                        <p className="text-sm text-slate-500">
                            Manage vehicles shown in public rental service.
                        </p>
                    </div>

                    <Link
                        href={route('admin.rental-vehicles.create')}
                        className="inline-flex items-center gap-2 rounded-xl bg-teal-800 px-5 py-3 text-sm font-bold text-white hover:bg-teal-700"
                    >
                        <Plus className="h-4 w-4" />
                        Add Vehicle
                    </Link>
                </div>
            }
        >
            <Head title="Rental Vehicles" />

            <div className="space-y-6">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="grid gap-4 md:grid-cols-3">
                        <div>
                            <label className="mb-2 block text-sm font-bold text-slate-700">
                                Search
                            </label>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                <input
                                    type="text"
                                    value={filters.search || ''}
                                    onChange={(e) => updateFilter('search', e.target.value)}
                                    placeholder="Vehicle name..."
                                    className="w-full rounded-xl border border-slate-300 py-3 pl-10 pr-4 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-bold text-slate-700">
                                Type
                            </label>
                            <select
                                value={filters.vehicle_type || ''}
                                onChange={(e) => updateFilter('vehicle_type', e.target.value)}
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                            >
                                <option value="">All Types</option>
                                {Object.entries(vehicleTypeOptions).map(([value, label]) => (
                                    <option key={value} value={value}>
                                        {label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-bold text-slate-700">
                                Status
                            </label>
                            <select
                                value={filters.status || ''}
                                onChange={(e) => updateFilter('status', e.target.value)}
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                            >
                                <option value="">All Status</option>
                                {Object.entries(statusOptions).map(([value, label]) => (
                                    <option key={value} value={value}>
                                        {label}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {rentalVehicles.data.map((vehicle) => (
                        <article
                            key={vehicle.id}
                            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                        >
                            <div className="flex h-44 items-center justify-center bg-slate-100 p-4">
                                {vehicle.image ? (
                                    <img
                                        src={imageUrl(vehicle.image)}
                                        alt={vehicle.name}
                                        className="max-h-40 w-full object-contain"
                                    />
                                ) : (
                                    <div className="text-sm font-bold text-slate-400">
                                        No image
                                    </div>
                                )}
                            </div>

                            <div className="p-5">
                                <div className="mb-3 flex items-center justify-between gap-3">
                                    <span
                                        className={`rounded-full px-3 py-1 text-xs font-black uppercase ${
                                            vehicle.status === 'active'
                                                ? 'bg-emerald-50 text-emerald-700'
                                                : 'bg-slate-100 text-slate-600'
                                        }`}
                                    >
                                        {vehicle.status}
                                    </span>

                                    {vehicle.is_featured && (
                                        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-black uppercase text-amber-700">
                                            Featured
                                        </span>
                                    )}
                                </div>

                                <h2 className="text-lg font-black text-slate-950">
                                    {vehicle.name}
                                </h2>

                                <p className="mt-1 text-sm font-semibold text-slate-500">
                                    {vehicle.vehicle_type || 'Rental Vehicle'}
                                </p>

                                <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">
                                    {vehicle.short_description || 'No description'}
                                </p>

                                <div className="mt-4 grid grid-cols-2 gap-3">
                                    <Info icon={Users} label="Passengers" value={vehicle.passenger_capacity || '-'} />
                                    <Info icon={Briefcase} label="Luggage" value={vehicle.luggage_capacity || '-'} />
                                </div>

                                <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                                    <p className="text-sm font-black text-teal-800">
                                        {vehicle.quote_requests_count || 0} Requests
                                    </p>

                                    <div className="flex gap-2">
                                        <Link
                                            href={route('admin.rental-vehicles.edit', vehicle.uuid)}
                                            className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 hover:text-teal-700"
                                        >
                                            <Edit className="h-4 w-4" />
                                        </Link>

                                        <button
                                            type="button"
                                            onClick={() => destroy(vehicle)}
                                            className="rounded-xl border border-red-200 p-2 text-red-600 hover:bg-red-50"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {rentalVehicles.data.length === 0 && (
                    <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
                        <h3 className="text-lg font-black text-slate-900">
                            No rental vehicles found
                        </h3>
                        <p className="mt-2 text-sm text-slate-500">
                            Add your first rental vehicle.
                        </p>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}

function Info({ icon: Icon, label, value }) {
    return (
        <div className="rounded-xl bg-slate-50 p-3">
            <Icon className="h-4 w-4 text-teal-700" />
            <p className="mt-1 text-xs font-black uppercase text-slate-500">
                {label}
            </p>
            <p className="text-sm font-black text-slate-950">
                {value}
            </p>
        </div>
    );
}
