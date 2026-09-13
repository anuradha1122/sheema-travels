<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('site_settings', function (Blueprint $table) {
            if (! Schema::hasColumn('site_settings', 'footer_logo')) {
                $table->string('footer_logo')->nullable()->after('favicon');
            }

            if (! Schema::hasColumn('site_settings', 'linkedin_url')) {
                $table->string('linkedin_url')->nullable()->after('tripadvisor_url');
            }

            if (! Schema::hasColumn('site_settings', 'meta_keywords')) {
                $table->text('meta_keywords')->nullable()->after('meta_description');
            }

            if (! Schema::hasColumn('site_settings', 'google_analytics_id')) {
                $table->string('google_analytics_id')->nullable()->after('meta_keywords');
            }

            if (! Schema::hasColumn('site_settings', 'meta_pixel_id')) {
                $table->string('meta_pixel_id')->nullable()->after('google_analytics_id');
            }

            if (! Schema::hasColumn('site_settings', 'footer_text')) {
                $table->text('footer_text')->nullable()->after('meta_pixel_id');
            }

            if (! Schema::hasColumn('site_settings', 'copyright_text')) {
                $table->string('copyright_text')->nullable()->after('footer_text');
            }

            if (! Schema::hasColumn('site_settings', 'maintenance_mode')) {
                $table->boolean('maintenance_mode')->default(false)->after('copyright_text');
            }

            if (! Schema::hasColumn('site_settings', 'maintenance_message')) {
                $table->text('maintenance_message')->nullable()->after('maintenance_mode');
            }
        });
    }

    public function down(): void
    {
        Schema::table('site_settings', function (Blueprint $table) {
            $columns = [
                'footer_logo',
                'linkedin_url',
                'meta_keywords',
                'google_analytics_id',
                'meta_pixel_id',
                'footer_text',
                'copyright_text',
                'maintenance_mode',
                'maintenance_message',
            ];

            foreach ($columns as $column) {
                if (Schema::hasColumn('site_settings', $column)) {
                    $table->dropColumn($column);
                }
            }
        });
    }
};
