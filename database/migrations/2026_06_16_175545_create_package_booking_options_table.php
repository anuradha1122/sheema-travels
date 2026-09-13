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
        Schema::create('package_booking_options', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();

            $table->foreignIdFor(TourPackage::class)
                ->constrained()
                ->cascadeOnDelete();

            $table->string('type');
            $table->string('title');
            $table->string('subtitle')->nullable();
            $table->text('description')->nullable();

            $table->unsignedTinyInteger('star_rating')->nullable();
            $table->unsignedInteger('capacity')->nullable();

            $table->string('price_type')->default('included');
            $table->decimal('extra_price', 12, 2)->default(0);
            $table->string('currency', 10)->default('USD');

            $table->boolean('is_default')->default(false);
            $table->string('status')->default('active');
            $table->unsignedInteger('sort_order')->default(0);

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

            $table->index(['tour_package_id', 'type']);
            $table->index(['status', 'sort_order']);
            $table->index('is_default');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('package_booking_options');
    }
};
