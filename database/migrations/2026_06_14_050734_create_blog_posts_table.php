<?php

use App\Models\BlogPost;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('blog_posts', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();

            $table->foreignId('tour_package_id')
                ->nullable()
                ->constrained('tour_packages')
                ->nullOnDelete();

            $table->string('title');
            $table->string('slug')->unique();
            $table->text('excerpt')->nullable();
            $table->longText('content');
            $table->string('featured_image')->nullable();

            $table->string('category')->nullable();
            $table->string('tags')->nullable();

            $table->string('author_name')->nullable();

            $table->enum('status', [
                BlogPost::STATUS_DRAFT,
                BlogPost::STATUS_PUBLISHED,
                BlogPost::STATUS_ARCHIVED,
            ])->default(BlogPost::STATUS_DRAFT);

            $table->boolean('is_featured')->default(false);
            $table->timestamp('published_at')->nullable();
            $table->unsignedInteger('sort_order')->default(0);

            $table->string('meta_title')->nullable();
            $table->text('meta_description')->nullable();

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
            $table->index(['status', 'published_at']);
            $table->index(['tour_package_id', 'status']);
            $table->index(['sort_order', 'title']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('blog_posts');
    }
};
