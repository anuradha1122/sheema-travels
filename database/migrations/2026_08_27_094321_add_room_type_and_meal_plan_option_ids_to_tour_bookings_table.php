<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('tour_bookings', function (Blueprint $table) {
            $table
                ->foreignId('selected_room_type_option_id')
                ->nullable()
                ->after('selected_hotel_option_id')
                ->constrained('package_booking_options')
                ->nullOnDelete();

            $table
                ->foreignId('selected_meal_plan_option_id')
                ->nullable()
                ->after('selected_room_type_option_id')
                ->constrained('package_booking_options')
                ->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::table('tour_bookings', function (Blueprint $table) {
            $table->dropConstrainedForeignId(
                'selected_meal_plan_option_id'
            );

            $table->dropConstrainedForeignId(
                'selected_room_type_option_id'
            );
        });
    }
};
