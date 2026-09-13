<?php

use App\Models\Offer;
use App\Models\TourPackage;
use App\Models\User;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tour_bookings', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();

            $table->foreignIdFor(TourPackage::class)
                ->constrained()
                ->cascadeOnDelete();

            $table->foreignIdFor(Offer::class)
                ->nullable()
                ->constrained()
                ->nullOnDelete();

            $table->string('customer_name');
            $table->string('email');
            $table->string('phone')->nullable();
            $table->string('country')->nullable();

            $table->date('travel_start_date')->nullable();
            $table->date('travel_end_date')->nullable();

            $table->unsignedInteger('adults')->default(1);
            $table->unsignedInteger('children')->default(0);

            $table->string('room_preference')->default('not sure');
            $table->string('pickup_location')->nullable();

            $table->longText('special_requirements')->nullable();

            $table->decimal('estimated_total', 12, 2)->nullable();

            $table->string('payment_status')->default('unpaid');
            $table->string('booking_status')->default('pending');

            $table->longText('admin_note')->nullable();

            $table->timestamp('confirmed_at')->nullable();
            $table->timestamp('cancelled_at')->nullable();

            $table->foreignIdFor(User::class, 'created_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            $table->foreignIdFor(User::class, 'updated_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            $table->timestamps();
            $table->softDeletes();

            $table->index(['booking_status', 'payment_status']);
            $table->index('tour_package_id');
            $table->index('offer_id');
            $table->index('travel_start_date');
            $table->index('email');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tour_bookings');
    }
};
