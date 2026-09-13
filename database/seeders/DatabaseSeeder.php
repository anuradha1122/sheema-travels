<?php

namespace Database\Seeders;

use App\Models\SiteSetting;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();

        /*
        |--------------------------------------------------------------------------
        | Permissions
        |--------------------------------------------------------------------------
        */

        $permissions = [
            'view dashboard',

            'view site settings',
            'update site settings',

            'view users',
            'create users',
            'edit users',
            'delete users',

            'view destinations',
            'create destinations',
            'edit destinations',
            'delete destinations',

            'view tour categories',
            'create tour categories',
            'edit tour categories',
            'delete tour categories',

            'view tour packages',
            'create tour packages',
            'edit tour packages',
            'delete tour packages',

            'view package itineraries',
            'create package itineraries',
            'edit package itineraries',
            'delete package itineraries',

            'view package galleries',
            'create package galleries',
            'edit package galleries',
            'delete package galleries',

            'view package inclusions',
            'create package inclusions',
            'edit package inclusions',
            'delete package inclusions',

            'view package themes',
            'create package themes',
            'edit package themes',
            'delete package themes',

            'view package booking options',
            'create package booking options',
            'edit package booking options',
            'delete package booking options',

            /*
            |--------------------------------------------------------------------------
            | Rental Services
            |--------------------------------------------------------------------------
            */
            'view rental vehicles',
            'create rental vehicles',
            'edit rental vehicles',
            'delete rental vehicles',

            'view rental quote requests',
            'edit rental quote requests',
            'delete rental quote requests',

            'view quote requests',
            'edit quote requests',
            'delete quote requests',

            'view reviews',
            'create reviews',
            'edit reviews',
            'delete reviews',

            'view blogs',
            'create blogs',
            'edit blogs',
            'delete blogs',

            'view contact messages',
            'edit contact messages',
            'delete contact messages',

            'view faqs',
            'create faqs',
            'edit faqs',
            'delete faqs',

            'view team members',
            'create team members',
            'edit team members',
            'delete team members',

            'view offers',
            'create offers',
            'edit offers',
            'delete offers',

            'view custom trip enquiries',
            'edit custom trip enquiries',
            'delete custom trip enquiries',

            'view travel resources',
            'create travel resources',
            'edit travel resources',
            'delete travel resources',

            'view media galleries',
            'create media galleries',
            'edit media galleries',
            'delete media galleries',

            'view tour bookings',
            'edit tour bookings',
            'delete tour bookings',

            'view hotels',
            'create hotels',
            'edit hotels',
            'delete hotels',

            'view booking plans',
            'create booking plans',
            'edit booking plans',
            'delete booking plans',

            'view booking payments',
            'create booking payments',
            'edit booking payments',
            'delete booking payments',

            'view booking documents',
            'create booking documents',
            'edit booking documents',
            'delete booking documents',
            'generate booking document PDFs',

            'view booking communications',
            'create booking communications',
            'edit booking communications',
            'delete booking communications',

            'view booking reports',
            'export booking reports',

            'view customers',
            'sync customers',

            'view email templates',
            'create email templates',
            'edit email templates',
            'delete email templates',

            'view booking calendar',

            'view admin notifications',
            'manage admin notifications',

            'send booking emails',

            'view customer feedback',
            'edit customer feedback',
            'delete customer feedback',
            'convert customer feedback',

            'view promo codes',
            'create promo codes',
            'edit promo codes',
            'delete promo codes',

            'view booking financial documents',
            'generate booking financial documents',
            'delete booking financial documents',
        ];

        foreach ($permissions as $permission) {
            Permission::firstOrCreate([
                'name' => $permission,
                'guard_name' => 'web',
            ]);
        }

        /*
        |--------------------------------------------------------------------------
        | Roles
        |--------------------------------------------------------------------------
        */

        $superAdminRole = Role::firstOrCreate([
            'name' => 'Super Admin',
            'guard_name' => 'web',
        ]);

        $adminRole = Role::firstOrCreate([
            'name' => 'Admin',
            'guard_name' => 'web',
        ]);

        $travelConsultantRole = Role::firstOrCreate([
            'name' => 'Travel Consultant',
            'guard_name' => 'web',
        ]);

        $contentManagerRole = Role::firstOrCreate([
            'name' => 'Content Manager',
            'guard_name' => 'web',
        ]);

        /*
        |--------------------------------------------------------------------------
        | Role Permissions
        |--------------------------------------------------------------------------
        */

        $superAdminRole->syncPermissions(Permission::query()->get());

        $adminRole->syncPermissions([
            'view dashboard',

            'view site settings',
            'update site settings',

            'view users',
            'create users',
            'edit users',
            'delete users',

            'view destinations',
            'create destinations',
            'edit destinations',
            'delete destinations',

            'view tour categories',
            'create tour categories',
            'edit tour categories',
            'delete tour categories',

            'view tour packages',
            'create tour packages',
            'edit tour packages',
            'delete tour packages',

            'view package itineraries',
            'create package itineraries',
            'edit package itineraries',
            'delete package itineraries',

            'view package galleries',
            'create package galleries',
            'edit package galleries',
            'delete package galleries',

            'view package inclusions',
            'create package inclusions',
            'edit package inclusions',
            'delete package inclusions',

            'view package themes',
            'create package themes',
            'edit package themes',
            'delete package themes',

            'view package booking options',
            'create package booking options',
            'edit package booking options',
            'delete package booking options',

            /*
            |--------------------------------------------------------------------------
            | Rental Services
            |--------------------------------------------------------------------------
            */
            'view rental vehicles',
            'create rental vehicles',
            'edit rental vehicles',
            'delete rental vehicles',

            'view rental quote requests',
            'edit rental quote requests',
            'delete rental quote requests',

            'view quote requests',
            'edit quote requests',
            'delete quote requests',

            'view reviews',
            'create reviews',
            'edit reviews',
            'delete reviews',

            'view blogs',
            'create blogs',
            'edit blogs',
            'delete blogs',

            'view contact messages',
            'edit contact messages',
            'delete contact messages',

            'view faqs',
            'create faqs',
            'edit faqs',
            'delete faqs',

            'view team members',
            'create team members',
            'edit team members',
            'delete team members',

            'view offers',
            'create offers',
            'edit offers',
            'delete offers',

            'view custom trip enquiries',
            'edit custom trip enquiries',
            'delete custom trip enquiries',

            'view travel resources',
            'create travel resources',
            'edit travel resources',
            'delete travel resources',

            'view media galleries',
            'create media galleries',
            'edit media galleries',
            'delete media galleries',

            'view tour bookings',
            'edit tour bookings',
            'delete tour bookings',

            'view hotels',
            'create hotels',
            'edit hotels',
            'delete hotels',

            'view booking plans',
            'create booking plans',
            'edit booking plans',
            'delete booking plans',

            'view booking payments',
            'create booking payments',
            'edit booking payments',
            'delete booking payments',

            'view booking documents',
            'create booking documents',
            'edit booking documents',
            'delete booking documents',
            'generate booking document PDFs',

            'view booking communications',
            'create booking communications',
            'edit booking communications',
            'delete booking communications',

            'view booking reports',
            'export booking reports',

            'view customers',
            'sync customers',

            'view email templates',
            'create email templates',
            'edit email templates',
            'delete email templates',

            'view booking calendar',

            'view admin notifications',
            'manage admin notifications',

            'send booking emails',

            'view customer feedback',
            'edit customer feedback',
            'delete customer feedback',
            'convert customer feedback',

            'view promo codes',
            'create promo codes',
            'edit promo codes',
            'delete promo codes',

            'view booking financial documents',
            'generate booking financial documents',
            'delete booking financial documents',
        ]);

        $travelConsultantRole->syncPermissions([
            'view dashboard',

            'view quote requests',
            'edit quote requests',

            'view rental quote requests',
            'edit rental quote requests',

            'view custom trip enquiries',
            'edit custom trip enquiries',

            'view travel resources',

            'view tour bookings',
            'edit tour bookings',
        ]);

        $contentManagerRole->syncPermissions([
            'view dashboard',

            'view destinations',
            'create destinations',
            'edit destinations',

            'view tour categories',
            'create tour categories',
            'edit tour categories',

            'view tour packages',
            'create tour packages',
            'edit tour packages',

            'view package itineraries',
            'create package itineraries',
            'edit package itineraries',

            'view package galleries',
            'create package galleries',
            'edit package galleries',

            'view package inclusions',
            'create package inclusions',
            'edit package inclusions',

            'view package themes',
            'create package themes',
            'edit package themes',

            'view package booking options',
            'create package booking options',
            'edit package booking options',

            'view rental vehicles',
            'create rental vehicles',
            'edit rental vehicles',

            'view reviews',
            'create reviews',
            'edit reviews',
            'delete reviews',

            'view blogs',
            'create blogs',
            'edit blogs',
            'delete blogs',

            'view faqs',
            'create faqs',
            'edit faqs',
            'delete faqs',

            'view team members',
            'create team members',
            'edit team members',

            'view offers',
            'create offers',
            'edit offers',
            'delete offers',

            'view travel resources',
            'create travel resources',
            'edit travel resources',
            'delete travel resources',

            'view media galleries',
            'create media galleries',
            'edit media galleries',
            'delete media galleries',

            'view hotels',
            'create hotels',
            'edit hotels',
            'delete hotels',
        ]);

        /*
        |--------------------------------------------------------------------------
        | Default Super Admin User
        |--------------------------------------------------------------------------
        */

        $superAdmin = User::firstOrCreate(
            ['email' => 'admin@ceylonescape.test'],
            [
                'uuid' => (string) Str::uuid(),
                'name' => 'Super Admin',
                'password' => Hash::make('password'),
                'status' => 'active',
            ]
        );

        $superAdmin->syncRoles([$superAdminRole]);

        /*
        |--------------------------------------------------------------------------
        | Default Site Settings
        |--------------------------------------------------------------------------
        */

        SiteSetting::current();

        /*
        |--------------------------------------------------------------------------
        | Module Seeders
        |--------------------------------------------------------------------------
        */

        $this->call([
            DestinationSeeder::class,
            TourCategorySeeder::class,
            TourPackageSeeder::class,
            PackageItinerarySeeder::class,
            PackageGallerySeeder::class,
            PackageInclusionSeeder::class,
            PackageThemeSeeder::class,
            QuoteRequestSeeder::class,
            ReviewSeeder::class,
            BlogPostSeeder::class,
            ContactMessageSeeder::class,
            FaqSeeder::class,
            TeamMemberSeeder::class,
            OfferSeeder::class,
            CustomTripEnquirySeeder::class,
            TravelResourceSeeder::class,
            MediaGallerySeeder::class,
            TourBookingSeeder::class,
            HotelSeeder::class,
            PackageBookingOptionSeeder::class,
            BookingPlanSeeder::class,
            BookingPaymentSeeder::class,
            BookingDocumentSeeder::class,
            BookingCommunicationSeeder::class,
            CustomerSeeder::class,
            EmailTemplateSeeder::class,
            PromoCodeSeeder::class,
            BookingFinancialDocumentSeeder::class,
            RentalVehicleSeeder::class,
        ]);

        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();
    }
}
