<?php

namespace Database\Seeders;

use App\Models\Role;
use App\Models\Service;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ServiceSeeder extends Seeder
{
    public function run(): void
    {
        $services = [
            [
                'name' => 'Classic Haircut',
                'slug' => 'classic-haircut',
                'duration_minutes' => 30,
                'price' => 35.00,
                'buffer_minutes' => 5,
                'description' => 'Precision haircut including shampoo, hot towel neck shave, and style.',
                'photo' => '/images/img_1.jpg',
                'display_order' => 1,
                'status' => 'Active',
            ],
            [
                'name' => 'Beard Trim & Sculpting',
                'slug' => 'beard-trim-sculpting',
                'duration_minutes' => 20,
                'price' => 25.00,
                'buffer_minutes' => 5,
                'description' => 'Expert beard shaping, razor line-up, conditioning oil, and hot towel service.',
                'photo' => '/images/img_2.jpg',
                'display_order' => 2,
                'status' => 'Active',
            ],
            [
                'name' => 'Haircut + Beard Trim',
                'slug' => 'haircut-beard-trim',
                'duration_minutes' => 45,
                'price' => 55.00,
                'buffer_minutes' => 10,
                'description' => 'The ultimate combo: custom haircut with full beard sculpting and hot towel treatment.',
                'photo' => '/images/img_3.jpg',
                'display_order' => 3,
                'status' => 'Active',
            ],
            [
                'name' => 'Luxury Hot Towel Shave',
                'slug' => 'luxury-hot-towel-shave',
                'duration_minutes' => 40,
                'price' => 45.00,
                'buffer_minutes' => 5,
                'description' => 'Traditional straight razor shave with essential oils, multi-stage hot towels, and moisturizing balm.',
                'photo' => '/images/img_4.jpg',
                'display_order' => 4,
                'status' => 'Active',
            ],
            [
                'name' => 'Kids Haircut (Under 12)',
                'slug' => 'kids-haircut',
                'duration_minutes' => 25,
                'price' => 25.00,
                'buffer_minutes' => 5,
                'description' => 'Gentle and stylish haircut tailored for kids under 12 years old.',
                'photo' => '/images/img_5.jpg',
                'display_order' => 5,
                'status' => 'Active',
            ],
        ];

        $createdServices = [];
        foreach ($services as $s) {
            $createdServices[] = Service::firstOrCreate(['slug' => $s['slug']], $s);
        }

        // Assign Services to Masters
        $masterRole = Role::where('slug', 'master')->first();
        if ($masterRole) {
            $masters = User::where('role_id', $masterRole->id)->get();
            foreach ($masters as $master) {
                // Attach all services to masters
                $master->assignedServices()->sync(collect($createdServices)->pluck('id')->toArray());
            }
        }
    }
}
