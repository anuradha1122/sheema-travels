<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('package_itineraries', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();

            $table->foreignId('tour_package_id')
                ->constrained('tour_packages')
                ->cascadeOnDelete();

            $table->unsignedInteger('day_number');
            $table->string('title');
            $table->string('location_name')->nullable();

            $table->decimal('latitude', 10, 7)->nullable();
            $table->decimal('longitude', 10, 7)->nullable();

            $table->longText('description')->nullable();

            $table->json('activities')->nullable();
            $table->json('highlights')->nullable();

            $table->string('accommodation')->nullable();
            $table->string('meal_plan')->nullable();
            $table->string('travel_time')->nullable();
            $table->string('transport_mode')->nullable();

            $table->string('image')->nullable();

            $table->string('status')->default('active');
            $table->unsignedInteger('sort_order')->default(0);

            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('updated_by')->nullable()->constrained('users')->nullOnDelete();

            $table->timestamps();
            $table->softDeletes();

            $table->unique(
                ['tour_package_id', 'day_number', 'deleted_at'],
                'package_itinerary_day_unique'
            );

            $table->index(['tour_package_id', 'status']);
            $table->index(['tour_package_id', 'sort_order']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('package_itineraries');
    }
};
