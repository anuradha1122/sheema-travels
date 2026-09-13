<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Http\Requests\Public\LookupBookingStatusRequest;
use App\Models\BookingCommunication;
use App\Models\BookingDocument;
use App\Models\BookingFinancialDocument;
use App\Models\BookingPayment;
use App\Models\BookingPlan;
use App\Models\TourBooking;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\URL;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class BookingStatusController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Public/BookingStatus/Index', [
            'statusResult' => null,
            'searched' => false,
        ]);
    }

    public function lookup(LookupBookingStatusRequest $request): Response
    {
        $validated = $request->validated();

        $booking = $this->findBookingByReference($validated['booking_reference']);

        if (! $booking || ! $this->contactMatchesBooking($booking, $validated['contact'])) {
            return Inertia::render('Public/BookingStatus/Index', [
                'statusResult' => null,
                'searched' => true,
                'lookup' => [
                    'booking_reference' => $validated['booking_reference'],
                    'contact' => $validated['contact'],
                ],
                'errorMessage' => 'We could not find a matching booking. Please check your reference and contact details.',
            ]);
        }

        return Inertia::render('Public/BookingStatus/Index', [
            'statusResult' => $this->formatStatusResult($booking),
            'searched' => true,
            'lookup' => [
                'booking_reference' => $validated['booking_reference'],
                'contact' => $validated['contact'],
            ],
            'errorMessage' => null,
        ]);
    }

    public function downloadDocument(Request $request, string $bookingUuid, string $documentUuid): StreamedResponse
    {
        abort_unless($request->hasValidSignature(), 403);

        $booking = TourBooking::query()
            ->where('uuid', $bookingUuid)
            ->firstOrFail();

        $document = BookingDocument::query()
            ->where('uuid', $documentUuid)
            ->where('tour_booking_id', $booking->id)
            ->firstOrFail();

        abort_unless($this->documentIsCustomerVisible($document), 403);

        abort_if(
            empty($document->generated_file_path)
            || ! Storage::disk('public')->exists($document->generated_file_path),
            404,
            'Document file not found.'
        );

        $fileName = $document->document_number
            ? $document->document_number . '.' . pathinfo($document->generated_file_path, PATHINFO_EXTENSION)
            : basename($document->generated_file_path);

        return Storage::disk('public')->download(
            $document->generated_file_path,
            $fileName
        );
    }

    private function findBookingByReference(string $reference): ?TourBooking
    {
        $reference = trim($reference);

        return TourBooking::query()
            ->with([
                'tourPackage:id,uuid,title,slug,duration_days,duration_nights,starting_price,currency',
            ])
            ->where('uuid', $reference)
            ->orWhereHas('bookingDocuments', function ($query) use ($reference) {
                $query->where('document_number', $reference);
            })
            ->first();
    }

    private function formatStatusResult(TourBooking $booking): array
    {
        $booking->loadMissing([
            'tourPackage:id,uuid,title,slug,duration_days,duration_nights,starting_price,currency',
        ]);

        $latestPlan = BookingPlan::query()
            ->where('tour_booking_id', $booking->id)
            ->latest()
            ->first();

        $payments = BookingPayment::query()
            ->where('tour_booking_id', $booking->id)
            ->latest()
            ->get();

        $paidAmount = $payments
            ->filter(fn (BookingPayment $payment) => in_array($payment->status, [
                'paid',
                'completed',
                'confirmed',
                'success',
                'successful',
                'verified',
            ], true))
            ->sum(fn (BookingPayment $payment) => (float) $payment->amount);

        $finalPrice = $latestPlan ? (float) $latestPlan->final_price : 0;

        $balanceAmount = $latestPlan
            ? (float) $latestPlan->balance_amount
            : max($finalPrice - $paidAmount, 0);

        return [
            'booking' => [
                'uuid' => $booking->uuid,

                'customer_name' => $this->bookingValue($booking, [
                    'customer_name',
                    'name',
                    'full_name',
                    'guest_name',
                    'contact_name',
                ], 'Customer'),

                'package_title' => $booking->tourPackage?->title ?? 'Tour Package',

                'travel_start_date' => $this->formatDate($this->bookingValue($booking, [
                    'travel_start_date',
                    'travel_date',
                    'arrival_date',
                    'start_date',
                    'preferred_date',
                ])),

                'travel_end_date' => $this->formatDate($this->bookingValue($booking, [
                    'travel_end_date',
                    'departure_date',
                    'end_date',
                ])),

                'adults' => $this->bookingValue($booking, ['adults', 'adult_count'], 0),
                'children' => $this->bookingValue($booking, ['children', 'child_count'], 0),

                'booking_status' => $this->bookingValue($booking, [
                    'booking_status',
                    'status',
                ], 'pending'),

                'payment_status' => $this->bookingValue($booking, [
                    'payment_status',
                ], $this->resolvePaymentStatus($payments)),
            ],

            'price_summary' => [
                'currency' => $latestPlan?->currency
                    ?? $payments->first()?->currency
                    ?? $booking->tourPackage?->currency
                    ?? 'USD',

                'final_price' => $this->money($finalPrice),
                'deposit_amount' => $this->money($latestPlan ? (float) $latestPlan->deposit_amount : 0),
                'paid_amount' => $this->money($paidAmount),
                'balance_amount' => $this->money($balanceAmount),
                'plan_status' => $latestPlan?->status,
            ],

            'documents' => $this->customerVisibleDocuments($booking),

            'financial_documents' => $this->customerVisibleFinancialDocuments($booking),

            'communications' => $this->customerVisibleCommunications($booking),
        ];
    }

    private function customerVisibleDocuments(TourBooking $booking): array
    {
        return BookingDocument::query()
            ->where('tour_booking_id', $booking->id)
            ->whereIn('status', ['issued', 'sent'])
            ->when(Schema::hasColumn('booking_documents', 'customer_visible'), function ($query) {
                $query->where('customer_visible', true);
            })
            ->latest()
            ->get()
            ->filter(fn (BookingDocument $document) => $this->documentIsCustomerVisible($document))
            ->map(fn (BookingDocument $document) => [
                'uuid' => $document->uuid,
                'title' => $document->title,
                'document_type' => $document->document_type,
                'document_number' => $document->document_number,
                'status' => $document->status,
                'issue_date' => $this->formatDate($document->issue_date),
                'valid_until' => $this->formatDate($document->valid_until),
                'customer_visible_note' => $document->customer_visible_note,
                'download_url' => URL::temporarySignedRoute(
                    'public.booking-status.documents.download',
                    now()->addMinutes(30),
                    [
                        'bookingUuid' => $booking->uuid,
                        'documentUuid' => $document->uuid,
                    ]
                ),
            ])
            ->values()
            ->all();
    }

    private function customerVisibleFinancialDocuments(TourBooking $booking): array
    {
        if (! Schema::hasTable('booking_financial_documents')) {
            return [];
        }

        return BookingFinancialDocument::query()
            ->where('tour_booking_id', $booking->id)
            ->where('customer_visible', true)
            ->whereIn('status', [
                BookingFinancialDocument::STATUS_GENERATED,
                BookingFinancialDocument::STATUS_SENT,
            ])
            ->latest()
            ->get()
            ->filter(fn (BookingFinancialDocument $document) => ! empty($document->generated_file_path))
            ->map(fn (BookingFinancialDocument $document) => [
                'uuid' => $document->uuid,
                'document_type' => $document->document_type,
                'document_number' => $document->document_number,
                'status' => $document->status,
                'issue_date' => $this->formatDate($document->issue_date),
                'final_amount' => $this->money($document->final_amount),
                'paid_amount' => $this->money($document->paid_amount),
                'balance_amount' => $this->money($document->balance_amount),
                'currency' => $document->currency ?: 'USD',
                'customer_visible_note' => $document->customer_visible_note,
                'download_url' => URL::temporarySignedRoute(
                    'public.booking-financial-documents.download',
                    now()->addMinutes(30),
                    $document
                ),
            ])
            ->values()
            ->all();
    }

    private function customerVisibleCommunications(TourBooking $booking): array
    {
        return BookingCommunication::query()
            ->where('tour_booking_id', $booking->id)
            ->when(Schema::hasColumn('booking_communications', 'customer_visible'), function ($query) {
                $query->where('customer_visible', true);
            })
            ->whereIn('status', ['sent', 'completed'])
            ->whereIn('direction', ['outgoing', 'system'])
            ->latest('communication_date')
            ->limit(10)
            ->get()
            ->map(fn (BookingCommunication $communication) => [
                'uuid' => $communication->uuid,
                'type' => $communication->communication_type,
                'subject' => $communication->subject,
                'message' => $communication->message,
                'status' => $communication->status,
                'date' => $this->formatDateTime(
                    $communication->communication_date ?: $communication->created_at
                ),
            ])
            ->values()
            ->all();
    }

    private function documentIsCustomerVisible(BookingDocument $document): bool
    {
        if (! in_array($document->status, ['issued', 'sent'], true)) {
            return false;
        }

        if (
            Schema::hasColumn('booking_documents', 'customer_visible')
            && ! (bool) $document->customer_visible
        ) {
            return false;
        }

        return ! empty($document->generated_file_path);
    }

    private function contactMatchesBooking(TourBooking $booking, string $contact): bool
    {
        $contact = trim($contact);
        $normalizedContact = $this->normalizeContact($contact);

        $possibleValues = [
            $this->bookingValue($booking, [
                'customer_email',
                'email',
                'guest_email',
                'contact_email',
            ]),

            $this->bookingValue($booking, [
                'customer_phone',
                'phone',
                'mobile',
                'phone_number',
                'contact_number',
                'contact_phone',
            ]),
        ];

        foreach ($possibleValues as $value) {
            if (empty($value)) {
                continue;
            }

            if (strtolower(trim((string) $value)) === strtolower($contact)) {
                return true;
            }

            if ($this->normalizeContact((string) $value) === $normalizedContact) {
                return true;
            }
        }

        return false;
    }

    private function resolvePaymentStatus($payments): string
    {
        if ($payments->isEmpty()) {
            return 'unpaid';
        }

        if ($payments->contains(fn (BookingPayment $payment) => in_array($payment->status, [
            'paid',
            'completed',
            'confirmed',
            'success',
            'successful',
            'verified',
        ], true))) {
            return 'paid';
        }

        if ($payments->contains(fn (BookingPayment $payment) => in_array($payment->status, [
            'pending',
            'processing',
        ], true))) {
            return 'pending';
        }

        return $payments->first()?->status ?? 'unpaid';
    }

    private function bookingValue(TourBooking $booking, array $columns, mixed $default = null): mixed
    {
        foreach ($columns as $column) {
            if (
                Schema::hasColumn('tour_bookings', $column)
                && array_key_exists($column, $booking->getAttributes())
            ) {
                return $booking->{$column};
            }
        }

        return $default;
    }

    private function normalizeContact(string $value): string
    {
        return preg_replace('/[^0-9a-zA-Z@.]/', '', strtolower($value));
    }

    private function money(float|int|string|null $value): string
    {
        return number_format((float) ($value ?? 0), 2);
    }

    private function formatDate(mixed $value): ?string
    {
        if (empty($value)) {
            return null;
        }

        try {
            return \Carbon\Carbon::parse($value)->format('Y-m-d');
        } catch (\Throwable) {
            return null;
        }
    }

    private function formatDateTime(mixed $value): ?string
    {
        if (empty($value)) {
            return null;
        }

        try {
            return \Carbon\Carbon::parse($value)->format('Y-m-d H:i');
        } catch (\Throwable) {
            return null;
        }
    }
}
