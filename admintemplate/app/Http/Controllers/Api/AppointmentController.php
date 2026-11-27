<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use App\Models\AppointmentService as AppointmentServiceModel;
use App\Models\Service;
use App\Services\AppointmentBookingService;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Exception;

class AppointmentController extends Controller
{
    protected AppointmentBookingService $appointmentBookingService;

    public function __construct(AppointmentBookingService $appointmentBookingService)
    {
        $this->appointmentBookingService = $appointmentBookingService;
    }

    public function index(Request $request): JsonResponse
    {
        // Auto-complete past appointments whose date/time has passed
        $nowDate = now()->toDateString();
        $nowTime = now()->toTimeString();

        Appointment::whereIn('status', ['Pending', 'Confirmed', 'In Progress'])
            ->where(function ($q) use ($nowDate, $nowTime) {
                $q->whereDate('appointment_date', '<', $nowDate)
                  ->orWhere(function ($q2) use ($nowDate, $nowTime) {
                      $q2->whereDate('appointment_date', '=', $nowDate)
                         ->where('end_time', '<=', $nowTime);
                  });
            })
            ->update([
                'status' => 'Completed',
                'completed_at' => now(),
            ]);

        $query = Appointment::with(['customer', 'master', 'appointmentServices', 'creator', 'updater']);

        if ($request->filled('status')) {
            if ($request->status === 'Upcoming') {
                $query->whereIn('status', ['Pending', 'Confirmed', 'In Progress'])
                      ->where(function ($q) use ($nowDate, $nowTime) {
                          $q->whereDate('appointment_date', '>', $nowDate)
                            ->orWhere(function ($q2) use ($nowDate, $nowTime) {
                                $q2->whereDate('appointment_date', '=', $nowDate)
                                   ->where('end_time', '>', $nowTime);
                            });
                      });
            } else {
                $query->where('status', $request->status);
            }
        }

        if ($request->filled('master_id')) {
            $query->where('master_id', $request->master_id);
        }

        if ($request->filled('customer_id')) {
            $query->where('customer_id', $request->customer_id);
        }

        if ($request->filled('date')) {
            $query->whereDate('appointment_date', $request->date);
        }

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('appointment_number', 'like', "%{$search}%")
                  ->orWhereHas('customer', function ($cq) use ($search) {
                      $cq->where('first_name', 'like', "%{$search}%")
                         ->orWhere('last_name', 'like', "%{$search}%")
                         ->orWhere('email', 'like', "%{$search}%")
                         ->orWhere('phone', 'like', "%{$search}%");
                  });
            });
        }

        // Sort upcoming appointments chronologically by date and start_time
        $appointments = $query->orderBy('appointment_date', 'asc')
            ->orderBy('start_time', 'asc')
            ->paginate($request->get('per_page', 50));

        return response()->json($appointments);
    }

    public function store(Request $request): JsonResponse
    {
        // Sanitize master_id if string "null", "0", 0, or empty
        if ($request->has('master_id')) {
            $rawMaster = $request->input('master_id');
            if ($rawMaster === 'null' || $rawMaster === '0' || $rawMaster === 0 || empty($rawMaster)) {
                $request->merge(['master_id' => null]);
            }
        }

        $validated = $request->validate([
            'service_id' => 'required|exists:services,id',
            'master_id' => 'required|exists:users,id', // Force specific master barber selection
            'appointment_date' => 'required|date',
            'start_time' => 'required',
            'customer_first_name' => 'required|string|max:100',
            'customer_last_name' => 'required|string|max:100',
            'customer_email' => 'required|email',
            'customer_phone' => 'required|string|max:30',
            'customer_notes' => 'nullable|string',
            'admin_notes' => 'nullable|string',
            'status' => 'nullable|in:Pending,Confirmed,In Progress,Completed,Cancelled,No Show',
        ]);

        $validated['created_by'] = $request->user()->id;

        try {
            $appointment = $this->appointmentBookingService->bookAppointment($validated);

            return response()->json([
                'message' => 'Appointment booked successfully.',
                'appointment' => $appointment,
            ], 201);
        } catch (Exception $e) {
            return response()->json([
                'message' => $e->getMessage(),
            ], 422);
        }
    }

    public function show(int $id): JsonResponse
    {
        $appointment = Appointment::with(['customer', 'master', 'appointmentServices', 'creator', 'updater'])->findOrFail($id);
        return response()->json($appointment);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $appointment = Appointment::findOrFail($id);

        if ($request->has('master_id')) {
            $rawMaster = $request->input('master_id');
            if ($rawMaster === 'null' || $rawMaster === '0' || $rawMaster === 0 || empty($rawMaster)) {
                $request->merge(['master_id' => null]);
            }
        }

        $validated = $request->validate([
            'service_id' => 'sometimes|required|exists:services,id',
            'master_id' => 'sometimes|required|exists:users,id',
            'appointment_date' => 'sometimes|required|date',
            'start_time' => 'sometimes|required',
            'customer_first_name' => 'sometimes|required|string|max:100',
            'customer_last_name' => 'sometimes|required|string|max:100',
            'customer_email' => 'sometimes|required|email',
            'customer_phone' => 'sometimes|required|string|max:30',
            'customer_notes' => 'nullable|string',
            'admin_notes' => 'nullable|string',
            'status' => 'nullable|in:Pending,Confirmed,In Progress,Completed,Cancelled,No Show',
        ]);

        // Update Customer Record
        if ($appointment->customer) {
            $appointment->customer->update([
                'first_name' => $validated['customer_first_name'] ?? $appointment->customer->first_name,
                'last_name' => $validated['customer_last_name'] ?? $appointment->customer->last_name,
                'email' => $validated['customer_email'] ?? $appointment->customer->email,
                'phone' => $validated['customer_phone'] ?? $appointment->customer->phone,
            ]);
        }

        if (isset($validated['service_id'])) {
            $service = Service::findOrFail($validated['service_id']);
            $startTimeStr = Carbon::parse($validated['start_time'] ?? $appointment->start_time)->format('H:i:s');
            $endTimeStr = Carbon::parse($startTimeStr)->addMinutes($service->duration_minutes)->format('H:i:s');

            $validated['duration_minutes'] = $service->duration_minutes;
            $validated['subtotal'] = $service->price;
            $validated['total_amount'] = $service->price;
            $validated['start_time'] = $startTimeStr;
            $validated['end_time'] = $endTimeStr;

            $appointment->appointmentServices()->delete();
            AppointmentServiceModel::create([
                'appointment_id' => $appointment->id,
                'service_id' => $service->id,
                'service_name' => $service->name,
                'duration_minutes' => $service->duration_minutes,
                'unit_price' => $service->price,
                'quantity' => 1,
                'subtotal' => $service->price,
            ]);
        }

        $validated['updated_by'] = $request->user()->id;
        $appointment->update($validated);

        return response()->json([
            'message' => 'Appointment updated successfully.',
            'appointment' => $appointment->fresh(['customer', 'master', 'appointmentServices', 'creator', 'updater']),
        ]);
    }

    public function updateStatus(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'status' => 'required|in:Pending,Confirmed,In Progress,Completed,Cancelled,No Show',
            'cancellation_reason' => 'nullable|string',
            'admin_notes' => 'nullable|string',
        ]);

        $appointment = Appointment::findOrFail($id);
        $updateData = ['status' => $validated['status']];

        if ($validated['status'] === 'Cancelled') {
            $updateData['cancelled_at'] = now();
            $updateData['cancelled_by'] = $request->user()->id;
            $updateData['cancellation_reason'] = $validated['cancellation_reason'] ?? null;
        }

        if ($validated['status'] === 'Completed') {
            $updateData['completed_at'] = now();
        }

        if (isset($validated['admin_notes'])) {
            $updateData['admin_notes'] = $validated['admin_notes'];
        }

        $updateData['updated_by'] = $request->user()->id;
        $appointment->update($updateData);

        return response()->json([
            'message' => "Appointment status updated to {$validated['status']}.",
            'appointment' => $appointment->fresh(['customer', 'master', 'appointmentServices', 'creator', 'updater']),
        ]);
    }

    public function destroy(int $id): JsonResponse
    {
        $appointment = Appointment::findOrFail($id);
        $appointment->delete();

        return response()->json(['message' => 'Appointment soft deleted successfully.']);
    }
}
