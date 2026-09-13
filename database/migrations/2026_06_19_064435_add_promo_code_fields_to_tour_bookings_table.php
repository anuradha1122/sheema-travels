<?php

use App\Models\PromoCode;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('tour_bookings', function (Blueprint $table) {
            if (! Schema::hasColumn('tour_bookings', 'promo_code_id')) {
                $table->foreignIdFor(PromoCode::class)
                    ->nullable()
                    ->after('tour_package_id')
                    ->constrained()
                    ->nullOnDelete();
            }

            if (! Schema::hasColumn('tour_bookings', 'promo_code')) {
                $table->string('promo_code')
                    ->nullable()
                    ->after('promo_code_id')
                    ->index();
            }

            if (! Schema::hasColumn('tour_bookings', 'promo_discount_amount')) {
                $table->decimal('promo_discount_amount', 12, 2)
                    ->default(0)
                    ->after('promo_code');
            }

            if (! Schema::hasColumn('tour_bookings', 'original_price')) {
                $table->decimal('original_price', 12, 2)
                    ->nullable()
                    ->after('promo_discount_amount');
            }

            if (! Schema::hasColumn('tour_bookings', 'final_price_after_discount')) {
                $table->decimal('final_price_after_discount', 12, 2)
                    ->nullable()
                    ->after('original_price');
            }
        });
    }

    public function down(): void
    {
        Schema::table('tour_bookings', function (Blueprint $table) {
            if (Schema::hasColumn('tour_bookings', 'promo_code_id')) {
                $table->dropConstrainedForeignId('promo_code_id');
            }

            if (Schema::hasColumn('tour_bookings', 'promo_code')) {
                $table->dropColumn('promo_code');
            }

            if (Schema::hasColumn('tour_bookings', 'promo_discount_amount')) {
                $table->dropColumn('promo_discount_amount');
            }

            if (Schema::hasColumn('tour_bookings', 'original_price')) {
                $table->dropColumn('original_price');
            }

            if (Schema::hasColumn('tour_bookings', 'final_price_after_discount')) {
                $table->dropColumn('final_price_after_discount');
            }
        });
    }
};
