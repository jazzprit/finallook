import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-permissions',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-black text-slate-950 tracking-wide">Roles & Permissions Management</h1>
          <p class="text-slate-500 text-sm mt-1 font-bold">Configure module access permissions for each staff role</p>
        </div>
        <button 
          (click)="savePermissions()" 
          [disabled]="selectedRole?.slug === 'super-admin'"
          [ngClass]="selectedRole?.slug === 'super-admin' ? 'opacity-50 cursor-not-allowed bg-slate-200 text-slate-500 border-2 border-slate-300' : 'bg-orange-600 hover:bg-orange-500 text-white shadow-md shadow-orange-600/30 border-2 border-orange-700 uppercase tracking-wider'"
          class="px-5 py-2.5 font-black rounded-xl transition-all text-sm"
        >
          {{ selectedRole?.slug === 'super-admin' ? 'Permissions Locked (Super Admin)' : 'Save Role Permissions' }}
        </button>
      </div>

      <!-- Success Alert Banner -->
      <div *ngIf="successMessage" class="bg-emerald-50 border-2 border-emerald-300 text-emerald-900 px-5 py-4 rounded-2xl font-extrabold text-sm shadow-sm flex items-center justify-between transition-all">
        <div class="flex items-center gap-3">
          <span class="w-7 h-7 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center font-black text-xs border border-emerald-300">✓</span>
          <span>{{ successMessage }}</span>
        </div>
        <button (click)="successMessage = ''" class="text-emerald-700 hover:text-emerald-950 font-black text-lg">&times;</button>
      </div>

      <!-- Warning/Error Alert Banner -->
      <div *ngIf="errorMessage" class="bg-red-50 border-2 border-red-300 text-red-900 px-5 py-4 rounded-2xl font-extrabold text-sm shadow-sm flex items-center justify-between transition-all">
        <div class="flex items-center gap-3">
          <span class="w-7 h-7 bg-red-100 text-red-700 rounded-full flex items-center justify-center font-black text-xs border border-red-300">⚠️</span>
          <span>{{ errorMessage }}</span>
        </div>
        <button (click)="errorMessage = ''" class="text-red-700 hover:text-red-950 font-black text-lg">&times;</button>
      </div>

      <!-- Role Tabs -->
      <div class="flex items-center gap-2 border-b-2 border-slate-300 pb-2">
        <button 
          *ngFor="let r of roles" 
          (click)="selectRole(r)"
          [ngClass]="selectedRole?.id === r.id ? 'bg-orange-600 text-white font-black shadow-md shadow-orange-600/30 border-2 border-orange-700' : 'bg-white text-slate-800 hover:text-slate-950 border-2 border-slate-300'"
          class="px-5 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-2"
        >
          <span>{{ r.name }}</span>
          <span class="px-2 py-0.5 rounded-full bg-slate-900/10 text-[10px]">{{ r.slug === 'super-admin' ? 'FULL' : (r.permissions?.length || 0) }}</span>
        </button>
      </div>

      <!-- Selected Role Info Banner -->
      <div *ngIf="selectedRole" class="bg-white border-2 border-slate-300 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
        <div>
          <div class="flex items-center gap-3">
            <h2 class="text-lg font-black text-slate-950">{{ selectedRole.name }} Role Matrix</h2>
            <span class="px-3 py-1 bg-orange-50 border-2 border-orange-300 text-orange-700 rounded-full text-xs font-mono font-black">
              {{ selectedRole.slug }}
            </span>
          </div>
          <p class="text-slate-500 text-xs mt-1 font-bold">{{ selectedRole.description || 'Module permission access controls.' }}</p>
        </div>

        <div *ngIf="selectedRole.slug === 'super-admin'" class="px-4 py-2.5 bg-orange-50 border-2 border-orange-300 text-orange-800 rounded-xl text-xs font-black flex items-center gap-2">
          <span>🔒 Super Admin has permanent full system access. Permissions cannot be modified.</span>
        </div>
      </div>

      <!-- Permissions Module Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div *ngFor="let moduleName of objectKeys(groupedPermissions)" class="bg-white border-2 border-slate-300 rounded-2xl p-6 space-y-4 shadow-sm">
          <div class="flex items-center justify-between border-b-2 border-slate-200 pb-3">
            <h3 class="text-base font-black text-slate-950 uppercase tracking-wider">{{ moduleName }} Module</h3>
            <span class="text-xs font-black text-orange-700 bg-orange-50 px-2.5 py-0.5 rounded-md border-2 border-orange-300">
              {{ getModulePermissionCount(moduleName) }} Active
            </span>
          </div>

          <div class="space-y-3">
            <label *ngFor="let p of groupedPermissions[moduleName]" class="flex items-center justify-between p-3 bg-slate-50 border-2 border-slate-200 rounded-xl cursor-pointer hover:border-slate-300 transition-colors">
              <div>
                <p class="text-xs font-black text-slate-950">{{ p.name }}</p>
                <p class="text-[10px] text-slate-500 font-mono font-bold">{{ p.module }}.{{ p.action }}</p>
              </div>
              <input 
                type="checkbox" 
                [checked]="hasPermission(p.id)"
                (change)="togglePermission(p.id)"
                [disabled]="selectedRole?.slug === 'super-admin'"
                class="w-4 h-4 rounded bg-white border-2 border-slate-400 text-orange-600 focus:ring-0 disabled:opacity-70 disabled:cursor-not-allowed"
              >
            </label>
          </div>
        </div>
      </div>
    </div>
  `
})
export class PermissionsComponent implements OnInit {
  roles: any[] = [];
  groupedPermissions: any = {};
  selectedRole: any = null;
  activePermissionIds: number[] = [];

  successMessage = '';
  errorMessage = '';

  objectKeys = Object.keys;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.apiService.get<any>('admin/permissions').subscribe(res => {
      this.groupedPermissions = res.grouped_permissions || {};
    });

    this.apiService.get<any[]>('admin/roles').subscribe(res => {
      this.roles = res;
      if (res.length > 0) {
        this.selectRole(res[0]);
      }
    });
  }

  selectRole(role: any): void {
    this.selectedRole = role;
    this.activePermissionIds = (role.permissions || []).map((p: any) => p.id);
  }

  hasPermission(id: number): boolean {
    if (this.selectedRole?.slug === 'super-admin') return true;
    return this.activePermissionIds.includes(id);
  }

  togglePermission(id: number): void {
    if (this.selectedRole?.slug === 'super-admin') {
      return;
    }

    if (this.hasPermission(id)) {
      this.activePermissionIds = this.activePermissionIds.filter(pId => pId !== id);
    } else {
      this.activePermissionIds.push(id);
    }
  }

  getModulePermissionCount(moduleName: string): number {
    const list = this.groupedPermissions[moduleName] || [];
    if (this.selectedRole?.slug === 'super-admin') return list.length;
    return list.filter((p: any) => this.activePermissionIds.includes(p.id)).length;
  }

  savePermissions(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (!this.selectedRole) return;

    if (this.selectedRole.slug === 'super-admin') {
      this.errorMessage = 'Super Admin permissions cannot be modified.';
      return;
    }

    this.apiService.put(`admin/roles/${this.selectedRole.id}/permissions`, {
      permission_ids: this.activePermissionIds,
    }).subscribe({
      next: () => {
        this.successMessage = `Permissions for role "${this.selectedRole.name}" saved successfully!`;
        this.loadData();
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Failed to update permissions.';
      }
    });
  }
}
