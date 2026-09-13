<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreBookingPlanRequest;
use App\Http\Requests\Admin\UpdateBookingPlanRequest;
use App\Models\BookingPlan;
use App\Models\TourBooking;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Inertia\Inertia;
use Inertia\Response;

class BookingPlanController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->can('view booking plans'), 403);

        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:255'],
            'status' => ['nullable', 'string', 'max:50'],
            'assigned_user_id' => ['nullable', 'integer', 'exists:users,id'],
        ]);

        $plans = BookingPlan::query()
            ->with([
                'tourBooking',
                'tourBooking.tourPackage:id,uuid,title,slug,duration_days,duration_nights,starting_price,currency',
                'tourBooking.selectedHotelOption:id,uuid,title,type,subtitle,star_rating,price_type,extra_price,currency',
                'tourBooking.selectedVehicleOption:id,uuid,title,type,subtitle,capacity,price_type,extra_price,currency',
                'assignedUser:id,name,email',
            ])
            ->when($filters['search'] ?? null, function ($query, string $search) {
                $query->where(function ($query) use ($search) {
                    $query
                        ->where('pickup_location', 'like', "%{$search}%")
                        ->orWhere('dropoff_location', 'like', "%{$search}%")
                        ->orWhereHas('tourBooking', function ($bookingQuery) use ($search) {
                            $this->applyTourBookingSearch($bookingQuery, $search);
                        })
                        ->orWhereHas('tourBooking.tourPackage', function ($packageQuery) use ($search) {
                            $packageQuery->where('title', 'like', "%{$search}%");
                        });
                });
            })
            ->when($filters['status'] ?? null, function ($query, string $status) {
                $query->where('status', $status);
            })
            ->when($filters['assigned_user_id'] ?? null, function ($query, int $assignedUserId) {
                $query->where('assigned_user_id', $assignedUserId);
            })
            ->latest()
            ->paginate(15)
            ->withQueryString()
            ->through(function (BookingPlan $plan) {
                return $this->formatBookingPlan($plan);
            });

        return Inertia::render('Admin/BookingPlans/Index', [
            'plans' => $plans,
            'filters' => $filters,
            'statuses' => BookingPlan::statuses(),
            'users' => $this->assignableUsers(),
        ]);
    }

    public function create(Request $request): Response
    {
        abort_unless($request->user()->can('create booking plans'), 403);

        return Inertia::render('Admin/BookingPlans/Create', [
            'bookings' => $this->availableBookings(),
            'users' => $this->assignableUsers(),
            'statuses' => BookingPlan::statuses(),
            'defaultChecklist' => $this->defaultChecklist(),
            'currencies' => $this->currencies(),
        ]);
    }

    public function store(StoreBookingPlanRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        $validated['created_by'] = $request->user()->id;
        $validated['updated_by'] = $request->user()->id;

        BookingPlan::create($validated);

        return redirect()
            ->route('admin.booking-plans.index')
            ->with('success', 'Booking plan created successfully.');
    }

    public function edit(Request $request, BookingPlan $bookingPlan): Response
    {
        abort_unless($request->user()->can('edit booking plans'), 403);

        $bookingPlan->load([
            'tourBooking',
            'tourBooking.tourPackage:id,uuid,title,slug,duration_days,duration_nights,starting_price,currency',
            'tourBooking.selectedHotelOption:id,uuid,title,type,subtitle,description,star_rating,price_type,extra_price,currency',
            'tourBooking.selectedVehicleOption:id,uuid,title,type,subtitle,description,capacity,price_type,extra_price,currency',
            'assignedUser:id,name,email',
        ]);

        return Inertia::render('Admin/BookingPlans/Edit', [
            'bookingPlan' => $this->formatBookingPlan($bookingPlan),
            'bookings' => $this->availableBookings($bookingPlan->tour_booking_id),
            'users' => $this->assignableUsers(),
            'statuses' => BookingPlan::statuses(),
            'defaultChecklist' => $this->defaultChecklist(),
            'currencies' => $this->currencies(),
        ]);
    }

    public function update(UpdateBookingPlanRequest $request, BookingPlan $bookingPlan): RedirectResponse
    {
        $validated = $request->validated();
        $validated['updated_by'] = $request->user()->id;

        $bookingPlan->update($validated);

        return redirect()
            ->route('admin.booking-plans.index')
            ->with('success', 'Booking plan updated successfully.');
    }

    public function destroy(Request $request, BookingPlan $bookingPlan): RedirectResponse
    {
        abort_unless($request->user()->can('delete booking plans'), 403);

        $bookingPlan->delete();

        return redirect()
            ->route('admin.booking-plans.index')
            ->with('success', 'Booking plan deleted successfully.');
    }

    private function availableBookings(?int $currentBookingId = null)
    {
        return TourBooking::query()
            ->with([
                'tourPackage:id,uuid,title,slug,duration_days,duration_nights,starting_price,currency',
                'selectedHotelOption:id,uuid,title,type,subtitle,description,star_rating,price_type,extra_price,currency',
                'selectedVehicleOption:id,uuid,title,type,subtitle,description,capacity,price_type,extra_price,currency',
            ])
            ->when($currentBookingId, function ($query) use ($currentBookingId) {
                $query->where(function ($query) use ($currentBookingId) {
                    $query
                        ->where('id', $currentBookingId)
                        ->orWhereDoesntHave('bookingPlan');
                });
            }, function ($query) {
                $query->whereDoesntHave('bookingPlan');
            })
            ->latest()
            ->get()
            ->map(function (TourBooking $booking) {
                return $this->formatTourBooking($booking);
            })
            ->values();
    }

    private function formatBookingPlan(BookingPlan $plan): array
    {
        return [
            'id' => $plan->id,
            'uuid' => $plan->uuid,
            'tour_booking_id' => $plan->tour_booking_id,
            'status' => $plan->status,

            'pickup_date' => optional($plan->pickup_date)->format('Y-m-d'),
            'pickup_time' => $plan->pickup_time
                ? substr((string) $plan->pickup_time, 0, 5)
                : null,
            'pickup_location' => $plan->pickup_location,
            'dropoff_location' => $plan->dropoff_location,

            'final_price' => $plan->final_price,
            'deposit_amount' => $plan->deposit_amount,
            'balance_amount' => $plan->balance_amount,
            'currency' => $plan->currency,

            'internal_itinerary_notes' => $plan->internal_itinerary_notes,
            'hotel_notes' => $plan->hotel_notes,
            'vehicle_notes' => $plan->vehicle_notes,
            'meal_notes' => $plan->meal_notes,
            'special_arrangement_notes' => $plan->special_arrangement_notes,

            'admin_checklist' => $plan->admin_checklist ?? [],

            'customer_visible_note' => $plan->customer_visible_note,
            'internal_admin_note' => $plan->internal_admin_note,

            'assigned_user_id' => $plan->assigned_user_id,
            'assigned_user' => $plan->assignedUser,

            'tour_booking' => $plan->tourBooking
                ? $this->formatTourBooking($plan->tourBooking)
                : null,

            'created_at' => optional($plan->created_at)->toDateTimeString(),
            'updated_at' => optional($plan->updated_at)->toDateTimeString(),
        ];
    }

    private function formatTourBooking(TourBooking $booking): array
    {
        return [
            'id' => $booking->id,
            'uuid' => $booking->uuid,

            'tour_package_id' => $booking->tour_package_id,
            'tour_package' => $booking->tourPackage,

            'customer_name' => $this->bookingValue($booking, [
                'customer_name',
                'name',
                'full_name',
                'guest_name',
                'contact_name',
            ]),

            'customer_email' => $this->bookingValue($booking, [
                'customer_email',
                'email',
                'guest_email',
                'contact_email',
            ]),

            'customer_phone' => $this->bookingValue($booking, [
                'customer_phone',
                'phone',
                'mobile',
                'phone_number',
                'contact_number',
                'contact_phone',
            ]),

            'customer_country' => $this->bookingValue($booking, [
                'customer_country',
                'country',
                'guest_country',
                'nationality',
            ]),

            'travel_date' => $this->bookingValue($booking, [
                'travel_date',
                'arrival_date',
                'start_date',
                'preferred_date',
            ]),

            'adults' => $this->bookingValue($booking, ['adults', 'adult_count'], 0),
            'children' => $this->bookingValue($booking, ['children', 'child_count'], 0),
            'message' => $this->bookingValue($booking, [
                'message',
                'special_requirements',
                'special_request',
                'notes',
            ]),

            'selected_hotel_option_id' => $booking->selected_hotel_option_id ?? null,
            'selected_vehicle_option_id' => $booking->selected_vehicle_option_id ?? null,
            'selected_options_snapshot' => $booking->selected_options_snapshot ?? null,

            'selected_hotel_option' => $booking->selectedHotelOption,
            'selected_vehicle_option' => $booking->selectedVehicleOption,
        ];
    }

    private function bookingValue(TourBooking $booking, array $columns, mixed $default = null): mixed
    {
        foreach ($columns as $column) {
            if (array_key_exists($column, $booking->getAttributes())) {
                return $booking->{$column};
            }
        }

        return $default;
    }

    private function applyTourBookingSearch($bookingQuery, string $search): void
    {
        $columns = [
            'customer_name',
            'name',
            'full_name',
            'guest_name',
            'contact_name',
            'customer_email',
            'email',
            'guest_email',
            'contact_email',
            'customer_phone',
            'phone',
            'mobile',
            'phone_number',
            'contact_number',
            'contact_phone',
            'customer_country',
            'country',
            'guest_country',
            'nationality',
        ];

        $availableColumns = array_values(array_filter($columns, function ($column) {
            return Schema::hasColumn('tour_bookings', $column);
        }));

        if (empty($availableColumns)) {
            return;
        }

        $bookingQuery->where(function ($query) use ($availableColumns, $search) {
            foreach ($availableColumns as $index => $column) {
                if ($index === 0) {
                    $query->where($column, 'like', "%{$search}%");
                } else {
                    $query->orWhere($column, 'like', "%{$search}%");
                }
            }
        });
    }

    private function assignableUsers()
    {
        return User::query()
            ->orderBy('name')
            ->get(['id', 'name', 'email']);
    }

    private function currencies(): array
    {
        return [
            'USD' => 'USD',
            'LKR' => 'LKR',
            'EUR' => 'EUR',
            'GBP' => 'GBP',
            'AUD' => 'AUD',
        ];
    }

    private function defaultChecklist(): array
    {
        return [
            ['label' => 'Confirm customer travel dates', 'checked' => false],
            ['label' => 'Confirm hotel comfort level', 'checked' => false],
            ['label' => 'Confirm vehicle preference', 'checked' => false],
            ['label' => 'Prepare internal itinerary', 'checked' => false],
            ['label' => 'Calculate final price', 'checked' => false],
            ['label' => 'Send quotation to customer', 'checked' => false],
            ['label' => 'Confirm deposit payment', 'checked' => false],
        ];
    }
}
