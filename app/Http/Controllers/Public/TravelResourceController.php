<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\TravelResource;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class TravelResourceController extends Controller
{
    public function index(Request $request): Response
    {
        $filters = [
            'category' => $request->input('category'),
        ];

        $resources = TravelResource::query()
            ->published()
            ->when($filters['category'], fn ($query, string $category) => $query->where('category', $category))
            ->ordered()
            ->paginate(12)
            ->withQueryString();

        $featuredResources = TravelResource::query()
            ->published()
            ->featured()
            ->ordered()
            ->take(3)
            ->get();

        return Inertia::render('Public/TravelResources/Index', [
            'resources' => $resources,
            'featuredResources' => $featuredResources,
            'filters' => $filters,
            'categoryOptions' => TravelResource::categories(),
        ]);
    }

    public function show(TravelResource $travelResource): Response
    {
        abort_unless($travelResource->status === TravelResource::STATUS_PUBLISHED, 404);

        $relatedResources = TravelResource::query()
            ->published()
            ->where('id', '!=', $travelResource->id)
            ->where('category', $travelResource->category)
            ->ordered()
            ->take(3)
            ->get();

        return Inertia::render('Public/TravelResources/Show', [
            'resource' => $travelResource,
            'relatedResources' => $relatedResources,
            'categoryOptions' => TravelResource::categories(),
        ]);
    }

    public function download(TravelResource $travelResource): StreamedResponse
    {
        abort_unless($travelResource->status === TravelResource::STATUS_PUBLISHED, 404);
        abort_unless($travelResource->file_path && Storage::disk('public')->exists($travelResource->file_path), 404);

        $travelResource->increment('download_count');

        return Storage::disk('public')->download(
            $travelResource->file_path,
            $travelResource->file_original_name ?: basename($travelResource->file_path)
        );
    }
}
