<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Customer;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CustomerController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Customer::withCount('appointments');

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('first_name', 'like', "%{$search}%")
                  ->orWhere('last_name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%")
                  ->orWhere('phone', 'like', "%{$search}%");
            });
        }

        $customers = $query->orderBy('id', 'desc')->paginate($request->get('per_page', 15));

        return response()->json($customers);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'first_name' => 'required|string|max:100',
            'last_name' => 'required|string|max:100',
            'email' => 'required|email',
            'phone' => 'required|string|max:30',
            'date_of_birth' => 'nullable|date',
            'gender' => 'nullable|string',
            'status' => 'required|in:Active,Inactive',
            'notes' => 'nullable|string',
        ]);

        // Duplicate Check
        $existing = Customer::where('email', strtolower($validated['email']))
            ->orWhere('phone', $validated['phone'])
            ->first();

        if ($existing) {
            return response()->json([
                'message' => 'A customer record with this email or phone already exists.',
                'duplicate' => true,
                'customer' => $existing,
            ], 409);
        }

        $customer = Customer::create($validated);

        return response()->json([
            'message' => 'Customer created successfully.',
            'customer' => $customer,
        ], 201);
    }

    public function show(int $id): JsonResponse
    {
        $customer = Customer::with(['appointments.master', 'appointments.appointmentServices', 'reviews'])->findOrFail($id);
        return response()->json($customer);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $customer = Customer::findOrFail($id);

        $validated = $request->validate([
            'first_name' => 'required|string|max:100',
            'last_name' => 'required|string|max:100',
            'email' => 'required|email',
            'phone' => 'required|string|max:30',
            'date_of_birth' => 'nullable|date',
            'gender' => 'nullable|string',
            'status' => 'required|in:Active,Inactive',
            'notes' => 'nullable|string',
        ]);

        $customer->update($validated);

        return response()->json([
            'message' => 'Customer updated successfully.',
            'customer' => $customer,
        ]);
    }

    public function destroy(int $id): JsonResponse
    {
        $customer = Customer::findOrFail($id);
        $customer->delete();

        return response()->json(['message' => 'Customer soft deleted successfully.']);
    }

    public function checkDuplicate(Request $request): JsonResponse
    {
        $email = strtolower($request->get('email', ''));
        $phone = $request->get('phone', '');

        $customer = Customer::where(function ($q) use ($email, $phone) {
            if ($email) $q->where('email', $email);
            if ($phone) $q->orWhere('phone', $phone);
        })->first();

        return response()->json([
            'exists' => (bool)$customer,
            'customer' => $customer,
        ]);
    }
}
