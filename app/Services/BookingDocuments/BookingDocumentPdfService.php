<?php

namespace App\Services\BookingDocuments;

use App\Models\BookingDocument;
use App\Models\SiteSetting;
use App\Models\TourBooking;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class BookingDocumentPdfService
{
    public function generate(BookingDocument $document): string
    {
        $document->loadMissing([
            'tourBooking.tourPackage',
            'bookingPlan',
            'bookingPayment',
            'issuedBy',
        ]);

        $fileName = $this->fileName($document);
        $relativePath = "booking-documents/generated/{$fileName}";

        $pdf = Pdf::loadView('pdf.booking-documents.document', [
            'document' => $document,
            'company' => $this->companyDetails(),
            'customer' => $this->customerDetails($document->tourBooking),
            'tourPackage' => $document->tourBooking?->tourPackage,
            'bookingPlan' => $document->bookingPlan,
            'bookingPayment' => $document->bookingPayment,
        ])->setPaper('a4');

        Storage::disk('public')->put($relativePath, $pdf->output());

        $document->forceFill([
            'generated_file_path' => $relativePath,
        ])->save();

        return $relativePath;
    }

    public function stream(BookingDocument $document)
    {
        $document->loadMissing([
            'tourBooking.tourPackage',
            'bookingPlan',
            'bookingPayment',
            'issuedBy',
        ]);

        return Pdf::loadView('pdf.booking-documents.document', [
            'document' => $document,
            'company' => $this->companyDetails(),
            'customer' => $this->customerDetails($document->tourBooking),
            'tourPackage' => $document->tourBooking?->tourPackage,
            'bookingPlan' => $document->bookingPlan,
            'bookingPayment' => $document->bookingPayment,
        ])->setPaper('a4')->stream($this->fileName($document));
    }

    public function fileName(BookingDocument $document): string
    {
        $number = $document->document_number ?: "document-{$document->id}";
        $title = Str::slug($document->title ?: $document->document_type ?: 'booking-document');

        return Str::slug($number)."-{$title}.pdf";
    }

    public function companyDetails(): array
    {
        $default = [
            'name' => config('app.name', 'Friendly Tours'),
            'email' => null,
            'phone' => null,
            'address' => null,
            'website' => null,
            'logo_url' => null,
        ];

        if (! class_exists(SiteSetting::class)) {
            return $default;
        }

        $settings = SiteSetting::query()->first();

        if (! $settings) {
            return $default;
        }

        return [
            'name' => $this->settingValue($settings, [
                'site_name',
                'company_name',
                'name',
            ], $default['name']),

            'email' => $this->settingValue($settings, [
                'email',
                'contact_email',
                'company_email',
            ]),

            'phone' => $this->settingValue($settings, [
                'phone',
                'contact_phone',
                'company_phone',
                'hotline',
            ]),

            'address' => $this->settingValue($settings, [
                'address',
                'company_address',
                'contact_address',
            ]),

            'website' => $this->settingValue($settings, [
                'website',
                'site_url',
                'url',
            ]),

            'logo_url' => $this->logoUrl($settings),
        ];
    }

    public function customerDetails(?TourBooking $booking): array
    {
        if (! $booking) {
            return [
                'name' => 'Unknown Customer',
                'email' => null,
                'phone' => null,
                'country' => null,
                'travel_date' => null,
                'adults' => 0,
                'children' => 0,
                'message' => null,
            ];
        }

        return [
            'name' => $this->bookingValue($booking, [
                'customer_name',
                'name',
                'full_name',
                'guest_name',
                'contact_name',
            ], 'Unknown Customer'),

            'email' => $this->bookingValue($booking, [
                'customer_email',
                'email',
                'guest_email',
                'contact_email',
            ]),

            'phone' => $this->bookingValue($booking, [
                'customer_phone',
                'phone',
                'mobile',
                'phone_number',
                'contact_number',
                'contact_phone',
            ]),

            'country' => $this->bookingValue($booking, [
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

            'adults' => $this->bookingValue($booking, [
                'adults',
                'adult_count',
            ], 0),

            'children' => $this->bookingValue($booking, [
                'children',
                'child_count',
            ], 0),

            'message' => $this->bookingValue($booking, [
                'message',
                'special_requirements',
                'special_request',
                'notes',
            ]),
        ];
    }

    private function settingValue($settings, array $columns, mixed $default = null): mixed
    {
        foreach ($columns as $column) {
            if (array_key_exists($column, $settings->getAttributes())) {
                return $settings->{$column};
            }
        }

        return $default;
    }

    private function logoUrl($settings): ?string
    {
        $columns = [
            'logo',
            'logo_path',
            'site_logo',
            'company_logo',
        ];

        foreach ($columns as $column) {
            if (
                array_key_exists($column, $settings->getAttributes())
                && ! empty($settings->{$column})
            ) {
                return Storage::disk('public')->url($settings->{$column});
            }
        }

        return null;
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
}
