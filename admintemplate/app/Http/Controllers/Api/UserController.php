<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\MasterProfile;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = User::with(['role', 'masterProfile', 'assignedServices']);

        if ($request->filled('type')) {
            $type = $request->type;
            if ($type === 'admins') {
                $query->whereHas('role', fn($q) => $q->whereIn('slug', ['super-admin', 'manager', 'receptionist']));
            } elseif ($type === 'masters') {
                $query->where(function ($q) {
                    $q->whereHas('role', fn($rq) => $rq->where('slug', 'master'))
                      ->orWhereHas('masterProfile');
                });
            }
        }

        if ($request->filled('role')) {
            $roleParam = $request->role;
            $query->whereHas('role', function ($q) use ($roleParam) {
                $q->where('slug', $roleParam)->orWhere('name', 'like', "%{$roleParam}%");
            });
        }

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('first_name', 'like', "%{$search}%")
                  ->orWhere('last_name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%")
                  ->orWhere('phone', 'like', "%{$search}%");
            });
        }

        $perPage = (int)$request->get('per_page', 100);
        $users = $query->orderBy('first_name', 'asc')->paginate($perPage);

        return response()->json($users);
    }

    public function roles(): JsonResponse
    {
        return response()->json(Role::with('permissions')->get());
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'role_id' => 'required|exists:roles,id',
            'first_name' => 'required|string|max:100',
            'last_name' => 'required|string|max:100',
            'email' => 'required|email|unique:users,email',
            'phone' => 'nullable|string|max:30',
            'password' => 'required|string|min:8',
            'status' => 'required|in:Active,Inactive',
            'photo' => 'nullable|string',
            // Master specific fields
            'bio' => 'nullable|string',
            'experience_years' => 'nullable|integer',
            'display_order' => 'nullable|integer',
            'services' => 'nullable|array',
            'services.*' => 'exists:services,id',
        ]);

        $validated['password'] = Hash::make($validated['password']);
        $validated['created_by'] = $request->user()->id;

        $user = User::create($validated);

        // Check if role is Master
        $role = Role::find($validated['role_id']);
        if ($role && $role->slug === 'master') {
            MasterProfile::create([
                'user_id' => $user->id,
                'bio' => $request->bio,
                'experience_years' => $request->experience_years ?? 0,
                'display_order' => $request->display_order ?? 0,
            ]);

            if ($request->filled('services')) {
                $user->assignedServices()->sync($request->services);
            }
        }

        return response()->json([
            'message' => 'User created successfully.',
            'user' => $user->load(['role', 'masterProfile', 'assignedServices']),
        ], 201);
    }

    public function show(int $id): JsonResponse
    {
        $user = User::with(['role', 'masterProfile', 'assignedServices', 'workingHours'])->findOrFail($id);
        return response()->json($user);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $user = User::findOrFail($id);
        $authUser = $request->user();

        // Security Guard: No one can edit superadmin user details except superadmin role
        $isTargetSuperAdmin = $user->id === 1 || ($user->role && $user->role->slug === 'super-admin');
        $isAuthSuperAdmin = $authUser && $authUser->role && $authUser->role->slug === 'super-admin';

        if ($isTargetSuperAdmin && !$isAuthSuperAdmin) {
            return response()->json([
                'message' => 'Only a Super Admin can edit Super Admin user details.',
            ], 403);
        }

        $validated = $request->validate([
            'role_id' => 'required|exists:roles,id',
            'first_name' => 'required|string|max:100',
            'last_name' => 'required|string|max:100',
            'email' => "required|email|unique:users,email,{$id}",
            'phone' => 'nullable|string|max:30',
            'password' => 'nullable|string|min:8',
            'status' => 'required|in:Active,Inactive',
            'photo' => 'nullable|string',
            'bio' => 'nullable|string',
            'experience_years' => 'nullable|integer',
            'display_order' => 'nullable|integer',
            'services' => 'nullable|array',
            'services.*' => 'exists:services,id',
        ]);

        if (!empty($validated['password'])) {
            $validated['password'] = Hash::make($validated['password']);
        } else {
            unset($validated['password']);
        }

        $validated['updated_by'] = $request->user()->id;
        $user->update($validated);

        // Handle Master specific profile & services
        $role = Role::find($validated['role_id']);
        if ($role && $role->slug === 'master') {
            MasterProfile::updateOrCreate([
                'user_id' => $user->id,
            ], [
                'bio' => $request->bio,
                'experience_years' => $request->experience_years ?? 0,
                'display_order' => $request->display_order ?? 0,
            ]);

            if ($request->has('services')) {
                $user->assignedServices()->sync($request->services ?? []);
            }
        }

        return response()->json([
            'message' => 'User updated successfully.',
            'user' => $user->fresh()->load(['role', 'masterProfile', 'assignedServices']),
        ]);
    }

    public function toggleStatus(int $id): JsonResponse
    {
        $user = User::findOrFail($id);
        $newStatus = $user->status === 'Active' ? 'Inactive' : 'Active';
        $user->update(['status' => $newStatus]);

        return response()->json([
            'message' => "User status set to {$newStatus}.",
            'status' => $newStatus,
        ]);
    }

    public function destroy(int $id): JsonResponse
    {
        $user = User::findOrFail($id);

        if ($user->id === 1 || ($user->role && $user->role->slug === 'super-admin')) {
            return response()->json(['message' => 'Super Admin user cannot be deleted.'], 403);
        }

        $user->delete();

        return response()->json(['message' => 'User deleted successfully.']);
    }
}
