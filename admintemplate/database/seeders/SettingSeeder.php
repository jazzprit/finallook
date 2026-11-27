<?php

namespace Database\Seeders;

use App\Models\Setting;
use Illuminate\Database\Seeder;

class SettingSeeder extends Seeder
{
    public function run(): void
    {
        $settings = [
            // General Settings
            ['setting_key' => 'business_name', 'setting_value' => 'The Finallook Barber Shop', 'setting_type' => 'string', 'description' => 'Business Name', 'is_public' => true],
            ['setting_key' => 'business_logo', 'setting_value' => '/images/logo.png', 'setting_type' => 'string', 'description' => 'Business Logo Path', 'is_public' => true],
            ['setting_key' => 'timezone', 'setting_value' => 'America/Vancouver', 'setting_type' => 'string', 'description' => 'Business Timezone', 'is_public' => true],
            ['setting_key' => 'currency', 'setting_value' => '$', 'setting_type' => 'string', 'description' => 'Currency Symbol', 'is_public' => true],

            // Contact Settings
            ['setting_key' => 'business_phone', 'setting_value' => '604-555-BARB', 'setting_type' => 'string', 'description' => 'Contact Phone Number', 'is_public' => true],
            ['setting_key' => 'business_email', 'setting_value' => 'info@finallookbarbers.com', 'setting_type' => 'string', 'description' => 'Contact Email Address', 'is_public' => true],
            ['setting_key' => 'business_address', 'setting_value' => '123 Granville Street', 'setting_type' => 'string', 'description' => 'Business Address', 'is_public' => true],
            ['setting_key' => 'business_city', 'setting_value' => 'Vancouver', 'setting_type' => 'string', 'description' => 'City', 'is_public' => true],
            ['setting_key' => 'business_province', 'setting_value' => 'BC', 'setting_type' => 'string', 'description' => 'Province/State', 'is_public' => true],
            ['setting_key' => 'business_postal_code', 'setting_value' => 'V6B 2W6', 'setting_type' => 'string', 'description' => 'Postal Code', 'is_public' => true],
            ['setting_key' => 'business_country', 'setting_value' => 'Canada', 'setting_type' => 'string', 'description' => 'Country', 'is_public' => true],
            ['setting_key' => 'google_maps_url', 'setting_value' => 'https://maps.google.com', 'setting_type' => 'string', 'description' => 'Google Maps URL', 'is_public' => true],

            // Social Settings
            ['setting_key' => 'facebook_url', 'setting_value' => 'https://facebook.com/finallookbarber', 'setting_type' => 'string', 'description' => 'Facebook Page URL', 'is_public' => true],
            ['setting_key' => 'instagram_url', 'setting_value' => 'https://instagram.com/finallookbarber', 'setting_type' => 'string', 'description' => 'Instagram Profile URL', 'is_public' => true],
            ['setting_key' => 'tiktok_url', 'setting_value' => 'https://tiktok.com/@finallookbarber', 'setting_type' => 'string', 'description' => 'TikTok Profile URL', 'is_public' => true],

            // Appointment Rules
            ['setting_key' => 'appointment_booking_enabled', 'setting_value' => '1', 'setting_type' => 'boolean', 'description' => 'Enable Online Appointment Booking', 'is_public' => true],
            ['setting_key' => 'minimum_booking_notice_hours', 'setting_value' => '2', 'setting_type' => 'integer', 'description' => 'Minimum Booking Notice (Hours)', 'is_public' => true],
            ['setting_key' => 'maximum_booking_days', 'setting_value' => '60', 'setting_type' => 'integer', 'description' => 'Maximum Booking Days in Advance', 'is_public' => true],
            ['setting_key' => 'cancellation_allowed', 'setting_value' => '1', 'setting_type' => 'boolean', 'description' => 'Allow Customer Cancellation', 'is_public' => true],
            ['setting_key' => 'cancellation_notice_hours', 'setting_value' => '4', 'setting_type' => 'integer', 'description' => 'Cancellation Notice Required (Hours)', 'is_public' => true],
            ['setting_key' => 'default_buffer_minutes', 'setting_value' => '5', 'setting_type' => 'integer', 'description' => 'Default Appointment Buffer (Minutes)', 'is_public' => true],

            // Email SMTP Settings
            ['setting_key' => 'smtp_host', 'setting_value' => 'smtp.mailtrap.io', 'setting_type' => 'string', 'description' => 'SMTP Host', 'is_public' => false],
            ['setting_key' => 'smtp_port', 'setting_value' => '2525', 'setting_type' => 'integer', 'description' => 'SMTP Port', 'is_public' => false],
            ['setting_key' => 'smtp_username', 'setting_value' => '', 'setting_type' => 'string', 'description' => 'SMTP Username', 'is_public' => false],
            ['setting_key' => 'smtp_password', 'setting_value' => '', 'setting_type' => 'string', 'description' => 'SMTP Password', 'is_public' => false],
            ['setting_key' => 'smtp_encryption', 'setting_value' => 'tls', 'setting_type' => 'string', 'description' => 'SMTP Encryption', 'is_public' => false],
            ['setting_key' => 'mail_from_address', 'setting_value' => 'booking@finallookbarbers.com', 'setting_type' => 'string', 'description' => 'From Email Address', 'is_public' => true],
            ['setting_key' => 'mail_from_name', 'setting_value' => 'The Finallook Barber Shop', 'setting_type' => 'string', 'description' => 'From Email Name', 'is_public' => true],
        ];

        foreach ($settings as $s) {
            Setting::firstOrCreate(['setting_key' => $s['setting_key']], $s);
        }
    }
}
