<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tour_packages', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();

            $table->foreignId('tour_category_id')
                ->nullable()
                ->constrained('tour_categories')
                ->nullOnDelete();

            $table->string('title');
            $table->string('slug')->unique();

            $table->text('short_description')->nullable();
            $table->longText('description')->nullable();

            $table->unsignedInteger('duration_days')->default(1);
            $table->unsignedInteger('duration_nights')->default(0);

            $table->decimal('starting_price', 12, 2)->nullable();
            $table->string('currency', 10)->default('USD');

            $table->string('cover_image')->nullable();
            $table->string('banner_image')->nullable();

            $table->string('tour_type')->nullable();
            $table->string('difficulty_level')->nullable();

            $table->string('pickup_location')->nullable();
            $table->string('dropoff_location')->nullable();

            $table->decimal('latitude', 10, 7)->nullable();
            $table->decimal('longitude', 10, 7)->nullable();

            $table->boolean('is_featured')->default(false);
            $table->boolean('is_popular')->default(false);

            $table->string('status')->default('active');
            $table->unsignedInteger('sort_order')->default(0);

            $table->string('meta_title')->nullable();
            $table->text('meta_description')->nullable();

            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('updated_by')->nullable()->constrained('users')->nullOnDelete();

            $table->timestamps();
            $table->softDeletes();

            $table->index(['status', 'is_featured', 'is_popular']);
            $table->index(['tour_category_id', 'status']);
            $table->index(['sort_order', 'title']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tour_packages');
    }
};
