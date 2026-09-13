<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class UpdateSiteSettingRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->can('update site settings') === true;
    }

    public function rules(): array
    {
        return [
            'site_name' => [
                'required',
                'string',
                'max:255',
            ],

            'tagline' => [
                'nullable',
                'string',
                'max:255',
            ],

            'logo' => [
                'nullable',
                'image',
                'mimes:jpg,jpeg,png,webp,svg',
                'max:4096',
            ],

            'footer_logo' => [
                'nullable',
                'image',
                'mimes:jpg,jpeg,png,webp,svg',
                'max:4096',
            ],

            'favicon' => [
                'nullable',
                'image',
                'mimes:ico,png,jpg,jpeg,webp,svg',
                'max:2048',
            ],

            'email' => [
                'nullable',
                'email',
                'max:255',
            ],

            'phone' => [
                'nullable',
                'string',
                'max:50',
            ],

            'secondary_phone' => [
                'nullable',
                'string',
                'max:50',
            ],

            'whatsapp' => [
                'nullable',
                'string',
                'max:50',
            ],

            'address' => [
                'nullable',
                'string',
                'max:1000',
            ],

            'facebook_url' => [
                'nullable',
                'url',
                'max:255',
            ],

            'instagram_url' => [
                'nullable',
                'url',
                'max:255',
            ],

            'youtube_url' => [
                'nullable',
                'url',
                'max:255',
            ],

            'tiktok_url' => [
                'nullable',
                'url',
                'max:255',
            ],

            'tripadvisor_url' => [
                'nullable',
                'url',
                'max:255',
            ],

            'linkedin_url' => [
                'nullable',
                'url',
                'max:255',
            ],

            'google_map_embed' => [
                'nullable',
                'string',
                'max:5000',
            ],

            'meta_title' => [
                'nullable',
                'string',
                'max:255',
            ],

            'meta_description' => [
                'nullable',
                'string',
                'max:1000',
            ],

            'meta_keywords' => [
                'nullable',
                'string',
                'max:1000',
            ],

            'google_analytics_id' => [
                'nullable',
                'string',
                'max:100',
            ],

            'meta_pixel_id' => [
                'nullable',
                'string',
                'max:100',
            ],

            'footer_text' => [
                'nullable',
                'string',
                'max:1000',
            ],

            'copyright_text' => [
                'nullable',
                'string',
                'max:255',
            ],

            'maintenance_mode' => [
                'nullable',
                'boolean',
            ],

            'maintenance_message' => [
                'nullable',
                'string',
                'max:1000',
            ],
        ];
    }
}
