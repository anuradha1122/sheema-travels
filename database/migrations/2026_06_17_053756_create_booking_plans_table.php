<?php

use App\Models\TourBooking;
use App\Models\User;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('booking_plans', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();

            $table->foreignIdFor(TourBooking::class)
                ->unique()
                ->constrained()
                ->cascadeOnDelete();

            $table->string('status')->default('draft')->index();

            $table->date('pickup_date')->nullable();
            $table->time('pickup_time')->nullable();
            $table->string('pickup_location')->nullable();
            $table->string('dropoff_location')->nullable();

            $table->decimal('final_price', 12, 2)->nullable();
            $table->decimal('deposit_amount', 12, 2)->nullable();
            $table->decimal('balance_amount', 12, 2)->nullable();
            $table->string('currency', 10)->default('USD');

            $table->longText('internal_itinerary_notes')->nullable();
            $table->longText('hotel_notes')->nullable();
            $table->longText('vehicle_notes')->nullable();
            $table->longText('meal_notes')->nullable();
            $table->longText('special_arrangement_notes')->nullable();

            $table->json('admin_checklist')->nullable();

            $table->longText('customer_visible_note')->nullable();
            $table->longText('internal_admin_note')->nullable();

            $table->foreignId('assigned_user_id')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            $table->foreignId('created_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            $table->foreignId('updated_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            $table->timestamps();
            $table->softDeletes();

            $table->index(['status', 'pickup_date']);
            $table->index(['assigned_user_id', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('booking_plans');
    }
};
