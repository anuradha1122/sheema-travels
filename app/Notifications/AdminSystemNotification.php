<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;

class AdminSystemNotification extends Notification
{
    use Queueable;

    public function __construct(
        public string $category,
        public string $priority,
        public string $title,
        public string $message,
        public ?string $actionUrl = null,
        public ?string $actionLabel = 'Open',
        public ?string $relatedType = null,
        public ?int $relatedId = null,
        public ?string $relatedUuid = null,
    ) {
    }

    public function via(object $notifiable): array
    {
        return ['database'];
    }

    public function toArray(object $notifiable): array
    {
        return [
            'category' => $this->category,
            'priority' => $this->priority,
            'title' => $this->title,
            'message' => $this->message,
            'action_url' => $this->actionUrl,
            'action_label' => $this->actionLabel,
            'related_type' => $this->relatedType,
            'related_id' => $this->relatedId,
            'related_uuid' => $this->relatedUuid,
        ];
    }
}
