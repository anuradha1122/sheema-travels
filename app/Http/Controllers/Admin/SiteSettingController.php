<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateSiteSettingRequest;
use App\Models\SiteSetting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class SiteSettingController extends Controller
{
    public function edit(Request $request): Response
    {
        abort_unless(
            $request->user()->can('update site settings'),
            403
        );

        $setting = SiteSetting::current();

        return Inertia::render('Admin/SiteSettings/Edit', [
            'setting' => [
                'id' => $setting->id,
                'uuid' => $setting->uuid,

                'site_name' => $setting->site_name,
                'tagline' => $setting->tagline,

                'logo' => $setting->logo,
                'logo_url' => $setting->logoUrl(),

                'footer_logo' => $setting->footer_logo,
                'footer_logo_url' => $setting->footerLogoUrl(),

                'favicon' => $setting->favicon,
                'favicon_url' => $setting->faviconUrl(),

                'email' => $setting->email,
                'phone' => $setting->phone,
                'secondary_phone' => $setting->secondary_phone,
                'whatsapp' => $setting->whatsapp,
                'whatsapp_url' => $setting->whatsappUrl(),

                'address' => $setting->address,

                'facebook_url' => $setting->facebook_url,
                'instagram_url' => $setting->instagram_url,
                'youtube_url' => $setting->youtube_url,
                'tiktok_url' => $setting->tiktok_url,
                'tripadvisor_url' => $setting->tripadvisor_url,
                'linkedin_url' => $setting->linkedin_url,

                'google_map_embed' => $setting->google_map_embed,

                'meta_title' => $setting->meta_title,
                'meta_description' => $setting->meta_description,
                'meta_keywords' => $setting->meta_keywords,

                'google_analytics_id' => $setting->google_analytics_id,
                'meta_pixel_id' => $setting->meta_pixel_id,

                'footer_text' => $setting->footer_text,
                'copyright_text' => $setting->copyright_text,

                'maintenance_mode' => (bool) $setting->maintenance_mode,
                'maintenance_message' => $setting->maintenance_message,

                'is_active' => (bool) $setting->is_active,
            ],
        ]);
    }

    public function update(
        UpdateSiteSettingRequest $request
    ): RedirectResponse {
        $setting = SiteSetting::current();

        $validated = $request->validated();

        foreach (['logo', 'footer_logo', 'favicon'] as $fileField) {
            if ($request->hasFile($fileField)) {
                if (! empty($setting->{$fileField})) {
                    Storage::disk('public')->delete(
                        $setting->{$fileField}
                    );
                }

                $validated[$fileField] = $request
                    ->file($fileField)
                    ->store('site-settings', 'public');
            } else {
                unset($validated[$fileField]);
            }
        }

        $validated['maintenance_mode'] =
            $request->boolean('maintenance_mode');

        $setting->update($validated);

        return redirect()
            ->route('admin.site-settings.edit')
            ->with(
                'success',
                'Site settings updated successfully.'
            );
    }
}
