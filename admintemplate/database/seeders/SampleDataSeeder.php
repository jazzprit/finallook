<?php

namespace Database\Seeders;

use App\Models\Appointment;
use App\Models\AppointmentService;
use App\Models\Customer;
use App\Models\Review;
use App\Models\Role;
use App\Models\Service;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Database\Seeder;

class SampleDataSeeder extends Seeder
{
    public function run(): void
    {
        // Create Sample Customers
        $customersData = [
            ['first_name' => 'John', 'last_name' => 'Smith', 'email' => 'john.smith@example.com', 'phone' => '604-555-1234', 'notes' => 'Prefers low fade haircuts'],
            ['first_name' => 'Robert', 'last_name' => 'Johnson', 'email' => 'robert.j@example.com', 'phone' => '604-555-5678', 'notes' => 'Likes beard trim with straight razor line'],
            ['first_name' => 'Michael', 'last_name' => 'Williams', 'email' => 'mwilliams@example.com', 'phone' => '604-555-9012', 'notes' => 'Regular customer every 2 weeks'],
            ['first_name' => 'David', 'last_name' => 'Brown', 'email' => 'dbrown@example.com', 'phone' => '604-555-3456', 'notes' => 'Prefers Mike Brown as barber'],
            ['first_name' => 'James', 'last_name' => 'Jones', 'email' => 'jjones@example.com', 'phone' => '604-555-7890', 'notes' => 'First time customer'],
        ];

        $customers = [];
        foreach ($customersData as $c) {
            $customers[] = Customer::firstOrCreate(['email' => $c['email']], $c);
        }

        // Fetch Masters and Services
        $masterRole = Role::where('slug', 'master')->first();
        $masters = User::where('role_id', $masterRole->id)->get();
        $services = Service::where('status', 'Active')->get();

        if ($masters->isNotEmpty() && $services->isNotEmpty() && count($customers) >= 3) {
            $master1 = $masters[0];
            $master2 = $masters->count() > 1 ? $masters[1] : $masters[0];
            $service1 = $services[0]; // Classic Haircut
            $service2 = $services->count() > 2 ? $services[2] : $services[0]; // Haircut + Beard

            // Create Appointments
            $today = Carbon::today();

            // 1. Today Completed Appointment
            $appt1 = Appointment::firstOrCreate([
                'appointment_number' => 'BAR-20260809-0001',
            ], [
                'customer_id' => $customers[0]->id,
                'master_id' => $master1->id,
                'appointment_date' => $today->toDateString(),
                'start_time' => '10:00:00',
                'end_time' => '10:30:00',
                'duration_minutes' => $service1->duration_minutes,
                'subtotal' => $service1->price,
                'total_amount' => $service1->price,
                'status' => 'Completed',
                'completed_at' => $today->copy()->addHours(10),
                'customer_notes' => 'Looking forward to clean cut!',
            ]);

            AppointmentService::firstOrCreate([
                'appointment_id' => $appt1->id,
                'service_id' => $service1->id,
            ], [
                'service_name' => $service1->name,
                'duration_minutes' => $service1->duration_minutes,
                'unit_price' => $service1->price,
                'quantity' => 1,
                'subtotal' => $service1->price,
            ]);

            // 2. Upcoming Confirmed Appointment
            $tomorrow = Carbon::tomorrow();
            $appt2 = Appointment::firstOrCreate([
                'appointment_number' => 'BAR-20260810-0002',
            ], [
                'customer_id' => $customers[1]->id,
                'master_id' => $master2->id,
                'appointment_date' => $tomorrow->toDateString(),
                'start_time' => '14:00:00',
                'end_time' => '14:45:00',
                'duration_minutes' => $service2->duration_minutes,
                'subtotal' => $service2->price,
                'total_amount' => $service2->price,
                'status' => 'Confirmed',
                'customer_notes' => 'Beard sculpting included.',
            ]);

            AppointmentService::firstOrCreate([
                'appointment_id' => $appt2->id,
                'service_id' => $service2->id,
            ], [
                'service_name' => $service2->name,
                'duration_minutes' => $service2->duration_minutes,
                'unit_price' => $service2->price,
                'quantity' => 1,
                'subtotal' => $service2->price,
            ]);

            // 3. Sample Reviews
            Review::firstOrCreate([
                'customer_id' => $customers[0]->id,
                'review' => 'Mike is absolute master at fades! Best barber experience in Vancouver.',
            ], [
                'master_id' => $master1->id,
                'rating' => 5,
                'status' => 'Approved',
                'approved_at' => now(),
            ]);

            Review::firstOrCreate([
                'customer_id' => $customers[1]->id,
                'review' => 'Great atmosphere, super clean shop, and top notch service. Highly recommended!',
            ], [
                'master_id' => $master2->id,
                'rating' => 5,
                'status' => 'Approved',
                'approved_at' => now(),
            ]);

            Review::firstOrCreate([
                'customer_id' => $customers[2]->id,
                'review' => 'Fast, professional haircut. Online booking was seamless!',
            ], [
                'master_id' => null,
                'rating' => 5,
                'status' => 'Approved',
                'approved_at' => now(),
            ]);
        }
    }
}
