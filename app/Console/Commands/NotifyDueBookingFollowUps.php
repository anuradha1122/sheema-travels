<?php

namespace App\Console\Commands;

use App\Models\BookingCommunication;
use App\Services\Notifications\AdminNotificationService;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Schema;

class NotifyDueBookingFollowUps extends Command
{
    protected $signature = 'booking-communications:notify-followups';

    protected $description = 'Notify admins about booking communication follow-ups due today or overdue.';

    public function handle(): int
    {
        if (! Schema::hasColumn('booking_communications', 'next_follow_up_date')) {
            $this->warn('booking_communications.next_follow_up_date column not found.');

            return self::SUCCESS;
        }

        $communications = BookingCommunication::query()
            ->whereNotNull('next_follow_up_date')
            ->whereDate('next_follow_up_date', '<=', now()->toDateString())
            ->whereNotIn('status', ['completed', 'archived'])
            ->latest('next_follow_up_date')
            ->limit(100)
            ->get();

        foreach ($communications as $communication) {
            app(AdminNotificationService::class)->notifyPermission(
                permission: 'view booking communications',
                category: AdminNotificationService::CATEGORY_CALENDAR,
                priority: AdminNotificationService::PRIORITY_URGENT,
                title: 'Follow-up due',
                message: "A booking communication follow-up is due on {$communication->next_follow_up_date}.",
                actionUrl: route('admin.booking-communications.edit', $communication->uuid),
                actionLabel: 'View Follow-up',
                relatedType: BookingCommunication::class,
                relatedId: $communication->id,
                relatedUuid: $communication->uuid,
            );
        }

        $this->info("Sent {$communications->count()} follow-up notification(s).");

        return self::SUCCESS;
    }
}
