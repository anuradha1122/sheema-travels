<?php

namespace App\Services\BookingEmails;

use App\Models\BookingDocument;
use App\Models\BookingPayment;
use App\Models\BookingPlan;
use App\Models\SiteSetting;
use App\Models\TourBooking;
use Illuminate\Support\Facades\Schema;

class BookingTemplateVariableService
{
    public function variables(
        TourBooking $tourBooking,
        ?BookingDocument $bookingDocument = null,
        ?BookingPlan $bookingPlan = null,
        ?BookingPayment $bookingPayment = null,
    ): array {
        $tourBooking->loadMissing([
            'tourPackage',
            'bookingPlan',
            'bookingPayments',
        ]);

        $bookingPlan = $bookingPlan ?: $tourBooking->bookingPlan;
        $bookingPayment = $bookingPayment ?: $tourBooking->bookingPayments?->sortByDesc('created_at')->first();

        $siteSetting = $this->siteSettings();

        return [
            /*
            |--------------------------------------------------------------------------
            | Booking References / Customer Links
            |--------------------------------------------------------------------------
            */

            'booking_uuid' => $tourBooking->uuid,

            'booking_status_url' => route('public.booking-status.index'),

            'feedback_url' => route('public.customer-feedback.create', [
                'booking' => $tourBooking->uuid,
            ]),

            /*
            |--------------------------------------------------------------------------
            | Customer
            |--------------------------------------------------------------------------
            */

            'customer_name' => $this->bookingValue($tourBooking, [
                'customer_name',
                'name',
                'full_name',
                'guest_name',
                'contact_name',
            ], 'Customer'),

            'customer_email' => $this->bookingValue($tourBooking, [
                'customer_email',
                'email',
                'guest_email',
                'contact_email',
            ], ''),

            'customer_phone' => $this->bookingValue($tourBooking, [
                'customer_phone',
                'phone',
                'mobile',
                'phone_number',
                'contact_number',
                'contact_phone',
            ], ''),

            /*
            |--------------------------------------------------------------------------
            | Package / Travel
            |--------------------------------------------------------------------------
            */

            'package_title' => $tourBooking->tourPackage?->title ?? '',

            'travel_start_date' => $this->bookingValue($tourBooking, [
                'travel_start_date',
                'travel_date',
                'arrival_date',
                'start_date',
                'preferred_date',
            ], ''),

            'travel_end_date' => $this->bookingValue($tourBooking, [
                'travel_end_date',
                'departure_date',
                'end_date',
            ], ''),

            'adults' => $this->bookingValue($tourBooking, [
                'adults',
                'adult_count',
            ], 0),

            'children' => $this->bookingValue($tourBooking, [
                'children',
                'child_count',
            ], 0),

            /*
            |--------------------------------------------------------------------------
            | Status
            |--------------------------------------------------------------------------
            */

            'booking_status' => $this->bookingValue($tourBooking, [
                'booking_status',
                'status',
            ], ''),

            'payment_status' => $this->bookingValue($tourBooking, [
                'payment_status',
            ], $bookingPayment?->status ?? ''),

            /*
            |--------------------------------------------------------------------------
            | Plan / Payment
            |--------------------------------------------------------------------------
            */

            'final_price' => $bookingPlan?->final_price ?? '',
            'deposit_amount' => $bookingPlan?->deposit_amount ?? '',
            'balance_amount' => $bookingPlan?->balance_amount ?? '',
            'currency' => $bookingPlan?->currency ?? $bookingPayment?->currency ?? 'USD',

            /*
            |--------------------------------------------------------------------------
            | Document
            |--------------------------------------------------------------------------
            */

            'document_title' => $bookingDocument?->title ?? '',
            'document_number' => $bookingDocument?->document_number ?? '',

            /*
            |--------------------------------------------------------------------------
            | Company
            |--------------------------------------------------------------------------
            */

            'company_name' => $siteSetting['company_name'] ?? config('app.name', 'Friendly Tours'),
            'company_email' => $siteSetting['company_email'] ?? '',
            'company_phone' => $siteSetting['company_phone'] ?? '',
            'company_whatsapp' => $siteSetting['company_whatsapp'] ?? '',
        ];
    }

    public function replace(string $content, array $variables): string
    {
        foreach ($variables as $key => $value) {
            $value = is_scalar($value) ? (string) $value : '';

            $content = str_replace('{{ ' . $key . ' }}', $value, $content);
            $content = str_replace('{{' . $key . '}}', $value, $content);
            $content = str_replace('{' . $key . '}', $value, $content);
        }

        return $content;
    }

    public function supportedVariables(): array
    {
        return [
            /*
            |--------------------------------------------------------------------------
            | Booking References / Links
            |--------------------------------------------------------------------------
            */

            'booking_uuid',
            'booking_status_url',
            'feedback_url',

            /*
            |--------------------------------------------------------------------------
            | Customer
            |--------------------------------------------------------------------------
            */

            'customer_name',
            'customer_email',
            'customer_phone',

            /*
            |--------------------------------------------------------------------------
            | Package / Travel
            |--------------------------------------------------------------------------
            */

            'package_title',
            'travel_start_date',
            'travel_end_date',
            'adults',
            'children',

            /*
            |--------------------------------------------------------------------------
            | Status
            |--------------------------------------------------------------------------
            */

            'booking_status',
            'payment_status',

            /*
            |--------------------------------------------------------------------------
            | Plan / Payment
            |--------------------------------------------------------------------------
            */

            'final_price',
            'deposit_amount',
            'balance_amount',
            'currency',

            /*
            |--------------------------------------------------------------------------
            | Document
            |--------------------------------------------------------------------------
            */

            'document_title',
            'document_number',

            /*
            |--------------------------------------------------------------------------
            | Company
            |--------------------------------------------------------------------------
            */

            'company_name',
            'company_email',
            'company_phone',
            'company_whatsapp',
        ];
    }

    private function siteSettings(): array
    {
        if (! class_exists(SiteSetting::class)) {
            return [];
        }

        try {
            $settings = SiteSetting::current();

            if (is_array($settings)) {
                return $settings;
            }

            if (is_object($settings) && method_exists($settings, 'toArray')) {
                return $settings->toArray();
            }
        } catch (\Throwable) {
            return [];
        }

        return [];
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
}
