<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\ContactInquiryAdminMail;
use App\Mail\ContactInquiryConfirmationMail;
use App\Models\ContactMessage;
use App\Models\Review;
use App\Models\Role;
use App\Models\Service;
use App\Models\Setting;
use App\Models\User;
use App\Services\AppointmentBookingService;
use App\Services\AvailabilityService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Exception;

class PublicBookingController extends Controller
{
    protected AvailabilityService $availabilityService;
    protected AppointmentBookingService $appointmentBookingService;

    public function __construct(AvailabilityService $availabilityService, AppointmentBookingService $appointmentBookingService)
    {
        $this->availabilityService = $availabilityService;
        $this->appointmentBookingService = $appointmentBookingService;
    }

    public function getServices(): JsonResponse
    {
        $services = Service::where('status', 'Active')
            ->orderBy('display_order', 'asc')
            ->get();

        return response()->json($services);
    }

    public function getMasters(): JsonResponse
    {
        $masterRole = Role::where('slug', 'master')->first();
        $masters = User::where('role_id', $masterRole->id ?? 4)
            ->where('status', 'Active')
            ->with(['masterProfile', 'assignedServices'])
            ->get()
            ->sortBy('masterProfile.display_order')
            ->values();

        return response()->json($masters);
    }

    public function checkAvailability(Request $request): JsonResponse
    {
        $request->validate([
            'service_id' => 'required|exists:services,id',
            'date' => 'required|date',
            'master_id' => 'required|integer',
        ]);

        $masterId = (int)$request->master_id;

        $result = $this->availabilityService->getAvailableSlots(
            (int)$request->service_id,
            $masterId,
            $request->date
        );

        return response()->json($result);
    }

    public function bookAppointment(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'service_id' => 'required|exists:services,id',
            'master_id' => 'required|exists:users,id',
            'appointment_date' => 'required|date',
            'start_time' => 'required',
            'customer_first_name' => 'required|string|max:100',
            'customer_last_name' => 'required|string|max:100',
            'customer_email' => 'required|email',
            'customer_phone' => 'required|string|max:30',
            'customer_notes' => 'nullable|string',
        ]);

        try {
            $appointment = $this->appointmentBookingService->bookAppointment($validated);

            return response()->json([
                'success' => true,
                'message' => 'Appointment booked successfully!',
                'appointment' => [
                    'appointment_number' => $appointment->appointment_number,
                    'date' => $appointment->appointment_date->format('F d, Y'),
                    'time' => date('g:i A', strtotime($appointment->start_time)),
                    'duration' => $appointment->duration_minutes . ' Minutes',
                    'price' => '$' . number_format($appointment->total_amount, 2),
                    'customer_name' => $appointment->customer->full_name,
                    'master_name' => $appointment->master ? $appointment->master->full_name : 'Barber',
                    'service_name' => $appointment->appointmentServices->first() ? $appointment->appointmentServices->first()->service_name : 'Haircut',
                ],
            ], 201);
        } catch (Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage(),
            ], 422);
        }
    }

    public function getReviews(): JsonResponse
    {
        $reviews = Review::where('status', 'Approved')
            ->with(['customer', 'master'])
            ->orderBy('id', 'desc')
            ->get();

        $totalReviews = $reviews->count();
        $avgRating = $totalReviews > 0 ? round($reviews->avg('rating'), 1) : 5.0;

        return response()->json([
            'average_rating' => $avgRating,
            'total_reviews' => $totalReviews,
            'reviews' => $reviews,
        ]);
    }

    public function submitReview(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'first_name' => 'required|string|max:100',
            'last_name' => 'required|string|max:100',
            'email' => 'required|email',
            'phone' => 'nullable|string|max:30',
            'master_id' => 'nullable|exists:users,id',
            'rating' => 'required|integer|between:1,5',
            'review' => 'required|string|min:5',
        ]);

        $customer = $this->appointmentBookingService->getOrCreateCustomer([
            'first_name' => $validated['first_name'],
            'last_name' => $validated['last_name'],
            'email' => $validated['email'],
            'phone' => $validated['phone'] ?? '',
        ]);

        $review = Review::create([
            'customer_id' => $customer->id,
            'master_id' => $validated['master_id'] ?? null,
            'rating' => $validated['rating'],
            'review' => $validated['review'],
            'status' => 'Pending',
        ]);

        return response()->json([
            'message' => 'Thank you for your review! It will be published after review approval.',
            'review' => $review,
        ], 201);
    }

    public function submitContact(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:150',
            'email' => 'required|email',
            'phone' => 'nullable|string|max:30',
            'subject' => 'required|string|max:200',
            'message' => 'required|string',
        ]);

        $contact = ContactMessage::create($validated);

        // Fetch Admin Info Email from Settings table
        $infoEmail = Setting::where('setting_key', 'info_email')->value('setting_value')
                  ?? Setting::where('setting_key', 'admin_email')->value('setting_value')
                  ?? 'admin@barbershop.com';

        // Send Email to Admin and Confirmation Email to Customer
        try {
            Mail::to($infoEmail)->send(new ContactInquiryAdminMail($contact));
            Mail::to($contact->email)->send(new ContactInquiryConfirmationMail($contact));
        } catch (Exception $e) {
            // Log mail error if any
        }

        return response()->json([
            'success' => true,
            'message' => 'Thank you for contacting Final Look Barbershop! We have received your inquiry and sent a confirmation email to your address. Our team will respond within 24 hours.',
            'contact' => $contact,
        ], 201);
    }

    public function getSettings(): JsonResponse
    {
        $publicSettings = Setting::where('is_public', true)->get()->pluck('setting_value', 'setting_key');
        return response()->json($publicSettings);
    }
}
