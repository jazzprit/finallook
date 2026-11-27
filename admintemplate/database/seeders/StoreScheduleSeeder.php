<?php

namespace Database\Seeders;

use App\Models\MasterWorkingHour;
use App\Models\Role;
use App\Models\StoreWorkingHour;
use App\Models\User;
use Illuminate\Database\Seeder;

class StoreScheduleSeeder extends Seeder
{
    public function run(): void
    {
        // Default Store Working Hours: Mon-Sat 09:00 - 18:00, Sun Closed
        $weekDays = [
            0 => ['is_open' => false, 'opening_time' => '09:00:00', 'closing_time' => '18:00:00'], // Sunday
            1 => ['is_open' => true,  'opening_time' => '09:00:00', 'closing_time' => '18:00:00'], // Monday
            2 => ['is_open' => true,  'opening_time' => '09:00:00', 'closing_time' => '18:00:00'], // Tuesday
            3 => ['is_open' => true,  'opening_time' => '09:00:00', 'closing_time' => '18:00:00'], // Wednesday
            4 => ['is_open' => true,  'opening_time' => '09:00:00', 'closing_time' => '20:00:00'], // Thursday
            5 => ['is_open' => true,  'opening_time' => '09:00:00', 'closing_time' => '20:00:00'], // Friday
            6 => ['is_open' => true,  'opening_time' => '09:00:00', 'closing_time' => '17:00:00'], // Saturday
        ];

        foreach ($weekDays as $day => $schedule) {
            StoreWorkingHour::firstOrCreate([
                'day_of_week' => $day,
            ], $schedule);
        }

        // Set Default Working Hours for each Master
        $masterRole = Role::where('slug', 'master')->first();
        if ($masterRole) {
            $masters = User::where('role_id', $masterRole->id)->get();
            foreach ($masters as $master) {
                foreach ($weekDays as $day => $schedule) {
                    MasterWorkingHour::firstOrCreate([
                        'master_id' => $master->id,
                        'day_of_week' => $day,
                    ], [
                        'is_working' => $schedule['is_open'],
                        'opening_time' => $schedule['opening_time'],
                        'closing_time' => $schedule['closing_time'],
                    ]);
                }
            }
        }
    }
}
