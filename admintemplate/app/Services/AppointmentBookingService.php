<?php

namespace App\Services;

use App\Models\Appointment;
use App\Models\AppointmentService as AppointmentServiceModel;
use App\Models\Customer;
use App\Models\Service;
use App\Models\Setting;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Exception;

class AppointmentBookingService
{
    protected AvailabilityService $availabilityService;

    public function __construct(AvailabilityService $availabilityService)
    {
        $this->availabilityService = $availabilityService;
    }

    /**
     * Create or reuse customer by email/phone
     */
    public function getOrCreateCustomer(array $customerData): Customer
    {
        $email = trim(strtolower($customerData['email'] ?? ''));
        $phone = trim($customerData['phone'] ?? '');

        // Attempt duplicate lookup by email or phone
        $existing = Customer::where('email', $email)
            ->orWhere(function ($q) use ($phone) {
                if (!empty($phone)) {
                    $q->where('phone', $phone);
                }
            })->first();

        if ($existing) {
            // Update customer details if provided
            $existing->update([
                'first_name' => $customerData['first_name'] ?? $existing->first_name,
                'last_name' => $customerData['last_name'] ?? $existing->last_name,
                'phone' => $phone ?: $existing->phone,
            ]);
            return $existing;
        }

        return Customer::create([
            'first_name' => $customerData['first_name'],
            'last_name' => $customerData['last_name'],
            'email' => $email,
            'phone' => $phone,
            'status' => 'Active',
            'notes' => $customerData['notes'] ?? null,
        ]);
    }

    /**
     * Book an appointment securely inside DB transaction with double-booking lock.
     */
    public function bookAppointment(array $data): Appointment
    {
        return DB::transaction(function () use ($data) {
            $service = Service::where('id', $data['service_id'])->where('status', 'Active')->firstOrFail();
            $dateString = Carbon::parse($data['appointment_date'])->toDateString();
            $startTimeStr = Carbon::parse($data['start_time'])->format('H:i:s');
            $endTimeStr = Carbon::parse($startTimeStr)->addMinutes($service->duration_minutes)->format('H:i:s');

            // Resolve Master ID if "Any Available Master" was selected (master_id is null or 0)
            $masterId = !empty($data['master_id']) ? (int)$data['master_id'] : null;

            if (!$masterId) {
                // Find first available master for this slot
                $availableSlots = $this->availabilityService->getAvailableSlots($service->id, null, $dateString);
                $matchingSlot = collect($availableSlots['slots'] ?? [])->firstWhere('start_time', $startTimeStr);

                if (!$matchingSlot) {
                    throw new Exception('No available barber found for the selected time slot.');
                }
                $masterId = $matchingSlot['master_id'];
            }

            // Lock and re-verify double-booking protection
            $dayOfWeek = Carbon::parse($dateString)->dayOfWeek;
            $defaultBuffer = (int) Setting::getValue('default_buffer_minutes', 5);
            $serviceBuffer = $service->buffer_minutes > 0 ? $service->buffer_minutes : $defaultBuffer;
            $totalDuration = $service->duration_minutes + $serviceBuffer;

            $isAvailable = $this->availabilityService->isMasterAvailable(
                $masterId,
                $dateString,
                $dayOfWeek,
                $startTimeStr,
                $endTimeStr,
                $totalDuration
            );

            if (!$isAvailable) {
                throw new Exception('The selected barber/time slot is no longer available. Please select another time.');
            }

            // Get or create customer record
            $customer = $this->getOrCreateCustomer([
                'first_name' => $data['customer_first_name'],
                'last_name' => $data['customer_last_name'],
                'email' => $data['customer_email'],
                'phone' => $data['customer_phone'],
                'notes' => $data['customer_notes'] ?? null,
            ]);

            // Generate unique appointment number BAR-YYYYMMDD-XXXX
            $datePrefix = Carbon::parse($dateString)->format('Ymd');
            $dailyCount = Appointment::whereDate('created_at', Carbon::today())->count() + 1;
            $appointmentNumber = 'BAR-' . $datePrefix . '-' . str_pad($dailyCount, 4, '0', STR_PAD_LEFT);

            // Create Appointment Record
            $appointment = Appointment::create([
                'appointment_number' => $appointmentNumber,
                'customer_id' => $customer->id,
                'master_id' => $masterId,
                'appointment_date' => $dateString,
                'start_time' => $startTimeStr,
                'end_time' => $endTimeStr,
                'duration_minutes' => $service->duration_minutes,
                'subtotal' => $service->price,
                'discount_amount' => 0.00,
                'tax_amount' => 0.00,
                'total_amount' => $service->price,
                'status' => $data['status'] ?? 'Confirmed',
                'customer_notes' => $data['customer_notes'] ?? null,
                'admin_notes' => $data['admin_notes'] ?? null,
                'created_by' => $data['created_by'] ?? null,
            ]);

            // Snapshot Service details into appointment_services table
            AppointmentServiceModel::create([
                'appointment_id' => $appointment->id,
                'service_id' => $service->id,
                'service_name' => $service->name,
                'duration_minutes' => $service->duration_minutes,
                'unit_price' => $service->price,
                'quantity' => 1,
                'subtotal' => $service->price,
            ]);

            return $appointment->load(['customer', 'master', 'appointmentServices']);
        });
    }
}
