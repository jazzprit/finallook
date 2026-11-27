<?php

namespace Database\Seeders;

use App\Models\MasterProfile;
use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $superAdminRole = Role::where('slug', 'super-admin')->first();
        $managerRole = Role::where('slug', 'manager')->first();
        $receptionistRole = Role::where('slug', 'receptionist')->first();
        $masterRole = Role::where('slug', 'master')->first();

        // 1. Super Admin
        User::firstOrCreate([
            'email' => 'admin@barbershop.com',
        ], [
            'role_id' => $superAdminRole->id,
            'first_name' => 'Super',
            'last_name' => 'Admin',
            'phone' => '604-555-0001',
            'password' => Hash::make('password123'),
            'status' => 'Active',
        ]);

        // 2. Manager
        User::firstOrCreate([
            'email' => 'manager@barbershop.com',
        ], [
            'role_id' => $managerRole->id,
            'first_name' => 'John',
            'last_name' => 'Manager',
            'phone' => '604-555-0002',
            'password' => Hash::make('password123'),
            'status' => 'Active',
        ]);

        // 3. Receptionist
        User::firstOrCreate([
            'email' => 'receptionist@barbershop.com',
        ], [
            'role_id' => $receptionistRole->id,
            'first_name' => 'Jane',
            'last_name' => 'Smith',
            'phone' => '604-555-0003',
            'password' => Hash::make('password123'),
            'status' => 'Active',
        ]);

        // 4. Masters
        $masters = [
            [
                'first_name' => 'Mike',
                'last_name' => 'Brown',
                'email' => 'mike@barbershop.com',
                'phone' => '604-555-1001',
                'photo' => '/images/person_1.jpg',
                'bio' => 'Master barber specializing in classic fades, beard sculpting, and luxury hot towel shaves with 8 years of experience.',
                'experience_years' => 8,
                'display_order' => 1,
            ],
            [
                'first_name' => 'David',
                'last_name' => 'Singh',
                'email' => 'david@barbershop.com',
                'phone' => '604-555-1002',
                'photo' => '/images/person_2.jpg',
                'bio' => 'Expert hair stylist & colorist focusing on modern hair trends, pompadours, and beard enhancements.',
                'experience_years' => 6,
                'display_order' => 2,
            ],
            [
                'first_name' => 'Alex',
                'last_name' => 'Rivera',
                'email' => 'alex@barbershop.com',
                'phone' => '604-555-1003',
                'photo' => '/images/person_3.jpg',
                'bio' => 'Precision barber with a passion for clean lineups, razor edges, and custom hair designs.',
                'experience_years' => 10,
                'display_order' => 3,
            ],
        ];

        foreach ($masters as $m) {
            $user = User::firstOrCreate([
                'email' => $m['email'],
            ], [
                'role_id' => $masterRole->id,
                'first_name' => $m['first_name'],
                'last_name' => $m['last_name'],
                'phone' => $m['phone'],
                'photo' => $m['photo'],
                'password' => Hash::make('password123'),
                'status' => 'Active',
            ]);

            MasterProfile::firstOrCreate([
                'user_id' => $user->id,
            ], [
                'bio' => $m['bio'],
                'experience_years' => $m['experience_years'],
                'display_order' => $m['display_order'],
            ]);
        }
    }
}
