<?php

use App\Models\BookingPlan;
use App\Models\TourBooking;
use App\Models\User;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('booking_payments', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();

            $table->foreignIdFor(TourBooking::class)
                ->constrained()
                ->cascadeOnDelete();

            $table->foreignIdFor(BookingPlan::class)
                ->nullable()
                ->constrained()
                ->nullOnDelete();

            $table->string('payment_type')->index();
            $table->string('status')->default('pending')->index();

            $table->decimal('amount', 12, 2);
            $table->string('currency', 10)->default('USD');

            $table->date('payment_date')->nullable();
            $table->string('payment_method')->nullable()->index();
            $table->string('transaction_reference')->nullable();

            $table->string('payment_proof_path')->nullable();

            $table->longText('admin_verification_note')->nullable();
            $table->longText('internal_note')->nullable();

            $table->foreignId('verified_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            $table->timestamp('verified_at')->nullable();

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

            $table->index(['tour_booking_id', 'status']);
            $table->index(['booking_plan_id', 'status']);
            $table->index(['payment_type', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('booking_payments');
    }
};
