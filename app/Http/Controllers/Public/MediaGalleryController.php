<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Destination;
use App\Models\MediaGallery;
use App\Models\TourPackage;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class MediaGalleryController extends Controller
{
    public function index(Request $request): Response
    {
        $filters = $request->validate([
            'category' => ['nullable', 'string', 'max:100'],
            'destination_id' => ['nullable', 'integer', 'exists:destinations,id'],
            'tour_package_id' => ['nullable', 'integer', 'exists:tour_packages,id'],
        ]);

        $featuredGalleries = MediaGallery::query()
            ->published()
            ->featured()
            ->with([
                'destination:id,uuid,name,slug',
                'tourPackage:id,uuid,title,slug',
            ])
            ->orderBy('sort_order')
            ->orderByDesc('created_at')
            ->limit(8)
            ->get();

        $mediaGalleries = MediaGallery::query()
            ->published()
            ->with([
                'destination:id,uuid,name,slug',
                'tourPackage:id,uuid,title,slug',
            ])
            ->when($filters['category'] ?? null, fn ($query, string $category) => $query->where('category', $category))
            ->when($filters['destination_id'] ?? null, fn ($query, int $destinationId) => $query->where('destination_id', $destinationId))
            ->when($filters['tour_package_id'] ?? null, fn ($query, int $tourPackageId) => $query->where('tour_package_id', $tourPackageId))
            ->orderBy('sort_order')
            ->orderByDesc('created_at')
            ->paginate(18)
            ->withQueryString();

        return Inertia::render('Public/MediaGalleries/Index', [
            'featuredGalleries' => $featuredGalleries,
            'mediaGalleries' => $mediaGalleries,
            'filters' => $filters,
            'categories' => MediaGallery::categories(),
            'destinations' => Destination::query()
                ->select('id', 'uuid', 'name', 'slug')
                ->where('status', 'active')
                ->orderBy('name')
                ->get(),
            'tourPackages' => TourPackage::query()
                ->select('id', 'uuid', 'title', 'slug')
                ->where('status', 'active')
                ->orderBy('title')
                ->get(),
            'seo' => [
                'title' => 'Travel Gallery | Friendly Tours',
                'description' => 'Explore Sri Lanka through our curated travel photo gallery featuring destinations, wildlife, beaches, culture, food, hotels, and adventures.',
            ],
        ]);
    }
}
