<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Blog;
use App\Models\Destination;
use App\Models\Offer;
use App\Models\TravelResource;
use App\Models\TourPackage;
use Illuminate\Http\Response;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\URL;

class SeoController extends Controller
{
    public function sitemap(): Response
    {
        $urls = collect()
            ->merge($this->staticUrls())
            ->merge($this->tourPackageUrls())
            ->merge($this->destinationUrls())
            ->merge($this->blogUrls())
            ->merge($this->offerUrls())
            ->merge($this->travelResourceUrls())
            ->values();

        return response()
            ->view('public.seo.sitemap', [
                'urls' => $urls,
            ])
            ->header('Content-Type', 'application/xml');
    }

    public function robots(): Response
    {
        return response()
            ->view('public.seo.robots', [
                'sitemapUrl' => url('/sitemap.xml'),
            ])
            ->header('Content-Type', 'text/plain');
    }

    private function staticUrls()
    {
        return collect([
            [
                'loc' => url('/'),
                'lastmod' => now(),
                'changefreq' => 'daily',
                'priority' => '1.0',
            ],
            [
                'loc' => route('public.tour-packages.index'),
                'lastmod' => now(),
                'changefreq' => 'daily',
                'priority' => '0.9',
            ],
            [
                'loc' => route('public.destinations.index'),
                'lastmod' => now(),
                'changefreq' => 'weekly',
                'priority' => '0.9',
            ],
            [
                'loc' => route('public.blog.index'),
                'lastmod' => now(),
                'changefreq' => 'weekly',
                'priority' => '0.8',
            ],
            [
                'loc' => route('public.offers.index'),
                'lastmod' => now(),
                'changefreq' => 'daily',
                'priority' => '0.8',
            ],
            [
                'loc' => route('public.resources.index'),
                'lastmod' => now(),
                'changefreq' => 'weekly',
                'priority' => '0.7',
            ],
            [
                'loc' => route('public.faq.index'),
                'lastmod' => now(),
                'changefreq' => 'monthly',
                'priority' => '0.6',
            ],
            [
                'loc' => route('public.contact.index'),
                'lastmod' => now(),
                'changefreq' => 'monthly',
                'priority' => '0.5',
            ],
        ])->filter(fn (array $url) => ! empty($url['loc']));
    }

    private function tourPackageUrls()
    {
        if (! class_exists(TourPackage::class) || ! Schema::hasTable('tour_packages')) {
            return collect();
        }

        return TourPackage::query()
            ->select('id', 'slug', 'status', 'updated_at')
            ->where('status', 'active')
            ->whereNotNull('slug')
            ->latest('updated_at')
            ->get()
            ->map(fn (TourPackage $tourPackage) => [
                'loc' => route('public.tour-packages.show', $tourPackage->slug),
                'lastmod' => $tourPackage->updated_at,
                'changefreq' => 'weekly',
                'priority' => '0.9',
            ]);
    }

    private function destinationUrls()
    {
        if (! class_exists(Destination::class) || ! Schema::hasTable('destinations')) {
            return collect();
        }

        return Destination::query()
            ->select('id', 'slug', 'status', 'updated_at')
            ->where('status', 'active')
            ->whereNotNull('slug')
            ->latest('updated_at')
            ->get()
            ->map(fn (Destination $destination) => [
                'loc' => route('public.destinations.show', $destination->slug),
                'lastmod' => $destination->updated_at,
                'changefreq' => 'weekly',
                'priority' => '0.8',
            ]);
    }

    private function blogUrls()
    {
        if (! class_exists(Blog::class) || ! Schema::hasTable('blogs')) {
            return collect();
        }

        return Blog::query()
            ->select('id', 'slug', 'status', 'published_at', 'updated_at')
            ->where('status', 'published')
            ->whereNotNull('slug')
            ->when(Schema::hasColumn('blogs', 'published_at'), function ($query) {
                $query->where(function ($dateQuery) {
                    $dateQuery
                        ->whereNull('published_at')
                        ->orWhere('published_at', '<=', now());
                });
            })
            ->latest('updated_at')
            ->get()
            ->map(fn (Blog $blog) => [
                'loc' => route('public.blog.show', $blog->slug),
                'lastmod' => $blog->updated_at ?: $blog->published_at,
                'changefreq' => 'monthly',
                'priority' => '0.7',
            ]);
    }

    private function offerUrls()
    {
        if (! class_exists(Offer::class) || ! Schema::hasTable('offers')) {
            return collect();
        }

        return Offer::query()
            ->select('id', 'slug', 'status', 'start_date', 'end_date', 'updated_at')
            ->where('status', 'active')
            ->whereNotNull('slug')
            ->when(Schema::hasColumn('offers', 'start_date'), function ($query) {
                $query->where(function ($dateQuery) {
                    $dateQuery
                        ->whereNull('start_date')
                        ->orWhere('start_date', '<=', now()->toDateString());
                });
            })
            ->when(Schema::hasColumn('offers', 'end_date'), function ($query) {
                $query->where(function ($dateQuery) {
                    $dateQuery
                        ->whereNull('end_date')
                        ->orWhere('end_date', '>=', now()->toDateString());
                });
            })
            ->latest('updated_at')
            ->get()
            ->map(fn (Offer $offer) => [
                'loc' => route('public.offers.show', $offer->slug),
                'lastmod' => $offer->updated_at,
                'changefreq' => 'weekly',
                'priority' => '0.8',
            ]);
    }

    private function travelResourceUrls()
    {
        if (! class_exists(TravelResource::class) || ! Schema::hasTable('travel_resources')) {
            return collect();
        }

        return TravelResource::query()
            ->select('id', 'slug', 'status', 'updated_at')
            ->where('status', 'published')
            ->whereNotNull('slug')
            ->latest('updated_at')
            ->get()
            ->map(fn (TravelResource $resource) => [
                'loc' => route('public.resources.show', $resource->slug),
                'lastmod' => $resource->updated_at,
                'changefreq' => 'monthly',
                'priority' => '0.6',
            ]);
    }
}
