<?php

use App\Models\TourPackage;
use App\Models\User;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('promo_codes', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();

            $table->foreignIdFor(TourPackage::class)
                ->nullable()
                ->constrained()
                ->nullOnDelete();

            $table->string('code')->unique();
            $table->string('title');
            $table->text('description')->nullable();

            $table->enum('discount_type', [
                'percentage',
                'fixed',
            ])->default('percentage')->index();

            $table->decimal('discount_value', 12, 2)->default(0);
            $table->decimal('minimum_booking_amount', 12, 2)->nullable();
            $table->decimal('maximum_discount_amount', 12, 2)->nullable();

            $table->unsignedInteger('usage_limit')->nullable();
            $table->unsignedInteger('used_count')->default(0);

            $table->date('valid_from')->nullable()->index();
            $table->date('valid_until')->nullable()->index();

            $table->string('restricted_customer_email')->nullable()->index();

            $table->enum('status', [
                'active',
                'inactive',
                'expired',
            ])->default('active')->index();

            $table->text('admin_note')->nullable();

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

            $table->index(['status', 'valid_from', 'valid_until']);
            $table->index(['tour_package_id', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('promo_codes');
    }
};
