<?php

use App\Models\BookingDocument;
use App\Models\BookingPayment;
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
        Schema::create('booking_communications', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();

            $table->foreignIdFor(TourBooking::class)
                ->constrained()
                ->cascadeOnDelete();

            $table->foreignIdFor(BookingPlan::class)
                ->nullable()
                ->constrained()
                ->nullOnDelete();

            $table->foreignIdFor(BookingPayment::class)
                ->nullable()
                ->constrained()
                ->nullOnDelete();

            $table->foreignIdFor(BookingDocument::class)
                ->nullable()
                ->constrained()
                ->nullOnDelete();

            $table->string('communication_type')->index();
            $table->string('direction')->index();
            $table->string('status')->default('draft')->index();

            $table->string('subject')->nullable();
            $table->longText('message')->nullable();

            $table->dateTime('communication_date')->nullable();
            $table->date('next_follow_up_date')->nullable();

            $table->string('attachment_path')->nullable();

            $table->longText('customer_response_summary')->nullable();
            $table->longText('internal_admin_note')->nullable();

            $table->foreignId('handled_by')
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

            $table->index(['tour_booking_id', 'status']);
            $table->index(['booking_plan_id', 'status']);
            $table->index(['booking_payment_id', 'status']);
            $table->index(['booking_document_id', 'status']);
            $table->index(['communication_type', 'direction', 'status']);
            $table->index(['handled_by', 'status']);
            $table->index('next_follow_up_date');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('booking_communications');
    }
};
