<?php

namespace Database\Seeders;

use App\Models\TravelResource;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class TravelResourceSeeder extends Seeder
{
    public function run(): void
    {
        $resources = [
            [
                'title' => 'Sri Lanka First-Time Traveller Guide',
                'short_description' => 'A practical guide for first-time visitors planning a Sri Lanka holiday.',
                'description' => "This guide introduces first-time travellers to Sri Lanka's key regions, climate, transport options, cultural expectations, and planning basics.\n\nIt is useful for visitors who want a quick overview before choosing a tour package or requesting a custom itinerary.",
                'category' => TravelResource::CATEGORY_TRAVEL_GUIDE,
                'status' => TravelResource::STATUS_PUBLISHED,
                'is_featured' => true,
                'sort_order' => 1,
                'meta_title' => 'Sri Lanka First-Time Traveller Guide',
                'meta_description' => 'Download a beginner-friendly Sri Lanka travel guide for first-time visitors.',
            ],
            [
                'title' => 'Sri Lanka Packing List',
                'short_description' => 'Essential packing checklist for beaches, hill country, cultural sites, and wildlife tours.',
                'description' => "Use this packing list to prepare for Sri Lanka's tropical weather, temple visits, train rides, national parks, and coastal stays.\n\nThe guide covers clothing, footwear, travel documents, medicine, electronics, and useful extras.",
                'category' => TravelResource::CATEGORY_PACKING_LIST,
                'status' => TravelResource::STATUS_PUBLISHED,
                'is_featured' => true,
                'sort_order' => 2,
                'meta_title' => 'Sri Lanka Packing List',
                'meta_description' => 'Packing checklist for Sri Lanka holidays, cultural visits, beaches, and wildlife tours.',
            ],
            [
                'title' => 'Seven Day Sri Lanka Itinerary Guide',
                'short_description' => 'A sample one-week Sri Lanka route covering culture, nature, and beach highlights.',
                'description' => "This itinerary guide gives travellers a simple 7-day route idea for Sri Lanka.\n\nIt includes cultural highlights, scenic hill country, wildlife options, and coastal relaxation.",
                'category' => TravelResource::CATEGORY_ITINERARY_GUIDE,
                'status' => TravelResource::STATUS_PUBLISHED,
                'is_featured' => false,
                'sort_order' => 3,
                'meta_title' => '7 Day Sri Lanka Itinerary Guide',
                'meta_description' => 'Plan a one-week Sri Lanka trip with this sample itinerary guide.',
            ],
            [
                'title' => 'Sri Lanka Visa Information Guide',
                'short_description' => 'Basic travel visa information checklist for visitors to Sri Lanka.',
                'description' => "This resource helps travellers understand what to check before visiting Sri Lanka.\n\nVisa rules can change, so travellers should always confirm requirements from official sources before departure.",
                'category' => TravelResource::CATEGORY_VISA_INFO,
                'status' => TravelResource::STATUS_DRAFT,
                'is_featured' => false,
                'sort_order' => 4,
                'meta_title' => 'Sri Lanka Visa Information Guide',
                'meta_description' => 'Basic visa information checklist for travellers planning a Sri Lanka holiday.',
            ],
        ];

        foreach ($resources as $data) {
            $slug = Str::slug($data['title']);

            $resource = TravelResource::firstOrNew([
                'slug' => $slug,
            ]);

            $resource->fill(array_merge($data, [
                'slug' => $slug,
                'download_count' => $resource->download_count ?? 0,
            ]));

            if (! $resource->uuid) {
                $resource->uuid = (string) Str::uuid();
            }

            $resource->save();
        }
    }
}
