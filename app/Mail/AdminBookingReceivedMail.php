<?php

namespace App\Mail;

use App\Models\TourBooking;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class AdminBookingReceivedMail extends Mailable
{
    use Queueable;
    use SerializesModels;

    public function __construct(
        public TourBooking $tourBooking
    ) {
        $this->tourBooking->loadMissing([
            'tourPackage:id,uuid,title,slug',
            'offer:id,uuid,title,promo_code,discount_type,discount_value',
            'selectedHotelOption',
            'selectedVehicleOption',
            'promoCode',
        ]);
    }

    public function envelope(): Envelope
    {
        $customerName = $this->tourBooking->customer_name ?: 'Customer';

        return new Envelope(
            subject: "New Tour Booking Request - {$customerName}",
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.admin-booking-received',
            with: [
                'booking' => $this->tourBooking,

                'packageTitle' => $this->tourBooking->tourPackage?->title
                    ?? 'Selected Tour Package',

                'hotelOption' => $this->tourBooking->selectedHotelOption,

                'vehicleOption' => $this->tourBooking->selectedVehicleOption,

                'adminUrl' => route(
                    'admin.tour-bookings.edit',
                    $this->tourBooking->uuid
                ),
            ],
        );
    }
}
