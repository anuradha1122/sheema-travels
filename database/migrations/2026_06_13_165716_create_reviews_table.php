<?php

use App\Models\Review;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('reviews', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();

            $table->foreignId('tour_package_id')
                ->nullable()
                ->constrained('tour_packages')
                ->nullOnDelete();

            $table->string('customer_name');
            $table->string('country')->nullable();
            $table->unsignedTinyInteger('rating')->default(5);
            $table->text('review_text');
            $table->string('image')->nullable();

            $table->enum('status', [
                Review::STATUS_ACTIVE,
                Review::STATUS_INACTIVE,
            ])->default(Review::STATUS_ACTIVE);

            $table->boolean('is_featured')->default(false);
            $table->unsignedInteger('sort_order')->default(0);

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

            $table->index(['status', 'is_featured']);
            $table->index(['tour_package_id', 'status']);
            $table->index(['sort_order', 'customer_name']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('reviews');
    }
};
