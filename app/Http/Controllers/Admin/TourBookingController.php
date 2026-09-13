<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateTourBookingRequest;
use App\Models\Offer;
use App\Models\TourBooking;
use App\Models\TourPackage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class TourBookingController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view tour bookings'), 403);

        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:255'],
            'booking_status' => ['nullable', 'string', 'max:100'],
            'payment_status' => ['nullable', 'string', 'max:100'],
            'tour_package_id' => ['nullable', 'integer', 'exists:tour_packages,id'],
            'date_from' => ['nullable', 'date'],
            'date_to' => ['nullable', 'date'],
        ]);

        $tourBookings = TourBooking::query()
            ->with([
                'tourPackage:id,uuid,title',
                'offer:id,uuid,title,promo_code',
                'selectedHotelOption:id,uuid,title,type,subtitle,star_rating,price_type,extra_price,currency',
                'selectedVehicleOption:id,uuid,title,type,subtitle,capacity,price_type,extra_price,currency',
            ])
            ->when($filters['search'] ?? null, function ($query, string $search) {
                $query->where(function ($searchQuery) use ($search) {
                    $searchQuery
                        ->where('customer_name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%")
                        ->orWhere('phone', 'like', "%{$search}%")
                        ->orWhere('country', 'like', "%{$search}%");
                });
            })
            ->when(
                $filters['booking_status'] ?? null,
                fn ($query, string $status) => $query->where('booking_status', $status)
            )
            ->when(
                $filters['payment_status'] ?? null,
                fn ($query, string $status) => $query->where('payment_status', $status)
            )
            ->when(
                $filters['tour_package_id'] ?? null,
                fn ($query, int $packageId) => $query->where('tour_package_id', $packageId)
            )
            ->when(
                $filters['date_from'] ?? null,
                fn ($query, string $dateFrom) => $query->whereDate('travel_start_date', '>=', $dateFrom)
            )
            ->when(
                $filters['date_to'] ?? null,
                fn ($query, string $dateTo) => $query->whereDate('travel_start_date', '<=', $dateTo)
            )
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Admin/TourBookings/Index', [
            'tourBookings' => $tourBookings,
            'filters' => $filters,
            'bookingStatuses' => TourBooking::bookingStatuses(),
            'paymentStatuses' => TourBooking::paymentStatuses(),
            'tourPackages' => $this->tourPackageOptions(),
        ]);
    }

    public function edit(Request $request, TourBooking $tourBooking): Response
    {
        abort_unless($request->user()->can('edit tour bookings'), 403);

        $tourBooking->load([
            'tourPackage:id,uuid,title',
            'offer:id,uuid,title,promo_code',
            'selectedHotelOption:id,uuid,title,type,subtitle,description,star_rating,price_type,extra_price,currency',
            'selectedVehicleOption:id,uuid,title,type,subtitle,description,capacity,price_type,extra_price,currency',
            'financialDocuments:id,uuid,tour_booking_id,document_type,status,document_number,issue_date,final_amount,paid_amount,balance_amount,currency,customer_visible,generated_file_path,created_at',
        ]);

        return Inertia::render('Admin/TourBookings/Edit', [
            'tourBooking' => [
                'id' => $tourBooking->id,
                'uuid' => $tourBooking->uuid,

                'tour_package_id' => $tourBooking->tour_package_id,
                'offer_id' => $tourBooking->offer_id,

                'customer_name' => $tourBooking->customer_name,
                'email' => $tourBooking->email,
                'phone' => $tourBooking->phone,
                'country' => $tourBooking->country,

                'travel_start_date' => optional($tourBooking->travel_start_date)->format('Y-m-d'),
                'travel_end_date' => optional($tourBooking->travel_end_date)->format('Y-m-d'),

                'adults' => $tourBooking->adults,
                'children' => $tourBooking->children,

                'room_preference' => $tourBooking->room_preference,
                'pickup_location' => $tourBooking->pickup_location,
                'special_requirements' => $tourBooking->special_requirements,

                'estimated_total' => $tourBooking->estimated_total,

                'payment_status' => $tourBooking->payment_status,
                'booking_status' => $tourBooking->booking_status,

                'admin_note' => $tourBooking->admin_note,

                'confirmed_at' => optional($tourBooking->confirmed_at)->format('Y-m-d H:i'),
                'cancelled_at' => optional($tourBooking->cancelled_at)->format('Y-m-d H:i'),

                /*
                |--------------------------------------------------------------------------
                | Promo Code Fields
                |--------------------------------------------------------------------------
                */
                'promo_code_id' => $tourBooking->promo_code_id,
                'promo_code' => $tourBooking->promo_code,
                'promo_discount_amount' => $tourBooking->promo_discount_amount,
                'original_price' => $tourBooking->original_price,
                'final_price_after_discount' => $tourBooking->final_price_after_discount,
                'currency' => $tourBooking->currency ?? 'USD',

                /*
                |--------------------------------------------------------------------------
                | Selected Package Options
                |--------------------------------------------------------------------------
                */
                'selected_hotel_option_id' => $tourBooking->selected_hotel_option_id,
                'selected_vehicle_option_id' => $tourBooking->selected_vehicle_option_id,
                'selected_options_snapshot' => $tourBooking->selected_options_snapshot,

                'selected_hotel_option' => $tourBooking->selectedHotelOption
                    ? [
                        'id' => $tourBooking->selectedHotelOption->id,
                        'uuid' => $tourBooking->selectedHotelOption->uuid,
                        'title' => $tourBooking->selectedHotelOption->title,
                        'type' => $tourBooking->selectedHotelOption->type,
                        'subtitle' => $tourBooking->selectedHotelOption->subtitle,
                        'description' => $tourBooking->selectedHotelOption->description,
                        'star_rating' => $tourBooking->selectedHotelOption->star_rating,
                        'price_type' => $tourBooking->selectedHotelOption->price_type,
                        'extra_price' => $tourBooking->selectedHotelOption->extra_price,
                        'currency' => $tourBooking->selectedHotelOption->currency,
                    ]
                    : null,

                'selected_vehicle_option' => $tourBooking->selectedVehicleOption
                    ? [
                        'id' => $tourBooking->selectedVehicleOption->id,
                        'uuid' => $tourBooking->selectedVehicleOption->uuid,
                        'title' => $tourBooking->selectedVehicleOption->title,
                        'type' => $tourBooking->selectedVehicleOption->type,
                        'subtitle' => $tourBooking->selectedVehicleOption->subtitle,
                        'description' => $tourBooking->selectedVehicleOption->description,
                        'capacity' => $tourBooking->selectedVehicleOption->capacity,
                        'price_type' => $tourBooking->selectedVehicleOption->price_type,
                        'extra_price' => $tourBooking->selectedVehicleOption->extra_price,
                        'currency' => $tourBooking->selectedVehicleOption->currency,
                    ]
                    : null,

                /*
                |--------------------------------------------------------------------------
                | Related Display Data
                |--------------------------------------------------------------------------
                */
                'tour_package' => $tourBooking->tourPackage
                    ? [
                        'id' => $tourBooking->tourPackage->id,
                        'uuid' => $tourBooking->tourPackage->uuid,
                        'title' => $tourBooking->tourPackage->title,
                    ]
                    : null,

                'offer' => $tourBooking->offer
                    ? [
                        'id' => $tourBooking->offer->id,
                        'uuid' => $tourBooking->offer->uuid,
                        'title' => $tourBooking->offer->title,
                        'promo_code' => $tourBooking->offer->promo_code,
                    ]
                    : null,

                /*
                |--------------------------------------------------------------------------
                | Invoice / Receipt Financial Documents
                |--------------------------------------------------------------------------
                */
                'financial_documents' => $tourBooking->financialDocuments
                    ->sortByDesc('created_at')
                    ->values()
                    ->map(fn ($document) => [
                        'id' => $document->id,
                        'uuid' => $document->uuid,
                        'document_type' => $document->document_type,
                        'status' => $document->status,
                        'document_number' => $document->document_number,
                        'issue_date' => optional($document->issue_date)->format('Y-m-d'),
                        'final_amount' => $document->final_amount,
                        'paid_amount' => $document->paid_amount,
                        'balance_amount' => $document->balance_amount,
                        'currency' => $document->currency,
                        'customer_visible' => $document->customer_visible,

                        /*
                        |--------------------------------------------------------------------------
                        | Important File Existence Check
                        |--------------------------------------------------------------------------
                        | Do not show the Download button unless the actual PDF exists.
                        | The database path alone is not enough. Apparently files need to
                        | physically exist now. Revolutionary.
                        */
                        'has_file' => ! empty($document->generated_file_path)
                            && Storage::disk('local')->exists($document->generated_file_path),

                        'download_url' => route('admin.booking-financial-documents.download', $document),
                        'delete_url' => route('admin.booking-financial-documents.destroy', $document),
                    ])
                    ->all(),
            ],

            'roomPreferences' => TourBooking::roomPreferences(),
            'paymentStatuses' => TourBooking::paymentStatuses(),
            'bookingStatuses' => TourBooking::bookingStatuses(),
            'tourPackages' => $this->tourPackageOptions(),
            'offers' => $this->offerOptions(),
        ]);
    }

    public function update(UpdateTourBookingRequest $request, TourBooking $tourBooking): RedirectResponse
    {
        abort_unless($request->user()->can('edit tour bookings'), 403);

        $validated = $request->validated();

        if (
            $validated['booking_status'] === TourBooking::STATUS_CONFIRMED
            && ! $tourBooking->confirmed_at
        ) {
            $validated['confirmed_at'] = now();
        }

        if (
            $validated['booking_status'] === TourBooking::STATUS_CANCELLED
            && ! $tourBooking->cancelled_at
        ) {
            $validated['cancelled_at'] = now();
        }

        if ($validated['booking_status'] !== TourBooking::STATUS_CONFIRMED) {
            $validated['confirmed_at'] = $tourBooking->confirmed_at;
        }

        if ($validated['booking_status'] !== TourBooking::STATUS_CANCELLED) {
            $validated['cancelled_at'] = $tourBooking->cancelled_at;
        }

        $validated['children'] = $validated['children'] ?? 0;
        $validated['updated_by'] = $request->user()->id;

        $tourBooking->update($validated);

        return redirect()
            ->route('admin.tour-bookings.index')
            ->with('success', 'Tour booking updated successfully.');
    }

    public function destroy(Request $request, TourBooking $tourBooking): RedirectResponse
    {
        abort_unless($request->user()->can('delete tour bookings'), 403);

        $tourBooking->delete();

        return redirect()
            ->route('admin.tour-bookings.index')
            ->with('success', 'Tour booking deleted successfully.');
    }

    private function tourPackageOptions()
    {
        return TourPackage::query()
            ->select('id', 'uuid', 'title')
            ->orderBy('title')
            ->get();
    }

    private function offerOptions()
    {
        return Offer::query()
            ->select('id', 'uuid', 'title', 'promo_code')
            ->orderBy('title')
            ->get();
    }
}
