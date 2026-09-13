<?php

use App\Models\Destination;
use App\Models\TourPackage;
use App\Models\User;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('media_galleries', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();

            $table->foreignIdFor(Destination::class)
                ->nullable()
                ->constrained()
                ->nullOnDelete();

            $table->foreignIdFor(TourPackage::class)
                ->nullable()
                ->constrained()
                ->nullOnDelete();

            $table->string('title');
            $table->string('slug')->unique();

            $table->string('caption')->nullable();
            $table->longText('description')->nullable();

            $table->string('category')->default('other');

            $table->string('image_path');
            $table->string('alt_text')->nullable();

            $table->string('status')->default('draft');
            $table->boolean('is_featured')->default(false);
            $table->unsignedInteger('sort_order')->default(0);

            $table->string('meta_title')->nullable();
            $table->text('meta_description')->nullable();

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

            $table->index(['status', 'category']);
            $table->index(['is_featured', 'sort_order']);
            $table->index('destination_id');
            $table->index('tour_package_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('media_galleries');
    }
};
