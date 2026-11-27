<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Permission;
use App\Models\Role;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class RolePermissionController extends Controller
{
    /**
     * Get all roles with assigned permissions.
     */
    public function roles(): JsonResponse
    {
        $roles = Role::with('permissions')->get();
        return response()->json($roles);
    }

    /**
     * Get all permissions grouped by module.
     */
    public function permissions(): JsonResponse
    {
        $permissions = Permission::all();

        $grouped = [];
        foreach ($permissions as $p) {
            $grouped[$p->module][] = $p;
        }

        return response()->json([
            'all_permissions' => $permissions,
            'grouped_permissions' => $grouped,
        ]);
    }

    /**
     * Sync permissions assigned to a role.
     */
    public function syncRolePermissions(Request $request, int $roleId): JsonResponse
    {
        $request->validate([
            'permission_ids' => 'required|array',
            'permission_ids.*' => 'exists:permissions,id',
        ]);

        $role = Role::findOrFail($roleId);

        if ($role->slug === 'super-admin') {
            return response()->json([
                'message' => 'Super Admin permissions cannot be modified. Super Admin always has full system access.',
            ], 403);
        }

        $role->permissions()->sync($request->permission_ids);

        return response()->json([
            'message' => "Permissions for role '{$role->name}' updated successfully.",
            'role' => $role->fresh()->load('permissions'),
        ]);
    }
}
