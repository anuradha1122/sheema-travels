<?php

namespace App\Http\Middleware;

use App\Models\SiteSetting;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        $siteSetting = SiteSetting::current();
        $user = $request->user();

        return array_merge(parent::share($request), [
            'auth' => [
                'user' => $user
                    ? [
                        'id' => $user->id,
                        'uuid' => $user->uuid,
                        'name' => $user->name,
                        'email' => $user->email,
                        'status' => $user->status,

                        'roles' => $user
                            ->getRoleNames()
                            ->values(),

                        'permissions' => $user
                            ->getAllPermissions()
                            ->pluck('name')
                            ->values(),
                    ]
                    : null,
            ],

            'notifications' => fn () => $user
                ? [
                    'unread_count' => $user
                        ->unreadNotifications()
                        ->count(),

                    'recent' => $user
                        ->notifications()
                        ->latest()
                        ->limit(8)
                        ->get()
                        ->map(fn ($notification) => [
                            'id' => $notification->id,

                            'category' =>
                                $notification->data['category']
                                ?? 'system',

                            'priority' =>
                                $notification->data['priority']
                                ?? 'normal',

                            'title' =>
                                $notification->data['title']
                                ?? 'Notification',

                            'message' =>
                                $notification->data['message']
                                ?? '',

                            'action_url' =>
                                $notification->data['action_url']
                                ?? null,

                            'action_label' =>
                                $notification->data['action_label']
                                ?? 'Open',

                            'is_read' =>
                                ! is_null($notification->read_at),

                            'created_at' => optional(
                                $notification->created_at
                            )->format('Y-m-d H:i'),

                            'created_at_human' => optional(
                                $notification->created_at
                            )->diffForHumans(),
                        ])
                        ->values(),
                ]
                : [
                    'unread_count' => 0,
                    'recent' => [],
                ],

            'flash' => [
                'success' => fn () =>
                    $request->session()->get('success'),

                'error' => fn () =>
                    $request->session()->get('error'),

                'warning' => fn () =>
                    $request->session()->get('warning'),

                'info' => fn () =>
                    $request->session()->get('info'),

                'booking_reference' => fn () =>
                    $request->session()->get(
                        'booking_reference'
                    ),
            ],

            'siteSetting' => [
                'site_name' => $siteSetting->site_name,
                'tagline' => $siteSetting->tagline,

                'logo' => $siteSetting->logo,
                'logo_url' => $siteSetting->logoUrl(),

                'footer_logo' => $siteSetting->footer_logo,
                'footer_logo_url' =>
                    $siteSetting->footerLogoUrl(),

                'favicon' => $siteSetting->favicon,
                'favicon_url' => $siteSetting->faviconUrl(),

                'email' => $siteSetting->email,
                'phone' => $siteSetting->phone,
                'secondary_phone' =>
                    $siteSetting->secondary_phone,

                'whatsapp' => $siteSetting->whatsapp,
                'whatsapp_url' => $siteSetting->whatsappUrl(),

                'address' => $siteSetting->address,

                'facebook_url' =>
                    $siteSetting->facebook_url,

                'instagram_url' =>
                    $siteSetting->instagram_url,

                'youtube_url' =>
                    $siteSetting->youtube_url,

                'tiktok_url' =>
                    $siteSetting->tiktok_url,

                'tripadvisor_url' =>
                    $siteSetting->tripadvisor_url,

                'linkedin_url' =>
                    $siteSetting->linkedin_url,

                'google_map_embed' =>
                    $siteSetting->google_map_embed,

                'meta_title' =>
                    $siteSetting->meta_title,

                'meta_description' =>
                    $siteSetting->meta_description,

                'meta_keywords' =>
                    $siteSetting->meta_keywords,

                'google_analytics_id' =>
                    $siteSetting->google_analytics_id,

                'meta_pixel_id' =>
                    $siteSetting->meta_pixel_id,

                'footer_text' =>
                    $siteSetting->footer_text,

                'copyright_text' =>
                    $siteSetting->copyright_text,

                'maintenance_mode' =>
                    (bool) $siteSetting->maintenance_mode,

                'maintenance_message' =>
                    $siteSetting->maintenance_message,
            ],
        ]);
    }
}
