<?php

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
        Schema::create('booking_documents', function (Blueprint $table) {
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

            $table->string('document_type')->index();
            $table->string('status')->default('draft')->index();

            $table->string('title');
            $table->string('document_number')->nullable()->unique();

            $table->date('issue_date')->nullable();
            $table->date('valid_from')->nullable();
            $table->date('valid_until')->nullable();

            $table->longText('document_content')->nullable();
            $table->longText('customer_visible_note')->nullable();
            $table->longText('internal_admin_note')->nullable();

            $table->string('generated_file_path')->nullable();

            $table->timestamp('sent_at')->nullable();

            $table->foreignId('issued_by')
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
            $table->index(['document_type', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('booking_documents');
    }
};
