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
    statusOptions = {},
    submitLabel = 'Save',
    onSubmit,
    existingImage = null,
}) {
    return (
        <form onSubmit={onSubmit} className="space-y-6">
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                        <InputLabel htmlFor="name" value="Theme Name" />

                        <TextInput
                            id="name"
                            name="name"
                            value={data.name}
                            className="mt-1 block w-full"
                            autoComplete="off"
                            onChange={(e) => setData('name', e.target.value)}
                            placeholder="Example: Honeymoon"
                        />

                        <InputError message={errors.name} className="mt-2" />
                    </div>

                    <div>
                        <InputLabel htmlFor="slug" value="Slug" />

                        <TextInput
                            id="slug"
                            name="slug"
                            value={data.slug}
                            className="mt-1 block w-full"
                            autoComplete="off"
                            onChange={(e) => setData('slug', e.target.value)}
                            placeholder="example: honeymoon"
                        />

                        <p className="mt-1 text-xs text-gray-500">
                            Leave empty to auto-generate from name.
                        </p>

                        <InputError message={errors.slug} className="mt-2" />
                    </div>

                    <div>
                        <InputLabel htmlFor="icon" value="Icon Name / Class" />

                        <TextInput
                            id="icon"
                            name="icon"
                            value={data.icon || ''}
                            className="mt-1 block w-full"
                            autoComplete="off"
                            onChange={(e) => setData('icon', e.target.value)}
                            placeholder="Example: Heart, TreePalm, Mountain"
                        />

                        <p className="mt-1 text-xs text-gray-500">
                            Optional. Useful later for public theme icons.
                        </p>

                        <InputError message={errors.icon} className="mt-2" />
                    </div>

                    <div>
                        <InputLabel htmlFor="image" value="Theme Image" />

                        <input
                            id="image"
                            name="image"
                            type="file"
                            accept="image/*"
                            onChange={(e) => setData('image', e.target.files[0])}
                            className="mt-1 block w-full rounded-md border border-gray-300 text-sm text-gray-700 file:mr-4 file:border-0 file:bg-gray-100 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-gray-700 hover:file:bg-gray-200"
                        />

                        <InputError message={errors.image} className="mt-2" />

                        {existingImage && (
                            <div className="mt-3">
                                <img
                                    src={`/storage/${existingImage}`}
                                    alt="Current theme"
                                    className="h-24 w-36 rounded-lg object-cover ring-1 ring-gray-200"
                                />

                                <label className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                                    <input
                                        type="checkbox"
                                        checked={Boolean(data.remove_image)}
                                        onChange={(e) =>
                                            setData('remove_image', e.target.checked)
                                        }
                                        className="rounded border-gray-300 text-teal-700 shadow-sm focus:ring-teal-700"
                                    />
                                    Remove current image
                                </label>

                                <InputError message={errors.remove_image} className="mt-2" />
                            </div>
                        )}
                    </div>

                    <div className="md:col-span-2">
                        <InputLabel htmlFor="description" value="Description" />

                        <TextAreaInput
                            id="description"
                            name="description"
                            value={data.description || ''}
                            className="mt-1 block min-h-[120px] w-full"
                            onChange={(e) => setData('description', e.target.value)}
                            placeholder="Short description about this package theme."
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
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-700 focus:ring-teal-700"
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
                <Link href={route('admin.package-themes.index')}>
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
