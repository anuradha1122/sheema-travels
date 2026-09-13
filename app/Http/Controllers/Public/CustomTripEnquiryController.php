<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Http\Requests\Public\StoreCustomTripEnquiryRequest;
use App\Mail\AdminCustomTripEnquiryReceivedMail;
use App\Mail\PublicCustomTripEnquiryReceivedMail;
use App\Models\CustomTripEnquiry;
use App\Models\Destination;
use App\Models\SiteSetting;
use App\Services\Notifications\AdminNotificationService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;
use Inertia\Response;

class CustomTripEnquiryController extends Controller
{
    public function create(): Response
    {
        $destinations = Destination::query()
            ->select(
                'id',
                'name',
                'slug',
                'province',
                'district'
            )
            ->active()
            ->ordered()
            ->get();

        return Inertia::render(
            'Public/CustomTripEnquiries/Create',
            [
                'destinations' => $destinations,

                'travelStyleOptions' =>
                    CustomTripEnquiry::travelStyles(),

                'accommodationTypeOptions' =>
                    CustomTripEnquiry::accommodationTypes(),

                'budgetRangeOptions' =>
                    CustomTripEnquiry::budgetRanges(),
            ]
        );
    }

    public function store(
        StoreCustomTripEnquiryRequest $request
    ): RedirectResponse {
        $validated = $request->validated();

        $validated['children'] =
            $validated['children'] ?? 0;

        $validated['status'] =
            CustomTripEnquiry::STATUS_NEW;

        $customTripEnquiry =
            CustomTripEnquiry::create($validated);

        /*
        |--------------------------------------------------------------------------
        | Send Emails
        |--------------------------------------------------------------------------
        */

        $this->sendCustomTripEnquiryEmails(
            $customTripEnquiry
        );

        /*
        |--------------------------------------------------------------------------
        | Admin Notification
        |--------------------------------------------------------------------------
        */

        app(AdminNotificationService::class)
            ->notifyPermission(
                permission: 'view custom trip enquiries',

                category:
                    AdminNotificationService::CATEGORY_CUSTOM_TRIP,

                priority:
                    AdminNotificationService::PRIORITY_HIGH,

                title: 'New custom trip enquiry',

                message:
                    $this->customTripNotificationMessage(
                        $customTripEnquiry
                    ),

                actionUrl: route(
                    'admin.custom-trip-enquiries.edit',
                    $customTripEnquiry->uuid
                ),

                actionLabel: 'View Enquiry',

                relatedType: CustomTripEnquiry::class,

                relatedId: $customTripEnquiry->id,

                relatedUuid: $customTripEnquiry->uuid,
            );

        return redirect()
            ->route(
                'public.custom-trip-enquiries.create'
            )
            ->with(
                'success',
                'Your custom trip enquiry has been submitted successfully. Our travel team will contact you soon.'
            );
    }

    /*
    |--------------------------------------------------------------------------
    | Email Sending
    |--------------------------------------------------------------------------
    */

    private function sendCustomTripEnquiryEmails(
        CustomTripEnquiry $customTripEnquiry
    ): void {
        $this->sendCustomerCustomTripEnquiryEmail(
            $customTripEnquiry
        );

        $this->sendAdminCustomTripEnquiryEmail(
            $customTripEnquiry
        );
    }

    private function sendCustomerCustomTripEnquiryEmail(
        CustomTripEnquiry $customTripEnquiry
    ): void {
        $customerEmail = $customTripEnquiry->email;

        if (empty($customerEmail)) {
            return;
        }

        try {
            Mail::to($customerEmail)->send(
                new PublicCustomTripEnquiryReceivedMail(
                    $customTripEnquiry
                )
            );
        } catch (\Throwable $exception) {
            Log::error(
                'Customer custom trip enquiry email failed.',
                [
                    'custom_trip_enquiry_id' =>
                        $customTripEnquiry->id,

                    'custom_trip_enquiry_uuid' =>
                        $customTripEnquiry->uuid,

                    'customer_email' =>
                        $customerEmail,

                    'error' =>
                        $exception->getMessage(),
                ]
            );
        }
    }

    private function sendAdminCustomTripEnquiryEmail(
        CustomTripEnquiry $customTripEnquiry
    ): void {
        $adminEmail = SiteSetting::current()->email;

        if (empty($adminEmail)) {
            Log::warning(
                'Admin custom trip enquiry email was not sent because Site Settings email is empty.',
                [
                    'custom_trip_enquiry_id' =>
                        $customTripEnquiry->id,

                    'custom_trip_enquiry_uuid' =>
                        $customTripEnquiry->uuid,
                ]
            );

            return;
        }

        try {
            Mail::to($adminEmail)->send(
                new AdminCustomTripEnquiryReceivedMail(
                    $customTripEnquiry
                )
            );
        } catch (\Throwable $exception) {
            Log::error(
                'Admin custom trip enquiry email failed.',
                [
                    'custom_trip_enquiry_id' =>
                        $customTripEnquiry->id,

                    'custom_trip_enquiry_uuid' =>
                        $customTripEnquiry->uuid,

                    'admin_email' =>
                        $adminEmail,

                    'error' =>
                        $exception->getMessage(),
                ]
            );
        }
    }

    /*
    |--------------------------------------------------------------------------
    | Notification Message
    |--------------------------------------------------------------------------
    */

    private function customTripNotificationMessage(
        CustomTripEnquiry $customTripEnquiry
    ): string {
        $customerName =
            $customTripEnquiry->customer_name
            ?: $customTripEnquiry->name
            ?: 'A customer';

        $startDate =
            $customTripEnquiry->travel_start_date
            ?? null;

        $endDate =
            $customTripEnquiry->travel_end_date
            ?? null;

        if ($startDate && $endDate) {
            return "{$customerName} submitted a custom trip enquiry for {$startDate} to {$endDate}.";
        }

        if ($startDate) {
            return "{$customerName} submitted a custom trip enquiry starting on {$startDate}.";
        }

        return "{$customerName} submitted a custom trip enquiry.";
    }
}
