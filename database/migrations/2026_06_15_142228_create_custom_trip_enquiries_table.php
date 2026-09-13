<?php

use App\Models\User;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('custom_trip_enquiries', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();

            $table->string('customer_name');
            $table->string('email');
            $table->string('phone')->nullable();
            $table->string('country')->nullable();

            $table->json('preferred_destinations')->nullable();

            $table->date('travel_start_date')->nullable();
            $table->date('travel_end_date')->nullable();

            $table->unsignedInteger('adults')->default(1);
            $table->unsignedInteger('children')->default(0);

            $table->string('budget_range')->nullable();
            $table->string('accommodation_type')->nullable();
            $table->string('travel_style')->nullable();

            $table->text('message')->nullable();

            $table->string('status')->default('new');
            $table->text('admin_note')->nullable();

            $table->timestamp('contacted_at')->nullable();
            $table->timestamp('quoted_at')->nullable();
            $table->timestamp('confirmed_at')->nullable();
            $table->timestamp('cancelled_at')->nullable();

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

            $table->index('status');
            $table->index('email');
            $table->index('travel_start_date');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('custom_trip_enquiries');
    }
};
