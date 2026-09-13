<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('booking_communications', function (Blueprint $table) {
            if (! Schema::hasColumn('booking_communications', 'email_template_id')) {
                $table->foreignId('email_template_id')
                    ->nullable()
                    ->after('booking_document_id')
                    ->constrained('email_templates')
                    ->nullOnDelete();
            }

            if (! Schema::hasColumn('booking_communications', 'recipient_email')) {
                $table->string('recipient_email')
                    ->nullable()
                    ->after('direction');
            }

            if (! Schema::hasColumn('booking_communications', 'completed_at')) {
                $table->timestamp('completed_at')
                    ->nullable()
                    ->after('next_follow_up_date');
            }

            if (! Schema::hasColumn('booking_communications', 'email_sent_at')) {
                $table->timestamp('email_sent_at')
                    ->nullable()
                    ->after('completed_at');
            }
        });
    }

    public function down(): void
    {
        Schema::table('booking_communications', function (Blueprint $table) {
            if (Schema::hasColumn('booking_communications', 'email_template_id')) {
                $table->dropConstrainedForeignId('email_template_id');
            }

            if (Schema::hasColumn('booking_communications', 'recipient_email')) {
                $table->dropColumn('recipient_email');
            }

            if (Schema::hasColumn('booking_communications', 'email_sent_at')) {
                $table->dropColumn('email_sent_at');
            }

            if (Schema::hasColumn('booking_communications', 'completed_at')) {
                $table->dropColumn('completed_at');
            }
        });
    }
};
