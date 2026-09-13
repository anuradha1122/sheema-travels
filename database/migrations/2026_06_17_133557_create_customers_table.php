<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('customers', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();

            $table->string('name')->nullable();
            $table->string('email')->nullable()->index();
            $table->string('phone')->nullable()->index();
            $table->string('country')->nullable()->index();

            $table->string('source')->nullable();
            $table->string('status')->default('active')->index();

            $table->unsignedInteger('total_touchpoints')->default(0);
            $table->boolean('is_repeat_customer')->default(false)->index();
            $table->timestamp('last_activity_at')->nullable()->index();

            $table->text('admin_note')->nullable();

            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('updated_by')->nullable()->constrained('users')->nullOnDelete();

            $table->timestamps();
            $table->softDeletes();

            $table->index(['email', 'phone']);
            $table->index(['status', 'is_repeat_customer']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('customers');
    }
};
