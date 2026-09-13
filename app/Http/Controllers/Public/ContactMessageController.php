<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Http\Requests\Public\StoreContactMessageRequest;
use App\Models\ContactMessage;
use App\Models\SiteSetting;
use App\Services\Notifications\AdminNotificationService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ContactMessageController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Public/Contact/Index', [
            'siteSettings' => SiteSetting::current(),
            'seo' => [
                'title' => 'Contact Us - Friendly Tours',
                'description' => 'Contact Friendly Tours for Sri Lanka tour packages, custom itineraries and travel inquiries.',
            ],
        ]);
    }

    public function store(StoreContactMessageRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        $contactMessage = ContactMessage::query()->create([
            'name' => $validated['name'],
            'email' => $validated['email'] ?? null,
            'phone' => $validated['phone'] ?? null,
            'country' => $validated['country'] ?? null,
            'subject' => $validated['subject'],
            'message' => $validated['message'],
            'status' => ContactMessage::STATUS_NEW,
        ]);

        app(AdminNotificationService::class)->notifyPermission(
            permission: 'view contact messages',
            category: AdminNotificationService::CATEGORY_CONTACT,
            priority: AdminNotificationService::PRIORITY_NORMAL,
            title: 'New contact message',
            message: $this->contactNotificationMessage($contactMessage),
            actionUrl: route('admin.contact-messages.edit', $contactMessage->uuid),
            actionLabel: 'View Message',
            relatedType: ContactMessage::class,
            relatedId: $contactMessage->id,
            relatedUuid: $contactMessage->uuid,
        );

        return redirect()
            ->route('public.contact.index')
            ->with('success', 'Your message has been sent successfully. Our team will contact you soon.');
    }

    private function contactNotificationMessage(ContactMessage $contactMessage): string
    {
        $name = $contactMessage->name ?: 'A visitor';
        $subject = $contactMessage->subject ?: 'No subject';

        return "{$name} sent a new contact message: {$subject}.";
    }
}
