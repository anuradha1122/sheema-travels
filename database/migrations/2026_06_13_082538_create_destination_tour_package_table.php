<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('destination_tour_package', function (Blueprint $table) {
            $table->id();

            $table->foreignId('destination_id')
                ->constrained('destinations')
                ->cascadeOnDelete();

            $table->foreignId('tour_package_id')
                ->constrained('tour_packages')
                ->cascadeOnDelete();

            $table->unsignedInteger('sort_order')->default(0);

            $table->timestamps();

            $table->unique(['destination_id', 'tour_package_id'], 'destination_package_unique');
            $table->index(['tour_package_id', 'sort_order'], 'tour_package_sort_index');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('destination_tour_package');
    }
};
