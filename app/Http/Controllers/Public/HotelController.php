<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Destination;
use App\Models\Hotel;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class HotelController extends Controller
{
    public function index(Request $request): Response
    {
        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:255'],
            'destination' => ['nullable', 'string', 'max:255'],
            'accommodation_type' => ['nullable', 'string', 'max:100'],
            'price_range' => ['nullable', 'string', 'max:100'],
            'star_rating' => ['nullable', 'integer', 'in:1,2,3,4,5'],
        ]);

        $featuredHotels = Hotel::query()
            ->active()
            ->featured()
            ->with('destination:id,uuid,name,slug')
            ->orderByDesc('is_preferred_partner')
            ->orderBy('sort_order')
            ->limit(6)
            ->get();

        $hotels = Hotel::query()
            ->active()
            ->with('destination:id,uuid,name,slug,district,province')
            ->when($filters['search'] ?? null, function ($query, string $search) {
                $query->where(function ($searchQuery) use ($search) {
                    $searchQuery
                        ->where('name', 'like', "%{$search}%")
                        ->orWhere('short_description', 'like', "%{$search}%")
                        ->orWhere('city', 'like', "%{$search}%")
                        ->orWhere('district', 'like', "%{$search}%")
                        ->orWhere('province', 'like', "%{$search}%");
                });
            })
            ->when($filters['destination'] ?? null, function ($query, string $destinationSlug) {
                $query->whereHas('destination', function ($destinationQuery) use ($destinationSlug) {
                    $destinationQuery
                        ->where('status', Destination::STATUS_ACTIVE)
                        ->where('slug', $destinationSlug);
                });
            })
            ->when($filters['accommodation_type'] ?? null, fn ($query, string $type) => $query->where('accommodation_type', $type))
            ->when($filters['price_range'] ?? null, fn ($query, string $range) => $query->where('price_range', $range))
            ->when($filters['star_rating'] ?? null, fn ($query, int $rating) => $query->where('star_rating', $rating))
            ->orderByDesc('is_preferred_partner')
            ->orderByDesc('is_featured')
            ->orderBy('sort_order')
            ->orderBy('name')
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('Public/Hotels/Index', [
            'featuredHotels' => $featuredHotels,
            'hotels' => $hotels,
            'filters' => $filters,
            'destinations' => Destination::query()
                ->select('id', 'uuid', 'name', 'slug')
                ->where('status', Destination::STATUS_ACTIVE)
                ->orderBy('name')
                ->get(),
            'accommodationTypes' => Hotel::accommodationTypes(),
            'priceRanges' => Hotel::priceRanges(),
            'starRatings' => Hotel::starRatings(),
            'seo' => [
                'title' => 'Hotels & Accommodation Partners | Friendly Tours',
                'description' => 'Explore hotels, villas, resorts, guest houses and accommodation partners across Sri Lanka.',
            ],
        ]);
    }

    public function show(Hotel $hotel): Response
    {
        abort_unless($hotel->status === Hotel::STATUS_ACTIVE, 404);

        $hotel->load('destination:id,uuid,name,slug,district,province');

        $relatedHotels = Hotel::query()
            ->active()
            ->with('destination:id,uuid,name,slug')
            ->whereKeyNot($hotel->id)
            ->when($hotel->destination_id, fn ($query) => $query->where('destination_id', $hotel->destination_id))
            ->orderByDesc('is_preferred_partner')
            ->orderByDesc('is_featured')
            ->orderBy('sort_order')
            ->limit(3)
            ->get();

        return Inertia::render('Public/Hotels/Show', [
            'hotel' => $hotel,
            'relatedHotels' => $relatedHotels,
            'accommodationTypes' => Hotel::accommodationTypes(),
            'priceRanges' => Hotel::priceRanges(),
            'seo' => [
                'title' => $hotel->meta_title ?: $hotel->name,
                'description' => $hotel->meta_description
                    ?: $hotel->short_description
                    ?: 'View hotel and accommodation partner details.',
            ],
        ]);
    }
}
