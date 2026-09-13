<?php

use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\DestinationController;
use App\Http\Controllers\Admin\PackageGalleryController;
use App\Http\Controllers\Admin\PackageInclusionController;
use App\Http\Controllers\Admin\PackageItineraryController;
use App\Http\Controllers\Admin\PackageThemeController;
use App\Http\Controllers\Admin\QuoteRequestController;
use App\Http\Controllers\Admin\SiteSettingController;
use App\Http\Controllers\Admin\TourCategoryController;
use App\Http\Controllers\Admin\TourPackageController;
use App\Http\Controllers\Admin\ReviewController;
use App\Http\Controllers\Admin\BlogPostController;
use App\Http\Controllers\Admin\ContactMessageController as AdminContactMessageController;
use App\Http\Controllers\Admin\FaqController as AdminFaqController;
use App\Http\Controllers\Admin\TeamMemberController as AdminTeamMemberController;
use App\Http\Controllers\Admin\OfferController as AdminOfferController;
use App\Http\Controllers\Admin\CustomTripEnquiryController as AdminCustomTripEnquiryController;
use App\Http\Controllers\Admin\TravelResourceController as AdminTravelResourceController;
use App\Http\Controllers\Admin\MediaGalleryController as AdminMediaGalleryController;
use App\Http\Controllers\Admin\TourBookingController as AdminTourBookingController;
use App\Http\Controllers\Admin\HotelController as AdminHotelController;
use App\Http\Controllers\Admin\PackageBookingOptionController as AdminPackageBookingOptionController;
use App\Http\Controllers\Admin\BookingPlanController;
use App\Http\Controllers\Admin\BookingPaymentController;
use App\Http\Controllers\Admin\BookingDocumentController;
use App\Http\Controllers\Admin\BookingCommunicationController;
use App\Http\Controllers\Admin\BookingReportController;
use App\Http\Controllers\Admin\CustomerController;
use App\Http\Controllers\Admin\EmailTemplateController;
use App\Http\Controllers\Admin\BookingCalendarController;
use App\Http\Controllers\Admin\NotificationController;
use App\Http\Controllers\Admin\BookingEmailController;
use App\Http\Controllers\Admin\CustomerFeedbackController as AdminCustomerFeedbackController;
use App\Http\Controllers\Admin\PromoCodeController as AdminPromoCodeController;
use App\Http\Controllers\Admin\BookingFinancialDocumentController as AdminBookingFinancialDocumentController;
use App\Http\Controllers\Admin\BookingReportExportController;
use App\Http\Controllers\Admin\RentalQuoteRequestController;
use App\Http\Controllers\Admin\RentalVehicleController;



use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Public\HomeController;
use App\Http\Controllers\Public\QuoteRequestController as PublicQuoteRequestController;
use App\Http\Controllers\Public\TourPackageController as PublicTourPackageController;
use App\Http\Controllers\Public\BlogController;
use App\Http\Controllers\Public\ContactMessageController as PublicContactMessageController;
use App\Http\Controllers\Public\FaqController as PublicFaqController;
use App\Http\Controllers\Public\TeamController;
use App\Http\Controllers\Public\DestinationController as PublicDestinationController;
use App\Http\Controllers\Public\OfferController as PublicOfferController;
use App\Http\Controllers\Public\CustomTripEnquiryController as PublicCustomTripEnquiryController;
use App\Http\Controllers\Public\TravelResourceController as PublicTravelResourceController;
use App\Http\Controllers\Public\MediaGalleryController as PublicMediaGalleryController;
use App\Http\Controllers\Public\TourBookingController as PublicTourBookingController;
use App\Http\Controllers\Public\HotelController as PublicHotelController;
use App\Http\Controllers\Public\BookingStatusController;
use App\Http\Controllers\Public\CustomerFeedbackController as PublicCustomerFeedbackController;
use App\Http\Controllers\Public\PromoCodeController as PublicPromoCodeController;
use App\Http\Controllers\Public\BookingFinancialDocumentController as PublicBookingFinancialDocumentController;
use App\Http\Controllers\Public\StaticPageController;
use App\Http\Controllers\Public\RentalServiceController;
use App\Http\Controllers\Public\SeoController;

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
*/

Route::get('/', HomeController::class)->name('home');

Route::get('/tour-packages', [PublicTourPackageController::class, 'index'])
    ->name('public.tour-packages.index');

Route::get('/tour-packages/{tourPackage:slug}', [PublicTourPackageController::class, 'show'])
    ->name('public.tour-packages.show');

Route::post('/quote-requests', [PublicQuoteRequestController::class, 'store'])
    ->name('public.quote-requests.store');

Route::get('/blogs', [BlogController::class, 'index'])
    ->name('public.blogs.index');

Route::get('/blogs/{blogPost:slug}', [BlogController::class, 'show'])
    ->name('public.blogs.show');

Route::get('/contact', [PublicContactMessageController::class, 'index'])
    ->name('public.contact.index');

Route::post('/contact', [PublicContactMessageController::class, 'store'])
    ->name('public.contact.store');

Route::get('/faqs', [PublicFaqController::class, 'index'])
    ->name('public.faqs.index');

Route::get('/team', [TeamController::class, 'index'])
    ->name('public.team.index');

Route::get('/destinations', [PublicDestinationController::class, 'index'])
    ->name('public.destinations.index');

Route::get('/destinations/{destination:slug}', [PublicDestinationController::class, 'show'])
    ->name('public.destinations.show');

Route::get('/offers', [PublicOfferController::class, 'index'])
    ->name('public.offers.index');

Route::get('/offers/{offer:slug}', [PublicOfferController::class, 'show'])
    ->name('public.offers.show');


Route::get('/custom-trip', [PublicCustomTripEnquiryController::class, 'create'])
    ->name('public.custom-trip-enquiries.create');

Route::post('/custom-trip', [PublicCustomTripEnquiryController::class, 'store'])
    ->name('public.custom-trip-enquiries.store');

Route::get('/travel-resources', [PublicTravelResourceController::class, 'index'])
    ->name('public.travel-resources.index');

Route::get('/travel-resources/{travelResource:slug}', [PublicTravelResourceController::class, 'show'])
    ->name('public.travel-resources.show');

Route::get('/travel-resources/{travelResource:slug}/download', [PublicTravelResourceController::class, 'download'])
    ->name('public.travel-resources.download');

Route::get('/gallery', [PublicMediaGalleryController::class, 'index'])
    ->name('public.media-galleries.index');

Route::post('/tour-bookings', [PublicTourBookingController::class, 'store'])
    ->name('public.tour-bookings.store');

Route::get('/hotels', [PublicHotelController::class, 'index'])
    ->name('public.hotels.index');

Route::get('/hotels/{hotel:slug}', [PublicHotelController::class, 'show'])
    ->name('public.hotels.show');

Route::get('/booking-status', [BookingStatusController::class, 'index'])
    ->name('public.booking-status.index');

Route::post('/booking-status', [BookingStatusController::class, 'lookup'])
    ->name('public.booking-status.lookup');

Route::get('/booking-status/{bookingUuid}/documents/{documentUuid}/download', [BookingStatusController::class, 'downloadDocument'])
    ->name('public.booking-status.documents.download');

Route::get('/feedback', [PublicCustomerFeedbackController::class, 'create'])
    ->name('public.customer-feedback.create');

Route::post('/feedback', [PublicCustomerFeedbackController::class, 'store'])
    ->name('public.customer-feedback.store');

Route::post('/promo-codes/validate', [PublicPromoCodeController::class, 'validateCode'])
    ->name('public.promo-codes.validate');



Route::get('/booking-financial-documents/{bookingFinancialDocument}/download', [PublicBookingFinancialDocumentController::class, 'download'])
    ->name('public.booking-financial-documents.download');


Route::get('/rentals', [RentalServiceController::class, 'index'])
    ->name('public.rentals.index');

Route::get('/rentals/vehicles', [RentalServiceController::class, 'vehicles'])
    ->name('public.rentals.vehicles');

Route::post('/rentals/quote-request', [RentalServiceController::class, 'storeQuoteRequest'])
    ->name('public.rentals.quote-request.store');


Route::get('/sitemap.xml', [SeoController::class, 'sitemap'])
    ->name('public.sitemap');

Route::get('/robots.txt', [SeoController::class, 'robots'])
    ->name('public.robots');


    Route::get('/about-us', [StaticPageController::class, 'about'])
    ->name('public.about');

Route::get('/terms-and-conditions', [StaticPageController::class, 'terms'])
    ->name('public.terms');

Route::get('/privacy-policy', [StaticPageController::class, 'privacy'])
    ->name('public.privacy');

Route::get('/cancellation-policy', [StaticPageController::class, 'cancellation'])
    ->name('public.cancellation-policy');

/*
|--------------------------------------------------------------------------
| Breeze Dashboard Redirect
|--------------------------------------------------------------------------
| Breeze expects route('dashboard') after login.
| We redirect it to the admin dashboard.
*/

Route::get('/dashboard', function () {
    return redirect()->route('admin.dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

/*
|--------------------------------------------------------------------------
| Admin Routes
|--------------------------------------------------------------------------
*/

Route::middleware(['auth', 'verified'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {
        Route::get('/dashboard', [DashboardController::class, 'index'])
            ->name('dashboard');

        Route::get('/site-settings', [SiteSettingController::class, 'edit'])
            ->name('site-settings.edit');

        Route::put('/site-settings', [SiteSettingController::class, 'update'])
            ->name('site-settings.update');

        Route::resource('destinations', DestinationController::class);
        Route::resource('tour-categories', TourCategoryController::class);
        Route::resource('tour-packages', TourPackageController::class);
        Route::resource('package-itineraries', PackageItineraryController::class);
        Route::resource('package-galleries', PackageGalleryController::class);
        Route::resource('package-inclusions', PackageInclusionController::class);
        Route::resource('package-themes', PackageThemeController::class);

        Route::resource('quote-requests', QuoteRequestController::class)
            ->except(['create', 'store']);

        Route::resource('reviews', ReviewController::class);
        Route::resource('blogs', BlogPostController::class)
            ->parameters(['blogs' => 'blogPost']);
        Route::resource('contact-messages', AdminContactMessageController::class)
            ->except(['create', 'store']);
        Route::resource('faqs', AdminFaqController::class);
        Route::resource('team-members', AdminTeamMemberController::class);
        Route::resource('offers', AdminOfferController::class)
            ->except(['show']);

        Route::resource('custom-trip-enquiries', AdminCustomTripEnquiryController::class)
            ->only(['index', 'edit', 'update', 'destroy']);

        Route::resource('travel-resources', AdminTravelResourceController::class)
            ->except(['show']);

        Route::resource('media-galleries', AdminMediaGalleryController::class)
            ->except(['show']);

        Route::resource('tour-bookings', AdminTourBookingController::class)
            ->only(['index', 'edit', 'update', 'destroy']);

        Route::resource('customers', CustomerController::class)
            ->only(['index', 'show']);

        Route::post('customers/sync', [CustomerController::class, 'sync'])
            ->name('customers.sync');

        Route::resource('hotels', AdminHotelController::class)
            ->except(['show']);

        Route::resource('package-booking-options', AdminPackageBookingOptionController::class)
            ->except(['show']);

        Route::resource('booking-plans', BookingPlanController::class)->except(['show']);

        Route::resource('booking-payments', BookingPaymentController::class)->except(['show']);

        Route::post('booking-documents/{bookingDocument}/generate-pdf', [BookingDocumentController::class, 'generatePdf'])
            ->name('booking-documents.generate-pdf');

        Route::get('booking-documents/{bookingDocument}/preview-pdf', [BookingDocumentController::class, 'previewPdf'])
            ->name('booking-documents.preview-pdf');

        Route::get('booking-documents/{bookingDocument}/download-pdf', [BookingDocumentController::class, 'downloadPdf'])
            ->name('booking-documents.download-pdf');

        Route::resource('booking-documents', BookingDocumentController::class)->except(['show']);

        Route::resource('booking-documents', BookingDocumentController::class)->except(['show']);

        Route::resource('booking-communications', BookingCommunicationController::class)->except(['show']);

        Route::resource('email-templates', EmailTemplateController::class)
            ->except(['show']);

        Route::get('booking-reports', [BookingReportController::class, 'index'])
            ->name('booking-reports.index');

        Route::get('booking-calendar', [BookingCalendarController::class, 'index'])
            ->name('booking-calendar.index');

        Route::get('notifications', [NotificationController::class, 'index'])
            ->name('notifications.index');

        Route::patch('notifications/{notification}/mark-read', [NotificationController::class, 'markAsRead'])
            ->name('notifications.mark-read');

        Route::patch('notifications/mark-all-read', [NotificationController::class, 'markAllAsRead'])
            ->name('notifications.mark-all-read');

        Route::delete('notifications/{notification}', [NotificationController::class, 'destroy'])
            ->name('notifications.destroy');

        Route::get('booking-emails/context', [BookingEmailController::class, 'context'])
            ->name('booking-emails.context');

        Route::post('booking-emails/preview', [BookingEmailController::class, 'preview'])
            ->name('booking-emails.preview');

        Route::post('booking-emails/send', [BookingEmailController::class, 'send'])
            ->name('booking-emails.send');

        Route::post('booking-documents/{bookingDocument}/send-email', [BookingEmailController::class, 'sendDocumentEmail'])
            ->name('booking-documents.send-email');


        Route::resource('customer-feedback', AdminCustomerFeedbackController::class)
            ->only(['index', 'edit', 'update', 'destroy'])
            ->parameters([
                'customer-feedback' => 'customerFeedback',
            ]);

        Route::post('customer-feedback/{customerFeedback}/convert-to-review', [AdminCustomerFeedbackController::class, 'convertToReview'])
            ->name('customer-feedback.convert-to-review');

        Route::get('booking-reports', [BookingReportController::class, 'index'])
            ->name('booking-reports.index');

        Route::resource('promo-codes', AdminPromoCodeController::class)
            ->except(['show'])
            ->parameters([
                'promo-codes' => 'promoCode',
            ]);

        Route::post('tour-bookings/{tourBooking}/generate-invoice', [AdminBookingFinancialDocumentController::class, 'generateInvoice'])
            ->name('tour-bookings.generate-invoice');

        Route::post('tour-bookings/{tourBooking}/generate-receipt', [AdminBookingFinancialDocumentController::class, 'generateReceipt'])
            ->name('tour-bookings.generate-receipt');

        Route::get('booking-financial-documents/{bookingFinancialDocument}/download', [AdminBookingFinancialDocumentController::class, 'download'])
            ->name('booking-financial-documents.download');

        Route::delete('booking-financial-documents/{bookingFinancialDocument}', [AdminBookingFinancialDocumentController::class, 'destroy'])
            ->name('booking-financial-documents.destroy');

        Route::get('reports/bookings/export/excel', [BookingReportExportController::class, 'excel'])
            ->name('reports.bookings.export.excel');

        Route::get('reports/bookings/export/pdf', [BookingReportExportController::class, 'pdf'])
            ->name('reports.bookings.export.pdf');

        Route::resource('rental-vehicles', RentalVehicleController::class)
            ->except(['show']);

        Route::resource('rental-quote-requests', RentalQuoteRequestController::class)
            ->only(['index', 'edit', 'update', 'destroy'])
            ->parameters([
                'rental-quote-requests' => 'rentalQuoteRequest',
            ]);

    });
/*
|--------------------------------------------------------------------------
| Profile Routes
|--------------------------------------------------------------------------
*/

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])
        ->name('profile.edit');

    Route::patch('/profile', [ProfileController::class, 'update'])
        ->name('profile.update');

    Route::delete('/profile', [ProfileController::class, 'destroy'])
        ->name('profile.destroy');
});

require __DIR__.'/auth.php';
