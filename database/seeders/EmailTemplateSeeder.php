<?php

namespace Database\Seeders;

use App\Models\EmailTemplate;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class EmailTemplateSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::query()->first();

        $templates = [
            [
                'title' => 'Default Booking Confirmation',
                'template_type' => EmailTemplate::TYPE_BOOKING_CONFIRMATION,
                'subject' => 'Your booking confirmation from {{company_name}}',
                'body' => "Dear {{customer_name}},\n\nThank you for booking {{package_title}} with {{company_name}}.\n\nBooking Number: {{booking_number}}\nTravel Date: {{travel_date}}\n\nOur team will contact you soon with the next steps.\n\nBest regards,\n{{company_name}}",
                'is_default' => true,
                'sort_order' => 1,
            ],
            [
                'title' => 'Payment Received Notice',
                'template_type' => EmailTemplate::TYPE_PAYMENT_RECEIVED,
                'subject' => 'Payment received for {{booking_number}}',
                'body' => "Dear {{customer_name}},\n\nWe have received your payment of {{payment_amount}} for {{package_title}}.\n\nThank you for choosing {{company_name}}.\n\nBest regards,\n{{company_name}}",
                'is_default' => true,
                'sort_order' => 2,
            ],
            [
                'title' => 'Payment Reminder',
                'template_type' => EmailTemplate::TYPE_PAYMENT_REMINDER,
                'subject' => 'Payment reminder for {{booking_number}}',
                'body' => "Dear {{customer_name}},\n\nThis is a friendly reminder that your remaining balance is {{balance_amount}} for {{package_title}}.\n\nPlease contact us if you need any assistance.\n\nBest regards,\n{{company_name}}",
                'is_default' => true,
                'sort_order' => 3,
            ],
            [
                'title' => 'Travel Voucher Message',
                'template_type' => EmailTemplate::TYPE_TRAVEL_VOUCHER,
                'subject' => 'Your travel voucher {{document_number}}',
                'body' => "Dear {{customer_name}},\n\nYour travel voucher for {{package_title}} is ready.\n\nDocument Number: {{document_number}}\nTravel Date: {{travel_date}}\n\nPlease keep this document with you during your tour.\n\nBest regards,\n{{company_name}}",
                'is_default' => true,
                'sort_order' => 4,
            ],
            [
                'title' => 'Follow Up Message',
                'template_type' => EmailTemplate::TYPE_FOLLOW_UP,
                'subject' => 'Following up on your Sri Lanka tour enquiry',
                'body' => "Dear {{customer_name}},\n\nWe are following up regarding your interest in {{package_title}}.\n\nPlease let us know if you need any changes or additional details.\n\nBest regards,\n{{company_name}}",
                'is_default' => true,
                'sort_order' => 5,
            ],
            [
                'title' => 'Custom Trip Reply',
                'template_type' => EmailTemplate::TYPE_CUSTOM_TRIP_REPLY,
                'subject' => 'Your custom Sri Lanka trip enquiry',
                'body' => "Dear {{customer_name}},\n\nThank you for your custom trip enquiry with {{company_name}}.\n\nOur team will review your requirements and prepare a suitable travel plan.\n\nBest regards,\n{{company_name}}",
                'is_default' => true,
                'sort_order' => 6,
            ],
            [
                'title' => 'Contact Reply',
                'template_type' => EmailTemplate::TYPE_CONTACT_REPLY,
                'subject' => 'Thank you for contacting {{company_name}}',
                'body' => "Dear {{customer_name}},\n\nThank you for contacting {{company_name}}.\n\nWe have received your message and our team will get back to you shortly.\n\nBest regards,\n{{company_name}}",
                'is_default' => true,
                'sort_order' => 7,
            ],
        ];

        foreach ($templates as $template) {
            EmailTemplate::query()->updateOrCreate(
                [
                    'slug' => Str::slug($template['title']),
                ],
                [
                    'uuid' => (string) Str::uuid(),
                    'title' => $template['title'],
                    'template_type' => $template['template_type'],
                    'subject' => $template['subject'],
                    'body' => $template['body'],
                    'status' => EmailTemplate::STATUS_ACTIVE,
                    'is_default' => $template['is_default'],
                    'sort_order' => $template['sort_order'],
                    'created_by' => $admin?->id,
                    'updated_by' => $admin?->id,
                ]
            );
        }
    }
}
