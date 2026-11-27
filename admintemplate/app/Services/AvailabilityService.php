<?php

namespace App\Services;

use App\Models\Appointment;
use App\Models\MasterWorkingHour;
use App\Models\Role;
use App\Models\Service;
use App\Models\Setting;
use App\Models\StoreDay;
use App\Models\StoreWorkingHour;
use App\Models\User;
use Carbon\Carbon;

class AvailabilityService
{
    /**
     * Check if a specific date is open for the store and/or master barber.
     */
    public function isDateOpen(string $dateString, ?int $masterId = null): array
    {
        $date = Carbon::parse($dateString);
        $dayOfWeek = $date->dayOfWeek; // 0=Sunday, 1=Monday...

        // 1. Check Store weekly operating hours
        $storeHours = StoreWorkingHour::where('day_of_week', $dayOfWeek)->first();
        if (!$storeHours || !$storeHours->is_open) {
            return [
                'is_open' => false,
                'reason' => 'Store is closed on ' . $date->format('l') . 's.',
            ];
        }

        // 2. Check Store schedule exceptions / holidays
        $storeException = StoreDay::where('owner_type', 'STORE')
            ->where('status', 'Active')
            ->where(function ($q) use ($dateString) {
                $q->where('from_date', '<=', $dateString)
                  ->where('to_date', '>=', $dateString);
            })->first();

        if ($storeException) {
            return [
                'is_open' => false,
                'reason' => 'Store Holiday: ' . ($storeException->description ?: 'Closed'),
            ];
        }

        // 3. If masterId specified, check Master working hours & time off
        if ($masterId) {
            $masterHours = MasterWorkingHour::where('master_id', $masterId)
                ->where('day_of_week', $dayOfWeek)
                ->first();

            if ($masterHours && !$masterHours->is_working) {
                return [
                    'is_open' => false,
                    'reason' => 'Barber is not working on ' . $date->format('l') . 's.',
                ];
            }

            $masterTimeOff = StoreDay::where('owner_type', 'MASTER')
                ->where('owner_id', $masterId)
                ->where('status', 'Active')
                ->where(function ($q) use ($dateString) {
                    $q->where('from_date', '<=', $dateString)
                      ->where('to_date', '>=', $dateString);
                })->first();

            if ($masterTimeOff) {
                return [
                    'is_open' => false,
                    'reason' => 'Barber Day Off: ' . ($masterTimeOff->description ?: 'On Leave'),
                ];
            }
        }

        return [
            'is_open' => true,
            'reason' => 'Open',
        ];
    }

    /**
     * Get available time slots for a service and master (or any master) on a specific date.
     */
    public function getAvailableSlots(int $serviceId, ?int $masterId, string $dateString): array
    {
        $date = Carbon::parse($dateString);
        $dayOfWeek = $date->dayOfWeek; // 0=Sunday, 1=Monday...

        // 1. Verify Store is open on this day
        $dateCheck = $this->isDateOpen($dateString, $masterId);
        if (!$dateCheck['is_open']) {
            return [
                'available' => false,
                'reason' => $dateCheck['reason'],
                'slots' => [],
            ];
        }

        $storeHours = StoreWorkingHour::where('day_of_week', $dayOfWeek)->first();

        // 2. Fetch target Service
        $service = Service::where('id', $serviceId)->where('status', 'Active')->first();
        if (!$service) {
            return [
                'available' => false,
                'reason' => 'Selected service is invalid or inactive.',
                'slots' => [],
            ];
        }

        $serviceDuration = $service->duration_minutes;
        $defaultBuffer = (int) Setting::getValue('default_buffer_minutes', 5);
        $serviceBuffer = $service->buffer_minutes > 0 ? $service->buffer_minutes : $defaultBuffer;
        $totalSlotDuration = $serviceDuration + $serviceBuffer;

        // 3. Determine Candidate Masters
        $candidateMasters = [];
        $masterRole = Role::where('slug', 'master')->first();

        if ($masterId) {
            $master = User::where('id', $masterId)
                ->where(function ($q) use ($masterRole) {
                    $q->where('role_id', $masterRole->id ?? 4)
                      ->orWhereHas('masterProfile');
                })
                ->where('status', 'Active')
                ->first();

            if (!$master) {
                return [
                    'available' => false,
                    'reason' => 'Selected barber is unavailable or inactive.',
                    'slots' => [],
                ];
            }

            // Check if Master offers this service
            $assignedCount = $master->assignedServices()->count();
            if ($assignedCount > 0 && !$master->assignedServices()->where('services.id', $serviceId)->exists()) {
                return [
                    'available' => false,
                    'reason' => 'Selected barber does not perform this service.',
                    'slots' => [],
                ];
            }

            $candidateMasters = [$master];
        } else {
            $allMasters = User::where(function ($q) use ($masterRole) {
                    $q->where('role_id', $masterRole->id ?? 4)
                      ->orWhereHas('masterProfile');
                })
                ->where('status', 'Active')
                ->get();

            $candidateMasters = $allMasters->filter(function ($m) use ($serviceId) {
                $assignedCount = $m->assignedServices()->count();
                if ($assignedCount === 0) {
                    return true;
                }
                return $m->assignedServices->contains('id', $serviceId);
            })->values()->all();

            if (empty($candidateMasters)) {
                return [
                    'available' => false,
                    'reason' => 'No active barbers available for this service.',
                    'slots' => [],
                ];
            }
        }

        // 4. Generate candidate time slots between store opening and closing time (in 15 min increments)
        $storeOpen = Carbon::parse($dateString . ' ' . $storeHours->opening_time);
        $storeClose = Carbon::parse($dateString . ' ' . $storeHours->closing_time);

        $timeSlots = [];
        $currentSlot = $storeOpen->copy();

        while ($currentSlot->copy()->addMinutes($serviceDuration)->lte($storeClose)) {
            $slotStartTimeStr = $currentSlot->format('H:i:s');
            $slotEndTimeStr = $currentSlot->copy()->addMinutes($serviceDuration)->format('H:i:s');

            $availableMasterForSlot = null;

            foreach ($candidateMasters as $m) {
                if ($this->isMasterAvailable($m->id, $dateString, $dayOfWeek, $slotStartTimeStr, $slotEndTimeStr, $totalSlotDuration)) {
                    $availableMasterForSlot = $m;
                    break;
                }
            }

            if ($availableMasterForSlot) {
                $timeSlots[] = [
                    'time' => $currentSlot->format('g:i A'),
                    'start_time' => $slotStartTimeStr,
                    'end_time' => $slotEndTimeStr,
                    'master_id' => $availableMasterForSlot->id,
                    'master_name' => $availableMasterForSlot->full_name,
                ];
            }

            $currentSlot->addMinutes(15);
        }

        return [
            'available' => true,
            'date' => $dateString,
            'service_id' => $serviceId,
            'service_name' => $service->name,
            'duration_minutes' => $serviceDuration,
            'slots' => $timeSlots,
        ];
    }

    /**
     * Helper to check if a specific master is available for a given time window.
     */
    public function isMasterAvailable(int $masterId, string $dateString, int $dayOfWeek, string $startTimeStr, string $endTimeStr, int $totalSlotDuration): bool
    {
        // 1. Check Master working hours for day of week
        $masterHours = MasterWorkingHour::where('master_id', $masterId)
            ->where('day_of_week', $dayOfWeek)
            ->first();

        if ($masterHours) {
            if (!$masterHours->is_working) {
                return false;
            }
            $masterOpenStr = $masterHours->opening_time;
            $masterCloseStr = $masterHours->closing_time;
        } else {
            $storeHours = StoreWorkingHour::where('day_of_week', $dayOfWeek)->first();
            if (!$storeHours || !$storeHours->is_open) {
                return false;
            }
            $masterOpenStr = $storeHours->opening_time;
            $masterCloseStr = $storeHours->closing_time;
        }

        $slotStart = Carbon::parse($dateString . ' ' . $startTimeStr);
        $slotEnd = Carbon::parse($dateString . ' ' . $endTimeStr);
        $masterOpen = Carbon::parse($dateString . ' ' . $masterOpenStr);
        $masterClose = Carbon::parse($dateString . ' ' . $masterCloseStr);

        if ($slotStart->lt($masterOpen) || $slotEnd->gt($masterClose)) {
            return false;
        }

        // 2. Check Master schedule exceptions / time off
        $masterTimeOff = StoreDay::where('owner_type', 'MASTER')
            ->where('owner_id', $masterId)
            ->where('status', 'Active')
            ->where(function ($q) use ($dateString) {
                $q->where('from_date', '<=', $dateString)
                  ->where('to_date', '>=', $dateString);
            })->exists();

        if ($masterTimeOff) {
            return false;
        }

        // 3. Check overlapping existing non-cancelled appointments (including buffer time)
        $defaultBuffer = (int) Setting::getValue('default_buffer_minutes', 5);

        $overlapping = Appointment::where('master_id', $masterId)
            ->whereDate('appointment_date', $dateString)
            ->whereNotIn('status', ['Cancelled'])
            ->get()
            ->filter(function ($appt) use ($dateString, $startTimeStr, $endTimeStr, $defaultBuffer) {
                $existingStart = Carbon::parse($dateString . ' ' . $appt->start_time);
                $existingDuration = $appt->duration_minutes ?: 30;
                $existingEnd = $existingStart->copy()->addMinutes($existingDuration + $defaultBuffer);

                $proposedStart = Carbon::parse($dateString . ' ' . $startTimeStr);
                $proposedEnd = Carbon::parse($dateString . ' ' . $endTimeStr);

                // Overlap check: proposedStart < existingEnd AND proposedEnd > existingStart
                return $proposedStart->lt($existingEnd) && $proposedEnd->gt($existingStart);
            })->isNotEmpty();

        return !$overlapping;
    }
}
