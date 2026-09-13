import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import TextAreaInput from '@/Components/TextAreaInput';
import TextInput from '@/Components/TextInput';
import { Link } from '@inertiajs/react';

export default function Form({
    data,
    setData,
    errors,
    processing,
    packages = [],
    typeOptions = {},
    statusOptions = {},
    submitLabel = 'Save',
    onSubmit,
}) {
    return (
        <form onSubmit={onSubmit} className="space-y-6">
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                        <InputLabel htmlFor="tour_package_id" value="Package" />

                        <select
                            id="tour_package_id"
                            name="tour_package_id"
                            value={data.tour_package_id}
                            onChange={(e) => setData('tour_package_id', e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                        >
                            <option value="">Select package</option>
                            {packages.map((tourPackage) => (
                                <option key={tourPackage.id} value={tourPackage.id}>
                                    {tourPackage.title}
                                </option>
                            ))}
                        </select>

                        <InputError message={errors.tour_package_id} className="mt-2" />
                    </div>

                    <div>
                        <InputLabel htmlFor="type" value="Type" />

                        <select
                            id="type"
                            name="type"
                            value={data.type}
                            onChange={(e) => setData('type', e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                        >
                            {Object.entries(typeOptions).map(([value, label]) => (
                                <option key={value} value={value}>
                                    {label}
                                </option>
                            ))}
                        </select>

                        <InputError message={errors.type} className="mt-2" />
                    </div>

                    <div className="md:col-span-2">
                        <InputLabel htmlFor="title" value="Title" />

                        <TextInput
                            id="title"
                            name="title"
                            value={data.title}
                            className="mt-1 block w-full"
                            autoComplete="off"
                            onChange={(e) => setData('title', e.target.value)}
                            placeholder="Example: Accommodation in selected hotels"
                        />

                        <InputError message={errors.title} className="mt-2" />
                    </div>

                    <div className="md:col-span-2">
                        <InputLabel htmlFor="description" value="Description" />

                        <TextAreaInput
                            id="description"
                            name="description"
                            value={data.description || ''}
                            className="mt-1 block min-h-[120px] w-full"
                            onChange={(e) => setData('description', e.target.value)}
                            placeholder="Add more details if needed."
                        />

                        <InputError message={errors.description} className="mt-2" />
                    </div>

                    <div>
                        <InputLabel htmlFor="status" value="Status" />

                        <select
                            id="status"
                            name="status"
                            value={data.status}
                            onChange={(e) => setData('status', e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                        >
                            {Object.entries(statusOptions).map(([value, label]) => (
                                <option key={value} value={value}>
                                    {label}
                                </option>
                            ))}
                        </select>

                        <InputError message={errors.status} className="mt-2" />
                    </div>

                    <div>
                        <InputLabel htmlFor="sort_order" value="Sort Order" />

                        <TextInput
                            id="sort_order"
                            name="sort_order"
                            type="number"
                            min="0"
                            value={data.sort_order}
                            className="mt-1 block w-full"
                            onChange={(e) => setData('sort_order', e.target.value)}
                        />

                        <InputError message={errors.sort_order} className="mt-2" />
                    </div>
                </div>
            </div>

            <div className="flex items-center justify-end gap-3">
                <Link href={route('admin.package-inclusions.index')}>
                    <SecondaryButton type="button">
                        Cancel
                    </SecondaryButton>
                </Link>

                <PrimaryButton disabled={processing}>
                    {submitLabel}
                </PrimaryButton>
            </div>
        </form>
    );
}
