<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Http\Requests\Public\StoreRentalQuoteRequest;
use App\Mail\AdminRentalQuoteReceivedMail;
use App\Mail\PublicRentalQuoteReceivedMail;
use App\Models\RentalQuoteRequest;
use App\Models\RentalVehicle;
use App\Models\SiteSetting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;
use Inertia\Response;

class RentalServiceController extends Controller
{
    public function index(): Response
    {
        $featuredVehicles = RentalVehicle::query()
            ->where('status', RentalVehicle::STATUS_ACTIVE)
            ->orderByDesc('is_featured')
            ->orderBy('sort_order')
            ->orderBy('name')
            ->take(6)
            ->get([
                'id',
                'uuid',
                'name',
                'slug',
                'vehicle_type',
                'short_description',
                'passenger_capacity',
                'luggage_capacity',
                'transmission',
                'fuel_type',
                'has_ac',
                'image',
                'base_price',
                'currency',
            ]);

        return Inertia::render('Public/Rentals/Index', [
            'featuredVehicles' => $featuredVehicles,

            'seo' => [
                'title' => 'Rental Services in Sri Lanka',

                'description' =>
                    'Book private rental vehicles with driver for Sri Lanka tours, airport transfers, city rides and custom travel plans.',
            ],
        ]);
    }

    public function vehicles(Request $request): Response
    {
        $filters = [
            'service_type' =>
                $request
                    ->string(
                        'service_type',
                        'Rental Service'
                    )
                    ->toString(),

            'pickup_location' =>
                $request
                    ->string('pickup_location')
                    ->toString(),

            'dropoff_location' =>
                $request
                    ->string('dropoff_location')
                    ->toString(),

            'pickup_date' =>
                $request
                    ->string('pickup_date')
                    ->toString(),

            'pickup_time' =>
                $request
                    ->string('pickup_time')
                    ->toString(),

            'dropoff_date' =>
                $request
                    ->string('dropoff_date')
                    ->toString(),

            'dropoff_time' =>
                $request
                    ->string('dropoff_time')
                    ->toString(),
        ];

        $vehicles = RentalVehicle::query()
            ->where(
                'status',
                RentalVehicle::STATUS_ACTIVE
            )
            ->orderByDesc('is_featured')
            ->orderBy('sort_order')
            ->orderBy('name')
            ->get([
                'id',
                'uuid',
                'name',
                'slug',
                'vehicle_type',
                'short_description',
                'description',
                'passenger_capacity',
                'luggage_capacity',
                'transmission',
                'fuel_type',
                'has_ac',
                'image',
                'base_price',
                'currency',
            ]);

        return Inertia::render(
            'Public/Rentals/Vehicles',
            [
                'vehicles' => $vehicles,

                'filters' => $filters,

                'seo' => [
                    'title' =>
                        'Available Rental Vehicles',

                    'description' =>
                        'Choose a private rental vehicle with driver and request a quotation.',
                ],
            ]
        );
    }

    public function storeQuoteRequest(
        StoreRentalQuoteRequest $request
    ): RedirectResponse {
        $validated = $request->validated();

        $validated['service_type'] =
            $validated['service_type']
                ?: 'Rental Service';

        $validated['status'] =
            RentalQuoteRequest::STATUS_NEW;

        $quoteRequest =
            RentalQuoteRequest::create($validated);

        /*
        |--------------------------------------------------------------------------
        | Send Customer + Admin Emails
        |--------------------------------------------------------------------------
        */

        $this->sendRentalQuoteEmails(
            $quoteRequest
        );

        return back()->with([
            'success' =>
                'Rental quote request submitted successfully.',

            'rental_quote_reference' =>
                $quoteRequest->quote_reference,
        ]);
    }

    private function sendRentalQuoteEmails(
        RentalQuoteRequest $quoteRequest
    ): void {
        $this->sendCustomerRentalQuoteEmail(
            $quoteRequest
        );

        $this->sendAdminRentalQuoteEmail(
            $quoteRequest
        );
    }

    private function sendCustomerRentalQuoteEmail(
        RentalQuoteRequest $quoteRequest
    ): void {
        $customerEmail =
            $quoteRequest->customer_email;

        if (empty($customerEmail)) {
            return;
        }

        try {
            Mail::to($customerEmail)->send(
                new PublicRentalQuoteReceivedMail(
                    $quoteRequest
                )
            );
        } catch (\Throwable $exception) {
            Log::error(
                'Customer rental quote email failed.',
                [
                    'rental_quote_request_id' =>
                        $quoteRequest->id,

                    'rental_quote_request_uuid' =>
                        $quoteRequest->uuid,

                    'customer_email' =>
                        $customerEmail,

                    'error' =>
                        $exception->getMessage(),
                ]
            );
        }
    }

    private function sendAdminRentalQuoteEmail(
        RentalQuoteRequest $quoteRequest
    ): void {
        $adminEmail =
            SiteSetting::current()->email;

        if (empty($adminEmail)) {
            Log::warning(
                'Admin rental quote email was not sent because Site Settings email is empty.',
                [
                    'rental_quote_request_id' =>
                        $quoteRequest->id,

                    'rental_quote_request_uuid' =>
                        $quoteRequest->uuid,
                ]
            );

            return;
        }

        try {
            Mail::to($adminEmail)->send(
                new AdminRentalQuoteReceivedMail(
                    $quoteRequest
                )
            );
        } catch (\Throwable $exception) {
            Log::error(
                'Admin rental quote email failed.',
                [
                    'rental_quote_request_id' =>
                        $quoteRequest->id,

                    'rental_quote_request_uuid' =>
                        $quoteRequest->uuid,

                    'admin_email' =>
                        $adminEmail,

                    'error' =>
                        $exception->getMessage(),
                ]
            );
        }
    }
}
