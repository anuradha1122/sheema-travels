<?php

namespace App\Models;

use App\Traits\HasUuid;
use Illuminate\Database\Eloquent\Model;

class SiteSetting extends Model
{
    use HasUuid;

    protected $fillable = [
        'site_name',
        'tagline',

        'logo',
        'footer_logo',
        'favicon',

        'email',
        'phone',
        'secondary_phone',
        'whatsapp',

        'address',

        'facebook_url',
        'instagram_url',
        'youtube_url',
        'tiktok_url',
        'tripadvisor_url',
        'linkedin_url',

        'google_map_embed',

        'meta_title',
        'meta_description',
        'meta_keywords',

        'google_analytics_id',
        'meta_pixel_id',

        'footer_text',
        'copyright_text',

        'maintenance_mode',
        'maintenance_message',

        'is_active',
    ];

    protected $casts = [
        'maintenance_mode' => 'boolean',
        'is_active' => 'boolean',
    ];

    public static function current(): self
    {
        return static::query()->firstOrCreate(
            ['id' => 1],
            [
                'site_name' => 'Friendly Tours',
                'tagline' => 'Discover Sri Lanka with unforgettable travel experiences',
                'email' => 'hello@ceylonescape.test',
                'phone' => '+94 77 000 0000',
                'whatsapp' => '+94770000000',
                'meta_title' => 'Friendly Tours | Sri Lanka Tour Packages',
                'meta_description' => 'Explore Sri Lanka with curated tour packages, destinations, offers, travel guides, and custom trip planning.',
                'footer_text' => 'Curated Sri Lanka travel experiences, tour packages, and custom trip planning.',
                'copyright_text' => '© ' . now()->year . ' Friendly Tours. All rights reserved.',
                'maintenance_mode' => false,
                'is_active' => true,
            ]
        );
    }

    public function logoUrl(): ?string
    {
        if (! $this->logo) {
            return null;
        }

        return asset('storage/' . $this->logo);
    }

    public function footerLogoUrl(): ?string
    {
        if ($this->footer_logo) {
            return asset('storage/' . $this->footer_logo);
        }

        return $this->logoUrl();
    }

    public function faviconUrl(): ?string
    {
        if (! $this->favicon) {
            return null;
        }

        return asset('storage/' . $this->favicon);
    }

    public function whatsappUrl(): ?string
    {
        if (! $this->whatsapp) {
            return null;
        }

        $number = preg_replace('/[^0-9]/', '', $this->whatsapp);

        return $number
            ? "https://wa.me/{$number}"
            : null;
    }
}
