<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('package_theme_tour_package', function (Blueprint $table) {
            $table->id();

            $table->foreignId('package_theme_id')
                ->constrained('package_themes')
                ->cascadeOnDelete();

            $table->foreignId('tour_package_id')
                ->constrained('tour_packages')
                ->cascadeOnDelete();

            $table->unsignedInteger('sort_order')->default(0);

            $table->timestamps();

            $table->unique(
                ['package_theme_id', 'tour_package_id'],
                'package_theme_tour_package_unique'
            );

            $table->index(
                ['tour_package_id', 'sort_order'],
                'package_theme_tour_package_package_sort_index'
            );
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('package_theme_tour_package');
    }
};
