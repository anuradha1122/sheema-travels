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
        Schema::create('booking_financial_documents', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();

            $table->foreignIdFor(TourBooking::class)
                ->constrained()
                ->cascadeOnDelete();

            $table->foreignId('booking_payment_id')
                ->nullable()
                ->constrained('booking_payments')
                ->nullOnDelete();

            $table->enum('document_type', [
                'invoice',
                'receipt',
            ])->index();

            $table->enum('status', [
                'draft',
                'generated',
                'sent',
                'cancelled',
            ])->default('generated')->index();

            $table->string('document_number')->unique();

            $table->date('issue_date')->nullable();
            $table->date('due_date')->nullable();

            $table->string('customer_name')->nullable();
            $table->string('customer_email')->nullable();
            $table->string('customer_phone')->nullable();

            $table->string('currency', 10)->default('USD');

            $table->decimal('original_amount', 12, 2)->default(0);
            $table->decimal('discount_amount', 12, 2)->default(0);
            $table->decimal('final_amount', 12, 2)->default(0);
            $table->decimal('paid_amount', 12, 2)->default(0);
            $table->decimal('balance_amount', 12, 2)->default(0);

            $table->string('promo_code')->nullable();

            $table->string('generated_file_path')->nullable();
            $table->boolean('customer_visible')->default(true)->index();

            $table->text('customer_visible_note')->nullable();
            $table->text('admin_note')->nullable();

            $table->timestamp('generated_at')->nullable();
            $table->timestamp('sent_at')->nullable();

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

            $table->index(['tour_booking_id', 'document_type']);
            $table->index(['document_type', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('booking_financial_documents');
    }
};
