<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\BlogPost;
use App\Models\Review;
use App\Models\SiteSetting;
use App\Models\TourPackage;
use App\Models\Offer;
use App\Models\Faq;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function __invoke(): Response
    {
        $tourPackages = TourPackage::query()
            ->with([
                'category:id,uuid,name,slug',
                'destinations:id,uuid,name,slug',
                'themes:id,uuid,name,slug,icon',
            ])
            ->where('status', TourPackage::STATUS_ACTIVE)
            ->orderByDesc('is_featured')
            ->orderByDesc('is_popular')
            ->orderBy('sort_order')
            ->take(4)
            ->get();

        $reviews = Review::query()
            ->with('tourPackage:id,uuid,title,slug')
            ->active()
            ->featured()
            ->ordered()
            ->take(6)
            ->get();

        $featuredBlogs = BlogPost::query()
            ->with('tourPackage:id,uuid,title,slug')
            ->published()
            ->featured()
            ->ordered()
            ->take(3)
            ->get();

        $featuredFaqs = Faq::query()
            ->active()
            ->featured()
            ->ordered()
            ->take(5)
            ->get();

        $featuredOffers = Offer::query()
            ->with('tourPackage:id,uuid,title,slug')
            ->currentlyValid()
            ->featured()
            ->ordered()
            ->take(3)
            ->get();

        return Inertia::render('Public/Home', [
            'siteSettings' => SiteSetting::current(),
            'tourPackages' => $tourPackages,
            'reviews' => $reviews,
            'featuredBlogs' => $featuredBlogs,
            'featuredFaqs' => $featuredFaqs,
        ]);
    }
}
