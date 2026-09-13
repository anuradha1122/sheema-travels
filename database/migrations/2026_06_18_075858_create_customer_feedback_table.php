<?php

use App\Models\TourBooking;
use App\Models\TourPackage;
use App\Models\User;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('customer_feedback', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();

            $table->foreignIdFor(TourBooking::class)
                ->nullable()
                ->constrained()
                ->nullOnDelete();

            $table->foreignIdFor(TourPackage::class)
                ->nullable()
                ->constrained()
                ->nullOnDelete();

            $table->string('customer_name');
            $table->string('customer_email')->nullable();
            $table->string('customer_phone')->nullable();
            $table->string('customer_country')->nullable();

            $table->unsignedTinyInteger('overall_rating');
            $table->unsignedTinyInteger('booking_process_rating')->nullable();
            $table->unsignedTinyInteger('transport_rating')->nullable();
            $table->unsignedTinyInteger('hotel_rating')->nullable();
            $table->unsignedTinyInteger('itinerary_rating')->nullable();
            $table->unsignedTinyInteger('communication_rating')->nullable();
            $table->unsignedTinyInteger('value_for_money_rating')->nullable();

            $table->longText('what_went_well')->nullable();
            $table->longText('what_can_improve')->nullable();
            $table->longText('public_review_text')->nullable();
            $table->longText('private_feedback')->nullable();

            $table->string('status')->default('new')->index();
            $table->boolean('is_public')->default(false)->index();

            $table->foreignId('converted_review_id')
                ->nullable()
                ->constrained('reviews')
                ->nullOnDelete();

            $table->timestamp('converted_at')->nullable();

            $table->foreignIdFor(User::class, 'reviewed_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            $table->timestamp('reviewed_at')->nullable();

            $table->longText('admin_note')->nullable();

            $table->timestamps();
            $table->softDeletes();

            $table->index(['tour_booking_id', 'status']);
            $table->index(['tour_package_id', 'status']);
            $table->index(['overall_rating', 'status']);
            $table->index(['is_public', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('customer_feedback');
    }
};
