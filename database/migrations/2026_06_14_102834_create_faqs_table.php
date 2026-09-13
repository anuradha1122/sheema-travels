<?php

use App\Models\Faq;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('faqs', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();

            $table->string('question');
            $table->text('answer');
            $table->string('category')->nullable();

            $table->enum('status', [
                Faq::STATUS_ACTIVE,
                Faq::STATUS_INACTIVE,
            ])->default(Faq::STATUS_ACTIVE);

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
            $table->index(['category', 'status']);
            $table->index(['sort_order', 'question']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('faqs');
    }
};
