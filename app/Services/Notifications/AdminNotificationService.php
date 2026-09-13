<?php

namespace App\Services\Notifications;

use App\Models\User;
use App\Notifications\AdminSystemNotification;
use Illuminate\Database\Eloquent\Collection;

class AdminNotificationService
{
    public const CATEGORY_BOOKING = 'booking';
    public const CATEGORY_PAYMENT = 'payment';
    public const CATEGORY_DOCUMENT = 'document';
    public const CATEGORY_COMMUNICATION = 'communication';
    public const CATEGORY_CUSTOM_TRIP = 'custom_trip';
    public const CATEGORY_CONTACT = 'contact';
    public const CATEGORY_CALENDAR = 'calendar';
    public const CATEGORY_SYSTEM = 'system';

    public const PRIORITY_LOW = 'low';
    public const PRIORITY_NORMAL = 'normal';
    public const PRIORITY_HIGH = 'high';
    public const PRIORITY_URGENT = 'urgent';

    public static function categories(): array
    {
        return [
            self::CATEGORY_BOOKING => 'Booking',
            self::CATEGORY_PAYMENT => 'Payment',
            self::CATEGORY_DOCUMENT => 'Document',
            self::CATEGORY_COMMUNICATION => 'Communication',
            self::CATEGORY_CUSTOM_TRIP => 'Custom Trip',
            self::CATEGORY_CONTACT => 'Contact',
            self::CATEGORY_CALENDAR => 'Calendar',
            self::CATEGORY_SYSTEM => 'System',
        ];
    }

    public static function priorities(): array
    {
        return [
            self::PRIORITY_LOW => 'Low',
            self::PRIORITY_NORMAL => 'Normal',
            self::PRIORITY_HIGH => 'High',
            self::PRIORITY_URGENT => 'Urgent',
        ];
    }

    public function notifyPermission(
        string $permission,
        string $category,
        string $priority,
        string $title,
        string $message,
        ?string $actionUrl = null,
        ?string $actionLabel = 'Open',
        ?string $relatedType = null,
        ?int $relatedId = null,
        ?string $relatedUuid = null,
    ): void {
        $users = $this->usersWithPermission($permission);

        foreach ($users as $user) {
            $user->notify(new AdminSystemNotification(
                category: $category,
                priority: $priority,
                title: $title,
                message: $message,
                actionUrl: $actionUrl,
                actionLabel: $actionLabel,
                relatedType: $relatedType,
                relatedId: $relatedId,
                relatedUuid: $relatedUuid,
            ));
        }
    }

    public function notifyPermissions(
        array $permissions,
        string $category,
        string $priority,
        string $title,
        string $message,
        ?string $actionUrl = null,
        ?string $actionLabel = 'Open',
        ?string $relatedType = null,
        ?int $relatedId = null,
        ?string $relatedUuid = null,
    ): void {
        $users = User::query()
            ->where(function ($query) use ($permissions) {
                foreach ($permissions as $permission) {
                    $query->orWhere(fn ($query) => $query->permission($permission));
                }
            })
            ->get()
            ->unique('id');

        foreach ($users as $user) {
            $user->notify(new AdminSystemNotification(
                category: $category,
                priority: $priority,
                title: $title,
                message: $message,
                actionUrl: $actionUrl,
                actionLabel: $actionLabel,
                relatedType: $relatedType,
                relatedId: $relatedId,
                relatedUuid: $relatedUuid,
            ));
        }
    }

    private function usersWithPermission(string $permission): Collection
    {
        return User::query()
            ->permission($permission)
            ->get();
    }
}
