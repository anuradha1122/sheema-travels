<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Offer;
use Inertia\Inertia;
use Inertia\Response;

class OfferController extends Controller
{
    public function index(): Response
    {
        $offers = Offer::query()
            ->with('tourPackage:id,uuid,title,slug,featured_image')
            ->currentlyValid()
            ->ordered()
            ->paginate(12);

        $featuredOffers = Offer::query()
            ->with('tourPackage:id,uuid,title,slug,featured_image')
            ->currentlyValid()
            ->featured()
            ->ordered()
            ->take(3)
            ->get();

        return Inertia::render('Public/Offers/Index', [
            'offers' => $offers,
            'featuredOffers' => $featuredOffers,
        ]);
    }

    public function show(Offer $offer): Response
    {
        abort_unless($offer->status === Offer::STATUS_ACTIVE, 404);

        $offer->load('tourPackage:id,uuid,title,slug,featured_image,short_description');

        $relatedOffers = Offer::query()
            ->with('tourPackage:id,uuid,title,slug,featured_image')
            ->currentlyValid()
            ->where('id', '!=', $offer->id)
            ->when($offer->tour_package_id, function ($query) use ($offer) {
                $query->where(function ($relatedQuery) use ($offer) {
                    $relatedQuery
                        ->where('tour_package_id', $offer->tour_package_id)
                        ->orWhereNull('tour_package_id');
                });
            })
            ->ordered()
            ->take(3)
            ->get();

        return Inertia::render('Public/Offers/Show', [
            'offer' => $offer,
            'relatedOffers' => $relatedOffers,
        ]);
    }
}
