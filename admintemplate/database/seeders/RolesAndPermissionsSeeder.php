<?php

namespace Database\Seeders;

use App\Models\Permission;
use App\Models\Role;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class RolesAndPermissionsSeeder extends Seeder
{
    public function run(): void
    {
        // Define Roles
        $roles = [
            ['name' => 'Super Admin', 'slug' => 'super-admin', 'description' => 'Full system access'],
            ['name' => 'Manager', 'slug' => 'manager', 'description' => 'Business manager access'],
            ['name' => 'Receptionist', 'slug' => 'receptionist', 'description' => 'Front-desk receptionist access'],
            ['name' => 'Master', 'slug' => 'master', 'description' => 'Barber/Master staff access'],
        ];

        $roleModels = [];
        foreach ($roles as $role) {
            $roleModels[$role['slug']] = Role::firstOrCreate(['slug' => $role['slug']], $role);
        }

        // Define Modules and Actions
        $modules = ['users', 'customers', 'services', 'store_days', 'appointments', 'reviews', 'settings'];
        $actions = ['list', 'add', 'edit', 'delete'];

        $allPermissions = [];
        foreach ($modules as $module) {
            foreach ($actions as $action) {
                $permission = Permission::firstOrCreate([
                    'module' => $module,
                    'action' => $action,
                ], [
                    'description' => ucfirst($action) . ' ' . str_replace('_', ' ', $module),
                ]);
                $allPermissions[] = $permission->id;
            }
        }

        // Assign all permissions to Super Admin & Manager
        $roleModels['super-admin']->permissions()->sync($allPermissions);
        $roleModels['manager']->permissions()->sync($allPermissions);

        // Assign Receptionist permissions
        $receptionistModuleActions = [
            'customers' => ['list', 'add', 'edit'],
            'appointments' => ['list', 'add', 'edit', 'delete'],
            'services' => ['list'],
            'reviews' => ['list', 'add'],
        ];
        $receptionistPermIds = [];
        foreach ($receptionistModuleActions as $mod => $acts) {
            foreach ($acts as $act) {
                $p = Permission::where('module', $mod)->where('action', $act)->first();
                if ($p) $receptionistPermIds[] = $p->id;
            }
        }
        $roleModels['receptionist']->permissions()->sync($receptionistPermIds);

        // Assign Master permissions
        $masterModuleActions = [
            'appointments' => ['list', 'edit'],
            'customers' => ['list'],
            'services' => ['list'],
        ];
        $masterPermIds = [];
        foreach ($masterModuleActions as $mod => $acts) {
            foreach ($acts as $act) {
                $p = Permission::where('module', $mod)->where('action', $act)->first();
                if ($p) $masterPermIds[] = $p->id;
            }
        }
        $roleModels['master']->permissions()->sync($masterPermIds);
    }
}
