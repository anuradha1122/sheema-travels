<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('rental_quote_requests', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();

            $table->string('quote_reference')->unique();

            $table->foreignId('rental_vehicle_id')
                ->nullable()
                ->constrained('rental_vehicles')
                ->nullOnDelete();

            $table->string('service_type')->default('rental_service');

            $table->string('pickup_location');
            $table->string('dropoff_location');
            $table->date('pickup_date');
            $table->time('pickup_time');

            $table->date('dropoff_date')->nullable();
            $table->time('dropoff_time')->nullable();

            $table->string('customer_name');
            $table->string('customer_email')->nullable();
            $table->string('country_code', 20)->nullable();
            $table->string('customer_phone');

            $table->text('special_request')->nullable();

            $table->string('status')->default('new');
            $table->text('admin_note')->nullable();

            $table->timestamp('contacted_at')->nullable();
            $table->timestamp('quoted_at')->nullable();
            $table->timestamp('confirmed_at')->nullable();
            $table->timestamp('cancelled_at')->nullable();

            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('updated_by')->nullable()->constrained('users')->nullOnDelete();

            $table->timestamps();
            $table->softDeletes();

            $table->index(['status', 'created_at']);
            $table->index(['pickup_date', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('rental_quote_requests');
    }
};
