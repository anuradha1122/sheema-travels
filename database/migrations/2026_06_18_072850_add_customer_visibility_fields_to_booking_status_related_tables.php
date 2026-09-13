<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('booking_documents', function (Blueprint $table) {
            if (! Schema::hasColumn('booking_documents', 'customer_visible')) {
                $table->boolean('customer_visible')
                    ->default(false)
                    ->after('customer_visible_note')
                    ->index();
            }
        });

        Schema::table('booking_communications', function (Blueprint $table) {
            if (! Schema::hasColumn('booking_communications', 'customer_visible')) {
                $table->boolean('customer_visible')
                    ->default(false)
                    ->after('message')
                    ->index();
            }
        });
    }

    public function down(): void
    {
        Schema::table('booking_documents', function (Blueprint $table) {
            if (Schema::hasColumn('booking_documents', 'customer_visible')) {
                $table->dropColumn('customer_visible');
            }
        });

        Schema::table('booking_communications', function (Blueprint $table) {
            if (Schema::hasColumn('booking_communications', 'customer_visible')) {
                $table->dropColumn('customer_visible');
            }
        });
    }
};
