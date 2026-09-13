<?php

namespace Database\Seeders;

use App\Models\PackageGallery;
use App\Models\TourPackage;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class PackageGallerySeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::query()->first();

        $package = TourPackage::query()
            ->where('slug', 'sri-lanka-highlights-tour')
            ->first();

        if (! $package) {
            return;
        }

        /*
         * Optional sample images.
         *
         * Put real files here if you want seed images:
         * database/seeders/assets/gallery/sigiriya.jpg
         * database/seeders/assets/gallery/kandy.jpg
         * database/seeders/assets/gallery/ella.jpg
         * database/seeders/assets/gallery/yala.jpg
         */
        $items = [
            [
                'source' => database_path('seeders/assets/gallery/sigiriya.jpg'),
                'target' => 'package-galleries/sigiriya.jpg',
                'caption' => 'Sigiriya Rock Fortress',
                'sort_order' => 1,
            ],
            [
                'source' => database_path('seeders/assets/gallery/kandy.jpg'),
                'target' => 'package-galleries/kandy.jpg',
                'caption' => 'Kandy cultural city',
                'sort_order' => 2,
            ],
            [
                'source' => database_path('seeders/assets/gallery/ella.jpg'),
                'target' => 'package-galleries/ella.jpg',
                'caption' => 'Ella hill country scenery',
                'sort_order' => 3,
            ],
            [
                'source' => database_path('seeders/assets/gallery/yala.jpg'),
                'target' => 'package-galleries/yala.jpg',
                'caption' => 'Yala National Park safari',
                'sort_order' => 4,
            ],
        ];

        foreach ($items as $item) {
            if (! File::exists($item['source'])) {
                continue;
            }

            Storage::disk('public')->put(
                $item['target'],
                File::get($item['source'])
            );

            PackageGallery::query()->updateOrCreate(
                [
                    'tour_package_id' => $package->id,
                    'caption' => $item['caption'],
                ],
                [
                    'uuid' => (string) Str::uuid(),
                    'image' => $item['target'],
                    'status' => PackageGallery::STATUS_ACTIVE,
                    'sort_order' => $item['sort_order'],
                    'created_by' => $admin?->id,
                    'updated_by' => $admin?->id,
                ]
            );
        }
    }
}
