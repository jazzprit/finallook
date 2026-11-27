import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-black text-slate-950 tracking-wide">Staff Users & Roles</h1>
          <p class="text-slate-500 text-sm mt-1 font-bold">Manage Super Admin, Manager, Receptionist, and Master accounts</p>
        </div>
        <button (click)="openAddModal()" class="px-5 py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-black rounded-xl shadow-md shadow-orange-600/30 transition-all flex items-center gap-2 text-sm border-2 border-orange-700 uppercase tracking-wider">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
          Add New User
        </button>
      </div>

      <!-- Filters & Search Bar -->
      <div class="bg-white border-2 border-slate-300 rounded-2xl p-4 flex flex-col md:flex-row gap-4 justify-between items-center shadow-sm">
        <div class="w-full md:w-80 relative">
          <input 
            type="text" 
            [(ngModel)]="search" 
            (input)="loadUsers()"
            placeholder="Search by name, email, phone..." 
            class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-950 placeholder-slate-400 focus:outline-none focus:border-orange-500 font-bold"
          />
          <svg class="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
        </div>

        <div class="flex items-center gap-3 w-full md:w-auto">
          <select [(ngModel)]="roleFilter" (change)="loadUsers()" class="bg-slate-50 border-2 border-slate-300 text-slate-950 text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:border-orange-500 font-bold">
            <option value="">All Roles</option>
            <option value="super-admin">Super Admin</option>
            <option value="manager">Manager</option>
            <option value="receptionist">Receptionist</option>
            <option value="master">Master (Barber)</option>
          </select>
        </div>
      </div>

      <!-- Users Table -->
      <div class="bg-white border-2 border-slate-300 rounded-2xl overflow-hidden shadow-sm">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-100 border-b-2 border-slate-300 text-xs font-black text-slate-700 uppercase tracking-wider">
                <th class="p-4">User</th>
                <th class="p-4">Role</th>
                <th class="p-4">Contact</th>
                <th class="p-4">Status</th>
                <th class="p-4">Last Login</th>
                <th class="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y-2 divide-slate-200 text-sm">
              <tr *ngFor="let u of users" class="hover:bg-slate-50 transition-colors">
                <td class="p-4">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 bg-orange-100 border-2 border-orange-400 rounded-full flex items-center justify-center font-black text-orange-700">
                      {{ u && u.first_name ? u.first_name[0] : 'U' }}
                    </div>
                    <div>
                      <p class="font-black text-slate-950">{{ u.first_name }} {{ u.last_name }}</p>
                      <p class="text-xs text-slate-500 font-bold">ID: #{{ u.id }}</p>
                    </div>
                  </div>
                </td>
                <td class="p-4">
                  <span [ngClass]="getRoleBadgeClass(u.role?.slug)" class="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider border-2">
                    {{ u.role?.name || 'Staff' }}
                  </span>
                </td>
                <td class="p-4">
                  <p class="text-slate-950 font-bold">{{ u.email }}</p>
                  <p class="text-xs text-slate-500 font-bold">{{ u.phone || 'N/A' }}</p>
                </td>
                <td class="p-4">
                  <button (click)="toggleStatus(u)" [ngClass]="u.status === 'Active' ? 'bg-emerald-50 text-emerald-800 border-emerald-300' : 'bg-red-50 text-red-800 border-red-300'" class="px-3 py-1 rounded-full text-xs font-black border-2 transition-all">
                    {{ u.status }}
                  </button>
                </td>
                <td class="p-4 text-xs text-slate-500 font-bold">
                  {{ u.last_login_at ? (u.last_login_at | date:'short') : 'Never' }}
                </td>
                <td class="p-4 text-right space-x-2">
                  <button (click)="editUser(u)" class="p-2 text-slate-500 hover:text-orange-600 rounded-lg hover:bg-slate-100 transition-colors">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                  </button>
                  <button (click)="confirmDeleteUser(u)" class="p-2 text-slate-500 hover:text-red-600 rounded-lg hover:bg-slate-100 transition-colors">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Add / Edit Modal -->
      <div *ngIf="showModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
        <div class="bg-white border-2 border-slate-300 rounded-3xl max-w-xl w-full p-6 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
          <div class="flex items-center justify-between border-b-2 border-slate-200 pb-4">
            <h2 class="text-lg font-black text-slate-950">{{ editId ? 'Edit Staff User' : 'Add New Staff User' }}</h2>
            <button (click)="showModal = false" class="text-slate-400 hover:text-slate-800 text-2xl font-black">&times;</button>
          </div>

          <form (ngSubmit)="saveUser()" class="space-y-4">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">First Name *</label>
                <input type="text" [(ngModel)]="form.first_name" name="first_name" required class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
              </div>
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">Last Name *</label>
                <input type="text" [(ngModel)]="form.last_name" name="last_name" required class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">Email *</label>
                <input type="email" [(ngModel)]="form.email" name="email" required class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
              </div>
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">Phone</label>
                <input type="text" [(ngModel)]="form.phone" name="phone" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">Role *</label>
                <select [(ngModel)]="form.role_id" name="role_id" required class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
                  <option *ngFor="let r of roles" [value]="r.id">{{ r.name }}</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">Status</label>
                <select [(ngModel)]="form.status" name="status" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>

            <div>
              <label class="block text-xs font-black text-slate-800 mb-1">Password {{ editId ? '(Leave blank to keep current)' : '*' }}</label>
              <input type="password" [(ngModel)]="form.password" name="password" [required]="!editId" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
            </div>

            <!-- Master Specific Profile Fields -->
            <div *ngIf="isMasterSelected()" class="border-t-2 border-slate-200 pt-4 space-y-4">
              <h3 class="text-xs font-black text-orange-700 uppercase tracking-wider">Master / Barber Profile Info</h3>
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">Bio / Specialty</label>
                <textarea [(ngModel)]="form.bio" name="bio" rows="2" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl p-3 text-sm text-slate-950 focus:border-orange-500 font-bold"></textarea>
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-black text-slate-800 mb-1">Years of Experience</label>
                  <input type="number" [(ngModel)]="form.experience_years" name="experience_years" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
                </div>
                <div>
                  <label class="block text-xs font-black text-slate-800 mb-1">Display Order</label>
                  <input type="number" [(ngModel)]="form.display_order" name="display_order" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
                </div>
              </div>
            </div>

            <div class="flex justify-end gap-3 border-t-2 border-slate-200 pt-4">
              <button type="button" (click)="showModal = false" class="px-4 py-2 bg-slate-100 text-slate-800 rounded-xl text-sm font-black border-2 border-slate-300">Cancel</button>
              <button type="submit" class="px-5 py-2 bg-orange-600 hover:bg-orange-500 text-white rounded-xl text-sm font-black shadow-md shadow-orange-600/30 border-2 border-orange-700 uppercase tracking-wider">Save User</button>
            </div>
          </form>
        </div>
      </div>

      <!-- Delete Confirmation Modal Popup -->
      <div *ngIf="showDeleteModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
        <div class="bg-white border-2 border-slate-300 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-5 text-center">
          <div class="w-16 h-16 bg-red-100 border-2 border-red-300 text-red-700 rounded-full flex items-center justify-center font-black text-2xl mx-auto shadow-sm">
            🗑️
          </div>

          <div>
            <h3 class="text-xl font-black text-slate-950">Confirm Deletion</h3>
            <p class="text-xs text-slate-600 font-bold mt-2 leading-relaxed">
              Are you sure you want to delete user <span class="text-slate-950 font-black">"{{ userToDelete?.first_name }} {{ userToDelete?.last_name }}"</span>? This action cannot be undone.
            </p>
          </div>

          <div class="flex items-center justify-center gap-3 border-t-2 border-slate-200 pt-4">
            <button 
              (click)="showDeleteModal = false" 
              class="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-black border-2 border-slate-300 transition-colors uppercase tracking-wider"
            >
              Cancel
            </button>

            <button 
              (click)="executeDeleteUser()" 
              class="px-6 py-2.5 bg-red-600 hover:bg-red-500 text-white font-black rounded-xl text-xs shadow-md shadow-red-600/30 border-2 border-red-700 uppercase tracking-wider flex items-center gap-2 transition-all"
            >
              <span>🗑️ Yes, Delete</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class UsersComponent implements OnInit {
  users: any[] = [];
  roles: any[] = [];
  search = '';
  roleFilter = '';
  showModal = false;
  editId: number | null = null;

  showDeleteModal = false;
  userToDelete: any = null;

  form: any = {
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    password: '',
    role_id: 1,
    status: 'Active',
    bio: '',
    experience_years: 0,
    display_order: 1,
  };

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadRoles();
    this.loadUsers();
  }

  loadRoles(): void {
    this.apiService.get<any[]>('admin/users/roles').subscribe(res => {
      this.roles = res;
      if (res.length > 0) this.form.role_id = res[0].id;
    });
  }

  loadUsers(): void {
    this.apiService.get<any>('admin/users', { search: this.search, role: this.roleFilter }).subscribe(res => {
      this.users = res.data || [];
    });
  }

  getRoleBadgeClass(slug: string): string {
    switch (slug) {
      case 'super-admin': return 'bg-orange-50 text-orange-700 border-orange-300';
      case 'manager': return 'bg-blue-50 text-blue-700 border-blue-300';
      case 'receptionist': return 'bg-emerald-50 text-emerald-700 border-emerald-300';
      case 'master': return 'bg-orange-50 text-orange-700 border-orange-300';
      default: return 'bg-slate-100 text-slate-700';
    }
  }

  isMasterSelected(): boolean {
    const r = this.roles.find(x => x.id == this.form.role_id);
    return r ? r.slug === 'master' : false;
  }

  openAddModal(): void {
    this.editId = null;
    this.form = {
      first_name: '',
      last_name: '',
      email: '',
      phone: '',
      password: '',
      role_id: this.roles[0]?.id || 1,
      status: 'Active',
      bio: '',
      experience_years: 5,
      display_order: 1,
    };
    this.showModal = true;
  }

  editUser(u: any): void {
    this.editId = u.id;
    this.form = {
      first_name: u.first_name,
      last_name: u.last_name,
      email: u.email,
      phone: u.phone,
      password: '',
      role_id: u.role_id,
      status: u.status,
      bio: u.master_profile?.bio || '',
      experience_years: u.master_profile?.experience_years || 0,
      display_order: u.master_profile?.display_order || 1,
    };
    this.showModal = true;
  }

  saveUser(): void {
    if (this.editId) {
      this.apiService.put(`admin/users/${this.editId}`, this.form).subscribe(() => {
        this.showModal = false;
        this.loadUsers();
      });
    } else {
      this.apiService.post('admin/users', this.form).subscribe(() => {
        this.showModal = false;
        this.loadUsers();
      });
    }
  }

  toggleStatus(u: any): void {
    this.apiService.patch(`admin/users/${u.id}/status`).subscribe(() => {
      this.loadUsers();
    });
  }

  confirmDeleteUser(u: any): void {
    this.userToDelete = u;
    this.showDeleteModal = true;
  }

  executeDeleteUser(): void {
    if (!this.userToDelete) return;
    const u = this.userToDelete;

    this.showDeleteModal = false;

    this.apiService.delete(`admin/users/${u.id}`).subscribe(() => {
      this.userToDelete = null;
      this.loadUsers();
    });
  }
}
