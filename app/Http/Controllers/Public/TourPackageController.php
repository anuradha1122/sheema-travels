<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Destination;
use App\Models\Offer;
use App\Models\PackageBookingOption;
use App\Models\PackageItineraryGallery;
use App\Models\PackageTheme;
use App\Models\Review;
use App\Models\TourBooking;
use App\Models\TourCategory;
use App\Models\TourPackage;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class TourPackageController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | Package Listing
    |--------------------------------------------------------------------------
    */

    public function index(Request $request): Response
    {
        $filters = [
            'search' => $request->string('search')->toString(),
            'destination' => $request->string('destination')->toString(),
            'category' => $request->string('category')->toString(),
            'theme' => $request->string('theme')->toString(),
        ];

        $packages = TourPackage::query()
            ->with([
                'category:id,uuid,name,slug',
                'destinations:id,uuid,name,slug,district,province',
                'themes:id,uuid,name,slug,icon',
            ])
            ->where(
                'status',
                TourPackage::STATUS_ACTIVE
            )
            ->when(
                $filters['search'],
                function ($query, string $search) {
                    $query->where(
                        function ($searchQuery) use ($search) {
                            $searchQuery
                                ->where(
                                    'title',
                                    'like',
                                    "%{$search}%"
                                )
                                ->orWhere(
                                    'slug',
                                    'like',
                                    "%{$search}%"
                                )
                                ->orWhere(
                                    'short_description',
                                    'like',
                                    "%{$search}%"
                                )
                                ->orWhere(
                                    'description',
                                    'like',
                                    "%{$search}%"
                                );
                        }
                    );
                }
            )
            ->when(
                $filters['destination'],
                function (
                    $query,
                    string $destinationSlug
                ) {
                    $query->whereHas(
                        'destinations',
                        function (
                            $destinationQuery
                        ) use (
                            $destinationSlug
                        ) {
                            $destinationQuery
                                ->where(
                                    'destinations.status',
                                    Destination::STATUS_ACTIVE
                                )
                                ->where(
                                    'destinations.slug',
                                    $destinationSlug
                                );
                        }
                    );
                }
            )
            ->when(
                $filters['category'],
                function (
                    $query,
                    string $categorySlug
                ) {
                    $query->whereHas(
                        'category',
                        function (
                            $categoryQuery
                        ) use (
                            $categorySlug
                        ) {
                            $categoryQuery
                                ->where(
                                    'tour_categories.status',
                                    TourCategory::STATUS_ACTIVE
                                )
                                ->where(
                                    'tour_categories.slug',
                                    $categorySlug
                                );
                        }
                    );
                }
            )
            ->when(
                $filters['theme'],
                function (
                    $query,
                    string $themeSlug
                ) {
                    $query->whereHas(
                        'themes',
                        function (
                            $themeQuery
                        ) use (
                            $themeSlug
                        ) {
                            $themeQuery
                                ->where(
                                    'package_themes.status',
                                    PackageTheme::STATUS_ACTIVE
                                )
                                ->where(
                                    'package_themes.slug',
                                    $themeSlug
                                );
                        }
                    );
                }
            )
            ->orderByDesc('is_featured')
            ->orderByDesc('is_popular')
            ->orderBy('sort_order')
            ->orderBy('title')
            ->paginate(9)
            ->withQueryString();

        return Inertia::render(
            'Public/TourPackages/Index',
            [
                'packages' => $packages,
                'filters' => $filters,
                'destinations' => $this->destinationOptions(),
                'categories' => $this->categoryOptions(),
                'themes' => $this->themeOptions(),

                'seo' => [
                    'title' => 'Sri Lanka Tour Packages',
                    'description' =>
                        'Explore Sri Lanka tour packages with destinations, itineraries, galleries, inclusions, exclusions and travel themes.',
                ],
            ]
        );
    }

    /*
    |--------------------------------------------------------------------------
    | Package Details
    |--------------------------------------------------------------------------
    */

    public function show(
        TourPackage $tourPackage
    ): Response {
        abort_unless(
            $tourPackage->status
                === TourPackage::STATUS_ACTIVE,
            404
        );

        /*
        |--------------------------------------------------------------------------
        | Main Package Relationships
        |--------------------------------------------------------------------------
        */

        $tourPackage->load([
            'category:id,uuid,name,slug',

            'destinations' => function ($query) {
                $query
                    ->select(
                        'destinations.id',
                        'destinations.uuid',
                        'destinations.name',
                        'destinations.slug',
                        'destinations.district',
                        'destinations.province'
                    )
                    ->where(
                        'destinations.status',
                        Destination::STATUS_ACTIVE
                    )
                    ->orderBy(
                        'destination_tour_package.sort_order'
                    );
            },

            'themes' => function ($query) {
                $query
                    ->select(
                        'package_themes.id',
                        'package_themes.uuid',
                        'package_themes.name',
                        'package_themes.slug',
                        'package_themes.icon'
                    )
                    ->where(
                        'package_themes.status',
                        PackageTheme::STATUS_ACTIVE
                    )
                    ->orderBy(
                        'package_theme_tour_package.sort_order'
                    );
            },

            'galleries' => function ($query) {
                $query
                    ->where('status', 'active')
                    ->orderBy('sort_order')
                    ->orderBy('id');
            },

            'itineraries' => function ($query) {
                $query
                    ->where('status', 'active')
                    ->with([
                        'galleries' => function (
                            $galleryQuery
                        ) {
                            $galleryQuery
                                ->where(
                                    'status',
                                    PackageItineraryGallery::STATUS_ACTIVE
                                )
                                ->orderBy(
                                    'sort_order'
                                )
                                ->orderBy('id')
                                ->limit(6);
                        },
                    ])
                    ->orderBy('sort_order')
                    ->orderBy('day_number');
            },

            'inclusions' => function ($query) {
                $query
                    ->where('status', 'active')
                    ->orderBy('type')
                    ->orderBy('sort_order')
                    ->orderBy('title');
            },
        ]);

        /*
        |--------------------------------------------------------------------------
        | Reviews
        |--------------------------------------------------------------------------
        */

        $reviews = Review::query()
            ->with(
                'tourPackage:id,uuid,title,slug'
            )
            ->where(
                'tour_package_id',
                $tourPackage->id
            )
            ->where(
                'status',
                Review::STATUS_ACTIVE
            )
            ->orderBy('sort_order')
            ->orderByDesc('created_at')
            ->take(6)
            ->get();

        /*
        |--------------------------------------------------------------------------
        | Active Offers
        |--------------------------------------------------------------------------
        */

        $activeOffers = Offer::query()
            ->where(
                'status',
                Offer::STATUS_ACTIVE
            )
            ->where(
                function ($query) use (
                    $tourPackage
                ) {
                    $query
                        ->whereNull(
                            'tour_package_id'
                        )
                        ->orWhere(
                            'tour_package_id',
                            $tourPackage->id
                        );
                }
            )
            ->orderBy('sort_order')
            ->orderBy('title')
            ->get([
                'id',
                'uuid',
                'tour_package_id',
                'title',
                'slug',
                'promo_code',
                'discount_type',
                'discount_value',
                'start_date',
                'end_date',
            ]);

        /*
        |--------------------------------------------------------------------------
        | Package Booking Options
        |--------------------------------------------------------------------------
        |
        | All customer-selectable booking options are loaded from
        | package_booking_options.
        |
        | Supported types:
        |
        | hotel_level
        | room_type
        | meal_plan
        | vehicle_preference
        | addon
        | custom
        |
        */

        $packageBookingOptions =
            PackageBookingOption::query()
                ->where(
                    'tour_package_id',
                    $tourPackage->id
                )
                ->where(
                    'status',
                    PackageBookingOption::STATUS_ACTIVE
                )
                ->orderByDesc('is_default')
                ->orderBy('sort_order')
                ->orderBy('title')
                ->get([
                    'id',
                    'uuid',
                    'tour_package_id',
                    'type',
                    'title',
                    'subtitle',
                    'description',
                    'star_rating',
                    'capacity',
                    'price_type',
                    'extra_price',
                    'currency',
                    'is_default',
                    'status',
                    'sort_order',
                ]);

        /*
        |--------------------------------------------------------------------------
        | Hotel Options
        |--------------------------------------------------------------------------
        */

        $hotelOptions =
            $packageBookingOptions
                ->where(
                    'type',
                    PackageBookingOption::TYPE_HOTEL_LEVEL
                )
                ->values();

        /*
        |--------------------------------------------------------------------------
        | Room Type Options
        |--------------------------------------------------------------------------
        */

        $roomTypeOptions =
            $packageBookingOptions
                ->where(
                    'type',
                    PackageBookingOption::TYPE_ROOM_TYPE
                )
                ->values();

        /*
        |--------------------------------------------------------------------------
        | Meal Plan Options
        |--------------------------------------------------------------------------
        */

        $mealPlanOptions =
            $packageBookingOptions
                ->where(
                    'type',
                    PackageBookingOption::TYPE_MEAL_PLAN
                )
                ->values();

        /*
        |--------------------------------------------------------------------------
        | Vehicle Options
        |--------------------------------------------------------------------------
        */

        $vehicleOptions =
            $packageBookingOptions
                ->where(
                    'type',
                    PackageBookingOption::TYPE_VEHICLE_PREFERENCE
                )
                ->values();

        /*
        |--------------------------------------------------------------------------
        | Add-ons
        |--------------------------------------------------------------------------
        */

        $addonOptions =
            $packageBookingOptions
                ->where(
                    'type',
                    PackageBookingOption::TYPE_ADDON
                )
                ->values();

        /*
        |--------------------------------------------------------------------------
        | Custom Options
        |--------------------------------------------------------------------------
        */

        $customOptions =
            $packageBookingOptions
                ->where(
                    'type',
                    PackageBookingOption::TYPE_CUSTOM
                )
                ->values();

        /*
        |--------------------------------------------------------------------------
        | Booking Options Payload
        |--------------------------------------------------------------------------
        |
        | Canonical keys are used by the new booking form.
        |
        | Aliases are retained temporarily so older frontend code does
        | not unexpectedly explode while we transition the project.
        |
        */

        $bookingOptions = [

            /*
            |--------------------------------------------------------------------------
            | Canonical keys
            |--------------------------------------------------------------------------
            */

            'hotel_level' =>
                $hotelOptions,

            'room_type' =>
                $roomTypeOptions,

            'meal_plan' =>
                $mealPlanOptions,

            'vehicle_preference' =>
                $vehicleOptions,

            'addon' =>
                $addonOptions,

            'custom' =>
                $customOptions,

            /*
            |--------------------------------------------------------------------------
            | Short aliases
            |--------------------------------------------------------------------------
            */

            'hotel' =>
                $hotelOptions,

            'room' =>
                $roomTypeOptions,

            'meal' =>
                $mealPlanOptions,

            'vehicle' =>
                $vehicleOptions,

            'addons' =>
                $addonOptions,

            /*
            |--------------------------------------------------------------------------
            | React compatibility aliases
            |--------------------------------------------------------------------------
            */

            'hotelComfortOptions' =>
                $hotelOptions,

            'roomTypeOptions' =>
                $roomTypeOptions,

            'mealPlanOptions' =>
                $mealPlanOptions,

            'vehiclePreferenceOptions' =>
                $vehicleOptions,

            'addonOptions' =>
                $addonOptions,

            'customOptions' =>
                $customOptions,
        ];

        /*
        |--------------------------------------------------------------------------
        | Related Packages
        |--------------------------------------------------------------------------
        */

        $relatedPackages =
            TourPackage::query()
                ->with([
                    'category:id,uuid,name,slug',

                    'destinations:id,uuid,name,slug',

                    'themes:id,uuid,name,slug,icon',
                ])
                ->where(
                    'status',
                    TourPackage::STATUS_ACTIVE
                )
                ->whereKeyNot(
                    $tourPackage->id
                )
                ->when(
                    $tourPackage
                        ->tour_category_id,
                    function (
                        $query
                    ) use (
                        $tourPackage
                    ) {
                        $query->where(
                            'tour_category_id',
                            $tourPackage
                                ->tour_category_id
                        );
                    }
                )
                ->orderByDesc(
                    'is_featured'
                )
                ->orderByDesc(
                    'is_popular'
                )
                ->orderBy(
                    'sort_order'
                )
                ->limit(3)
                ->get();

        /*
        |--------------------------------------------------------------------------
        | Render Page
        |--------------------------------------------------------------------------
        */

        return Inertia::render(
            'Public/TourPackages/Show',
            [
                'tourPackage' =>
                    $tourPackage,

                'relatedPackages' =>
                    $relatedPackages,

                'reviews' =>
                    $reviews,

                'activeOffers' =>
                    $activeOffers,

                /*
                 * Existing legacy/simple selectors.
                 *
                 * Keep temporarily because you already implemented them
                 * in the previous step. The new booking-option cards
                 * should become the preferred UI.
                 */
                'roomPreferences' =>
                    TourBooking::roomPreferences(),

                'mealPlans' =>
                    TourBooking::mealPlans(),

                /*
                 * New package-specific booking options.
                 */
                'bookingOptions' =>
                    $bookingOptions,

                /*
                 * Inclusions / exclusions / conditions.
                 */
                'groupedItems' => [
                    'inclusions' =>
                        $tourPackage
                            ->inclusions
                            ->where(
                                'type',
                                'inclusion'
                            )
                            ->values(),

                    'exclusions' =>
                        $tourPackage
                            ->inclusions
                            ->where(
                                'type',
                                'exclusion'
                            )
                            ->values(),

                    'conditions' =>
                        $tourPackage
                            ->inclusions
                            ->where(
                                'type',
                                'condition'
                            )
                            ->values(),
                ],

                /*
                 * SEO.
                 */
                'seo' => [
                    'title' =>
                        $tourPackage
                            ->meta_title
                        ?: $tourPackage
                            ->title,

                    'description' =>
                        $tourPackage
                            ->meta_description
                        ?: $tourPackage
                            ->short_description
                        ?: 'View Sri Lanka tour package details, itinerary, gallery, inclusions and conditions.',
                ],
            ]
        );
    }

    /*
    |--------------------------------------------------------------------------
    | Destination Options
    |--------------------------------------------------------------------------
    */

    private function destinationOptions()
    {
        return Destination::query()
            ->where(
                'status',
                Destination::STATUS_ACTIVE
            )
            ->orderBy('sort_order')
            ->orderBy('name')
            ->get([
                'id',
                'uuid',
                'name',
                'slug',
                'district',
                'province',
            ]);
    }

    /*
    |--------------------------------------------------------------------------
    | Category Options
    |--------------------------------------------------------------------------
    */

    private function categoryOptions()
    {
        return TourCategory::query()
            ->where(
                'status',
                TourCategory::STATUS_ACTIVE
            )
            ->orderBy('sort_order')
            ->orderBy('name')
            ->get([
                'id',
                'uuid',
                'name',
                'slug',
            ]);
    }

    /*
    |--------------------------------------------------------------------------
    | Theme Options
    |--------------------------------------------------------------------------
    */

    private function themeOptions()
    {
        return PackageTheme::query()
            ->where(
                'status',
                PackageTheme::STATUS_ACTIVE
            )
            ->orderBy('sort_order')
            ->orderBy('name')
            ->get([
                'id',
                'uuid',
                'name',
                'slug',
                'icon',
            ]);
    }
}
