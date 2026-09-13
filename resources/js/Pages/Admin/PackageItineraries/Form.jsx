import { Link } from '@inertiajs/react';
import { ArrowLeft, ImagePlus, Save, Upload, X } from 'lucide-react';

const MAX_GALLERY_IMAGES = 6;
const MAX_IMAGE_SIZE_MB = 2;
const MAX_IMAGE_SIZE_BYTES = MAX_IMAGE_SIZE_MB * 1024 * 1024;

function Input({ label, error, ...props }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
                {label}
            </label>

            <input
                {...props}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm shadow-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
            />

            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
    );
}

function Textarea({ label, help, error, ...props }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
                {label}
            </label>

            <textarea
                {...props}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm shadow-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
            />

            {help && <p className="mt-1 text-xs text-slate-500">{help}</p>}
            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
    );
}

function Select({ label, error, children, ...props }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
                {label}
            </label>

            <select
                {...props}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm shadow-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
            >
                {children}
            </select>

            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
    );
}

function filePreview(file) {
    if (!file) {
        return null;
    }

    return URL.createObjectURL(file);
}

function ImageInput({
    label,
    currentImage,
    selectedImage,
    error,
    onChange,
    onRemoveSelected,
}) {
    const previewUrl = selectedImage ? filePreview(selectedImage) : null;

    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
                {label}
            </label>

            {(previewUrl || currentImage) && (
                <div className="mb-3 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                    <img
                        src={previewUrl || `/storage/${currentImage}`}
                        alt={label}
                        className="h-44 w-full object-cover"
                    />
                </div>
            )}

            {selectedImage && (
                <button
                    type="button"
                    onClick={onRemoveSelected}
                    className="mb-3 inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-xs font-black text-red-700 hover:bg-red-100"
                >
                    <X className="h-4 w-4" />
                    Remove selected new image
                </button>
            )}

            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-5 text-sm font-medium text-slate-600 hover:bg-slate-100">
                <Upload className="h-4 w-4" />
                Upload / Replace Main Day Image
                <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={onChange}
                    className="hidden"
                />
            </label>

            <p className="mt-1 text-xs text-slate-500">
                Recommended: JPG, PNG or WebP. Keep under {MAX_IMAGE_SIZE_MB}MB.
            </p>

            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
    );
}

function GalleryImagesInput({
    label,
    currentImages = [],
    selectedImages = [],
    galleryCaptions = [],
    existingCaptions = {},
    replaceGallery,
    error,
    onChange,
    onRemoveSelected,
    onToggleReplaceGallery,
    onCaptionChange,
    onExistingCaptionChange,
}) {
    return (
        <div>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
                <label className="block text-sm font-semibold text-slate-700">
                    {label}
                </label>

                {currentImages.length > 0 && (
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-black text-amber-800">
                        <input
                            type="checkbox"
                            checked={replaceGallery}
                            onChange={(e) => onToggleReplaceGallery(e.target.checked)}
                            className="rounded border-amber-300 text-amber-600 focus:ring-amber-500"
                        />
                        Replace existing gallery
                    </label>
                )}
            </div>

            {currentImages.length > 0 && !replaceGallery && (
                <div className="mb-4">
                    <p className="mb-2 text-xs font-bold text-slate-500">
                        Current gallery images and text
                    </p>

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                        {currentImages.map((image) => (
                            <div
                                key={image.id}
                                className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
                            >
                                <img
                                    src={`/storage/${image.image}`}
                                    alt={image.caption || 'Itinerary gallery'}
                                    className="h-28 w-full object-cover"
                                />

                                <div className="p-2">
                                    <input
                                        type="text"
                                        value={existingCaptions[image.id] || ''}
                                        onChange={(e) => onExistingCaptionChange(image.id, e.target.value)}
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                                        placeholder="Image text / caption"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {currentImages.length > 0 && replaceGallery && (
                <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm font-semibold text-amber-800">
                    Existing gallery images and text will be removed and replaced by the selected new images.
                </div>
            )}

            {selectedImages.length > 0 && (
                <div className="mb-4">
                    <p className="mb-2 text-xs font-bold text-teal-700">
                        New selected images and text ({selectedImages.length})
                    </p>

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                        {selectedImages.map((file, index) => (
                            <div
                                key={`${file.name}-${index}`}
                                className="relative overflow-hidden rounded-xl border border-teal-200 bg-teal-50"
                            >
                                <img
                                    src={filePreview(file)}
                                    alt={file.name}
                                    className="h-28 w-full object-cover"
                                />

                                <button
                                    type="button"
                                    onClick={() => onRemoveSelected(index)}
                                    className="absolute right-1 top-1 rounded-full bg-red-600 p-1 text-white shadow hover:bg-red-700"
                                    aria-label="Remove selected image"
                                >
                                    <X className="h-3 w-3" />
                                </button>

                                <div className="p-2">
                                    <input
                                        type="text"
                                        value={galleryCaptions[index] || ''}
                                        onChange={(e) => onCaptionChange(index, e.target.value)}
                                        className="w-full rounded-lg border border-teal-200 px-3 py-2 text-xs focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-100"
                                        placeholder="Image text / caption"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-5 text-sm font-medium text-slate-600 hover:bg-slate-100">
                <ImagePlus className="h-4 w-4" />
                Select Gallery Images, max {MAX_GALLERY_IMAGES}
                <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    onChange={onChange}
                    className="hidden"
                />
            </label>

            <p className="mt-1 text-xs text-slate-500">
                Add text/caption for each gallery image. Keep each image under {MAX_IMAGE_SIZE_MB}MB.
            </p>

            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
    );
}

export default function Form({
    data,
    setData,
    errors,
    processing,
    onSubmit,
    tourPackages,
    statusOptions,
    packageItinerary = null,
    submitLabel = 'Save Itinerary Day',
}) {
    const setMainImage = (file) => {
        if (!file) {
            return;
        }

        if (file.size > MAX_IMAGE_SIZE_BYTES) {
            alert(`Main image is too large. Please upload an image under ${MAX_IMAGE_SIZE_MB}MB.`);
            return;
        }

        setData('image', file);
    };

    const setGalleryImages = (files) => {
        const filesArray = Array.from(files || []);

        const validFiles = filesArray
            .filter((file) => file.size <= MAX_IMAGE_SIZE_BYTES)
            .slice(0, MAX_GALLERY_IMAGES);

        const rejectedCount = filesArray.filter(
            (file) => file.size > MAX_IMAGE_SIZE_BYTES
        ).length;

        if (rejectedCount > 0) {
            alert(`${rejectedCount} image(s) were skipped because they are larger than ${MAX_IMAGE_SIZE_MB}MB.`);
        }

        setData('gallery_images', validFiles);
        setData('gallery_captions', validFiles.map(() => ''));
    };

    const removeSelectedGalleryImage = (indexToRemove) => {
        setData(
            'gallery_images',
            (data.gallery_images || []).filter((_, index) => index !== indexToRemove)
        );

        setData(
            'gallery_captions',
            (data.gallery_captions || []).filter((_, index) => index !== indexToRemove)
        );
    };

    const updateNewGalleryCaption = (index, value) => {
        const captions = [...(data.gallery_captions || [])];
        captions[index] = value;

        setData('gallery_captions', captions);
    };

    const updateExistingGalleryCaption = (imageId, value) => {
        setData('gallery_existing_captions', {
            ...(data.gallery_existing_captions || {}),
            [imageId]: value,
        });
    };

    return (
        <form onSubmit={onSubmit} className="space-y-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    Package & Day
                </h2>

                <div className="mt-6 grid gap-6 md:grid-cols-3">
                    <Select
                        label="Tour Package"
                        value={data.tour_package_id}
                        onChange={(e) => setData('tour_package_id', e.target.value)}
                        error={errors.tour_package_id}
                    >
                        <option value="">Select Package</option>
                        {tourPackages.map((tourPackage) => (
                            <option key={tourPackage.id} value={tourPackage.id}>
                                {tourPackage.title} ({tourPackage.duration_days}D/{tourPackage.duration_nights}N)
                            </option>
                        ))}
                    </Select>

                    <Input
                        label="Day Number"
                        type="number"
                        min="1"
                        value={data.day_number}
                        onChange={(e) => setData('day_number', e.target.value)}
                        error={errors.day_number}
                        placeholder="1"
                    />

                    <Input
                        label="Sort Order"
                        type="number"
                        min="0"
                        value={data.sort_order}
                        onChange={(e) => setData('sort_order', e.target.value)}
                        error={errors.sort_order}
                        placeholder="1"
                    />
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    Itinerary Content
                </h2>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <Input
                        label="Title"
                        value={data.title}
                        onChange={(e) => setData('title', e.target.value)}
                        error={errors.title}
                        placeholder="Arrival and Negombo stay"
                    />

                    <Input
                        label="Location Name"
                        value={data.location_name}
                        onChange={(e) => setData('location_name', e.target.value)}
                        error={errors.location_name}
                        placeholder="Negombo"
                    />

                    <div className="md:col-span-2">
                        <Textarea
                            label="Description"
                            rows="7"
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            error={errors.description}
                            placeholder="Describe the day plan..."
                        />
                    </div>

                    <Textarea
                        label="Activities"
                        rows="6"
                        value={data.activities_text}
                        onChange={(e) => setData('activities_text', e.target.value)}
                        error={errors.activities_text}
                        help="Enter one activity per line."
                        placeholder={`Airport pickup\nCheck in to hotel\nEvening beach walk`}
                    />

                    <Textarea
                        label="Highlights"
                        rows="6"
                        value={data.highlights_text}
                        onChange={(e) => setData('highlights_text', e.target.value)}
                        error={errors.highlights_text}
                        help="Enter one highlight per line."
                        placeholder={`Private airport transfer\nRelaxed first day\nCoastal sunset`}
                    />
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    Stay, Meals & Transport
                </h2>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <Input
                        label="Accommodation"
                        value={data.accommodation}
                        onChange={(e) => setData('accommodation', e.target.value)}
                        error={errors.accommodation}
                        placeholder="Regal Reseau Hotel or similar"
                    />

                    <Input
                        label="Meal Plan"
                        value={data.meal_plan}
                        onChange={(e) => setData('meal_plan', e.target.value)}
                        error={errors.meal_plan}
                        placeholder="Half Board"
                    />

                    <Input
                        label="Travel Time"
                        value={data.travel_time}
                        onChange={(e) => setData('travel_time', e.target.value)}
                        error={errors.travel_time}
                        placeholder="Airport to Negombo - 20 minutes"
                    />

                    <Input
                        label="Transport Mode"
                        value={data.transport_mode}
                        onChange={(e) => setData('transport_mode', e.target.value)}
                        error={errors.transport_mode}
                        placeholder="Private Car"
                    />
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    Coordinates & Images
                </h2>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <Input
                        label="Latitude"
                        type="number"
                        step="0.0000001"
                        value={data.latitude}
                        onChange={(e) => setData('latitude', e.target.value)}
                        error={errors.latitude}
                        placeholder="7.2083"
                    />

                    <Input
                        label="Longitude"
                        type="number"
                        step="0.0000001"
                        value={data.longitude}
                        onChange={(e) => setData('longitude', e.target.value)}
                        error={errors.longitude}
                        placeholder="79.8358"
                    />

                    <div className="md:col-span-2">
                        <ImageInput
                            label="Itinerary Day Main Image"
                            currentImage={packageItinerary?.image}
                            selectedImage={data.image}
                            error={errors.image}
                            onChange={(e) => setMainImage(e.target.files?.[0])}
                            onRemoveSelected={() => setData('image', null)}
                        />
                    </div>

                    <div className="md:col-span-2">
                        <GalleryImagesInput
                            label="Itinerary Day Gallery Images"
                            currentImages={packageItinerary?.galleries || []}
                            selectedImages={data.gallery_images || []}
                            galleryCaptions={data.gallery_captions || []}
                            existingCaptions={data.gallery_existing_captions || {}}
                            replaceGallery={Boolean(data.replace_gallery)}
                            error={errors.gallery_images}
                            onToggleReplaceGallery={(checked) => setData('replace_gallery', checked)}
                            onRemoveSelected={removeSelectedGalleryImage}
                            onCaptionChange={updateNewGalleryCaption}
                            onExistingCaptionChange={updateExistingGalleryCaption}
                            onChange={(e) => setGalleryImages(e.target.files)}
                        />
                    </div>
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">
                    Publishing
                </h2>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <Select
                        label="Status"
                        value={data.status}
                        onChange={(e) => setData('status', e.target.value)}
                        error={errors.status}
                    >
                        {Object.entries(statusOptions).map(([value, label]) => (
                            <option key={value} value={value}>
                                {label}
                            </option>
                        ))}
                    </Select>
                </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                    href={route('admin.package-itineraries.index')}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                </Link>

                <button
                    type="submit"
                    disabled={processing}
                    className="inline-flex items-center gap-2 rounded-xl bg-teal-800 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-teal-700 disabled:opacity-50"
                >
                    <Save className="h-4 w-4" />
                    {processing ? 'Saving...' : submitLabel}
                </button>
            </div>
        </form>
    );
}
