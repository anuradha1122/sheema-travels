<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('destinations', function (Blueprint $table) {
            if (! Schema::hasColumn('destinations', 'best_time_to_visit')) {
                $table->string('best_time_to_visit')->nullable()->after('district');
            }

            if (! Schema::hasColumn('destinations', 'highlights')) {
                $table->text('highlights')->nullable()->after('best_time_to_visit');
            }

            if (! Schema::hasColumn('destinations', 'meta_title')) {
                $table->string('meta_title')->nullable()->after('sort_order');
            }

            if (! Schema::hasColumn('destinations', 'meta_description')) {
                $table->text('meta_description')->nullable()->after('meta_title');
            }
        });
    }

    public function down(): void
    {
        Schema::table('destinations', function (Blueprint $table) {
            if (Schema::hasColumn('destinations', 'meta_description')) {
                $table->dropColumn('meta_description');
            }

            if (Schema::hasColumn('destinations', 'meta_title')) {
                $table->dropColumn('meta_title');
            }

            if (Schema::hasColumn('destinations', 'highlights')) {
                $table->dropColumn('highlights');
            }

            if (Schema::hasColumn('destinations', 'best_time_to_visit')) {
                $table->dropColumn('best_time_to_visit');
            }
        });
    }
};
