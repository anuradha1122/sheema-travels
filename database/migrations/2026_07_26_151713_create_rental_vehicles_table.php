<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('rental_vehicles', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();

            $table->string('name');
            $table->string('slug')->unique();

            $table->string('vehicle_type')->nullable();
            $table->text('short_description')->nullable();
            $table->longText('description')->nullable();

            $table->unsignedInteger('passenger_capacity')->nullable();
            $table->unsignedInteger('luggage_capacity')->nullable();

            $table->string('transmission')->nullable();
            $table->string('fuel_type')->nullable();
            $table->boolean('has_ac')->default(true);

            $table->string('image')->nullable();
            $table->json('gallery_images')->nullable();

            $table->decimal('base_price', 12, 2)->nullable();
            $table->string('currency', 10)->default('USD');

            $table->string('status')->default('active');
            $table->boolean('is_featured')->default(false);
            $table->unsignedInteger('sort_order')->default(0);

            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('updated_by')->nullable()->constrained('users')->nullOnDelete();

            $table->timestamps();
            $table->softDeletes();

            $table->index(['status', 'sort_order']);
            $table->index(['vehicle_type', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('rental_vehicles');
    }
};
