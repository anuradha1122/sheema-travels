<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Destination;
use Inertia\Inertia;
use Inertia\Response;

class DestinationController extends Controller
{
    public function index(): Response
    {
        $featuredDestinations = Destination::query()
            ->active()
            ->featured()
            ->ordered()
            ->take(6)
            ->get();

        $destinations = Destination::query()
            ->active()
            ->ordered()
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('Public/Destinations/Index', [
            'featuredDestinations' => $featuredDestinations,
            'destinations' => $destinations,
            'seo' => [
                'title' => 'Destinations in Sri Lanka - Friendly Tours',
                'description' => 'Explore top Sri Lanka destinations including Sigiriya, Kandy, Ella, Galle, Yala, Mirissa and more.',
            ],
        ]);
    }

    public function show(Destination $destination): Response
    {
        abort_unless($destination->status === Destination::STATUS_ACTIVE, 404);

        $destination->load([
            'activeTourPackages' => function ($query) {
                $query
                    ->with([
                        'category:id,uuid,name,slug',
                        'destinations:id,uuid,name,slug',
                    ])
                    ->take(6);
            },
        ]);

        $relatedDestinations = Destination::query()
            ->active()
            ->whereKeyNot($destination->id)
            ->when(
                $destination->province,
                fn ($query) => $query->where('province', $destination->province)
            )
            ->ordered()
            ->take(4)
            ->get();

        return Inertia::render('Public/Destinations/Show', [
            'destination' => $destination,
            'relatedDestinations' => $relatedDestinations,
            'seo' => [
                'title' => $destination->meta_title ?: "{$destination->name} Travel Guide - Friendly Tours",
                'description' => $destination->meta_description
                    ?: $destination->short_description
                    ?: "Explore {$destination->name}, one of Sri Lanka's beautiful travel destinations.",
            ],
        ]);
    }
}
