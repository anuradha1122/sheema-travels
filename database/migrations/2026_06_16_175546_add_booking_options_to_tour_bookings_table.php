<?php

use App\Models\PackageBookingOption;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('tour_bookings', function (Blueprint $table) {
            $table->foreignIdFor(PackageBookingOption::class, 'selected_hotel_option_id')
                ->nullable()
                ->after('offer_id')
                ->constrained('package_booking_options')
                ->nullOnDelete();

            $table->foreignIdFor(PackageBookingOption::class, 'selected_vehicle_option_id')
                ->nullable()
                ->after('selected_hotel_option_id')
                ->constrained('package_booking_options')
                ->nullOnDelete();

            $table->json('selected_options_snapshot')
                ->nullable()
                ->after('selected_vehicle_option_id');
        });
    }

    public function down(): void
    {
        Schema::table('tour_bookings', function (Blueprint $table) {
            $table->dropConstrainedForeignId('selected_hotel_option_id');
            $table->dropConstrainedForeignId('selected_vehicle_option_id');
            $table->dropColumn('selected_options_snapshot');
        });
    }
};
