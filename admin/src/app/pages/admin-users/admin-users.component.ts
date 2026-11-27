import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-black text-slate-950 tracking-wide">Admin Users</h1>
          <p class="text-slate-500 text-sm mt-1 font-bold">Manage Super Admins, Managers, and Receptionists</p>
        </div>
        <button (click)="openAddModal()" class="px-5 py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-black rounded-xl shadow-md shadow-orange-600/30 transition-all text-sm flex items-center gap-2 border-2 border-orange-700 uppercase tracking-wider">
          <span>+ Add Admin User</span>
        </button>
      </div>

      <!-- Page Success Alert Banner -->
      <div *ngIf="pageSuccessMessage" class="bg-emerald-50 border-2 border-emerald-300 text-emerald-900 px-5 py-4 rounded-2xl font-extrabold text-sm shadow-sm flex items-center justify-between transition-all">
        <div class="flex items-center gap-3">
          <span class="w-7 h-7 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center font-black text-xs border border-emerald-300">✓</span>
          <span>{{ pageSuccessMessage }}</span>
        </div>
        <button (click)="pageSuccessMessage = ''" class="text-emerald-700 hover:text-emerald-950 font-black text-lg">&times;</button>
      </div>

      <!-- Page Error Alert Banner -->
      <div *ngIf="pageErrorMessage" class="bg-red-50 border-2 border-red-300 text-red-900 px-5 py-4 rounded-2xl font-extrabold text-sm shadow-sm flex items-center justify-between transition-all">
        <div class="flex items-center gap-3">
          <span class="w-7 h-7 bg-red-100 text-red-700 rounded-full flex items-center justify-center font-black text-xs border border-red-300">⚠️</span>
          <span>{{ pageErrorMessage }}</span>
        </div>
        <button (click)="pageErrorMessage = ''" class="text-red-700 hover:text-red-950 font-black text-lg">&times;</button>
      </div>

      <!-- Admin Users Table Container -->
      <div class="bg-white border-2 border-slate-300 rounded-2xl overflow-hidden shadow-sm relative min-h-[200px]">
        <!-- Table Inline Loading Indicator -->
        <div *ngIf="tableLoading" class="absolute inset-0 bg-white/80 backdrop-blur-xs flex items-center justify-center gap-3 z-10">
          <div class="w-8 h-8 rounded-full overflow-hidden border-2 border-orange-600 bg-slate-950 p-0.5 animate-spin">
            <img src="assets/logo.png" alt="Loading" class="w-full h-full object-cover rounded-full">
          </div>
          <span class="text-sm font-black text-slate-950 uppercase tracking-wider">Loading Admin Users...</span>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm text-slate-800">
            <thead class="bg-slate-100 text-xs font-black uppercase tracking-wider text-slate-700 border-b-2 border-slate-300">
              <tr>
                <th class="p-4">Admin User</th>
                <th class="p-4">Role</th>
                <th class="p-4">Contact Info</th>
                <th class="p-4">Status</th>
                <th class="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y-2 divide-slate-200">
              <tr *ngFor="let u of users" class="hover:bg-slate-50 transition-colors">
                <td class="p-4">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 bg-orange-100 border-2 border-orange-400 rounded-full flex items-center justify-center font-black text-orange-700">
                      {{ u && u.first_name ? u.first_name[0] : 'A' }}
                    </div>
                    <div>
                      <p class="font-black text-slate-950">{{ u.first_name }} {{ u.last_name }}</p>
                      <p class="text-xs text-slate-500 font-bold">{{ u.email }}</p>
                    </div>
                  </div>
                </td>
                <td class="p-4">
                  <span class="px-3 py-1 bg-orange-50 border-2 border-orange-300 text-orange-700 rounded-full text-xs font-black">
                    {{ u.role?.name || 'Admin' }}
                  </span>
                </td>
                <td class="p-4 text-xs text-slate-700 font-bold">
                  {{ u.phone || 'N/A' }}
                </td>
                <td class="p-4">
                  <span [ngClass]="u.status === 'Active' ? 'bg-emerald-50 text-emerald-800 border-emerald-300' : 'bg-red-50 text-red-800 border-red-300'" class="px-3 py-1 rounded-full text-xs font-black border-2">
                    {{ u.status }}
                  </span>
                </td>
                <td class="p-4 text-right space-x-2">
                  <button 
                    *ngIf="(u.role?.slug !== 'super-admin' && u.id !== 1) || loggedInUserRole === 'super-admin'"
                    (click)="openEditModal(u)" 
                    class="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-lg text-xs font-black transition-colors border-2 border-slate-300"
                  >
                    Edit
                  </button>

                  <span 
                    *ngIf="(u.role?.slug === 'super-admin' || u.id === 1) && loggedInUserRole !== 'super-admin'" 
                    class="px-3.5 py-1.5 bg-slate-100 text-slate-400 rounded-lg text-xs font-bold cursor-not-allowed border-2 border-slate-200"
                    title="Only a Super Admin can edit Super Admin user details"
                  >
                    Edit (Super Admin Only)
                  </span>

                  <button 
                    *ngIf="u.role?.slug !== 'super-admin' && u.id !== 1"
                    (click)="confirmDeleteUser(u)" 
                    class="px-3.5 py-1.5 bg-red-50 hover:bg-red-100 text-red-700 border-2 border-red-300 rounded-lg text-xs font-black transition-colors"
                  >
                    Delete
                  </button>

                  <span 
                    *ngIf="u.role?.slug === 'super-admin' || u.id === 1" 
                    class="px-3.5 py-1.5 bg-slate-100 text-slate-400 rounded-lg text-xs font-bold cursor-not-allowed border-2 border-slate-200"
                    title="Super Admin cannot be deleted"
                  >
                    Protected
                  </span>
                </td>
              </tr>
              <tr *ngIf="users.length === 0 && !tableLoading">
                <td colspan="5" class="p-8 text-center text-slate-500 font-bold text-sm">No admin users found.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Add/Edit Modal Popup -->
      <div *ngIf="showModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
        <div class="bg-white border-2 border-slate-300 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-5 relative overflow-hidden">
          
          <!-- Modal Header -->
          <div class="flex items-center justify-between border-b-2 border-slate-200 pb-4">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-full overflow-hidden border-2 border-orange-600 bg-slate-950 p-0.5" [ngClass]="{'animate-spin': modalLoading}">
                <img src="assets/logo.png" alt="Logo" class="w-full h-full object-cover rounded-full">
              </div>
              <div>
                <h2 class="text-lg font-black text-slate-950">{{ isEditing ? 'Edit Admin User' : 'Add New Admin User' }}</h2>
                <p class="text-xs text-orange-600 font-bold" *ngIf="modalLoading">Saving changes to server...</p>
              </div>
            </div>
            <button (click)="showModal = false" class="text-slate-400 hover:text-slate-800 text-2xl font-black">&times;</button>
          </div>

          <!-- Success Alert Banner Inside Modal Popup -->
          <div *ngIf="modalSuccessMessage" class="bg-emerald-50 border-2 border-emerald-300 text-emerald-900 px-4 py-3 rounded-2xl font-extrabold text-xs shadow-sm flex items-center justify-between transition-all">
            <div class="flex items-center gap-2">
              <span class="w-6 h-6 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center font-black text-[10px] border border-emerald-300">✓</span>
              <span>{{ modalSuccessMessage }}</span>
            </div>
            <button (click)="modalSuccessMessage = ''" class="text-emerald-700 hover:text-emerald-950 font-black text-base">&times;</button>
          </div>

          <!-- Error Alert Banner Inside Modal Popup -->
          <div *ngIf="modalErrorMessage" class="bg-red-50 border-2 border-red-300 text-red-900 px-4 py-3 rounded-2xl font-extrabold text-xs shadow-sm flex items-center justify-between transition-all">
            <div class="flex items-center gap-2">
              <span class="w-6 h-6 bg-red-100 text-red-700 rounded-full flex items-center justify-center font-black text-[10px] border border-red-300">⚠️</span>
              <span>{{ modalErrorMessage }}</span>
            </div>
            <button (click)="modalErrorMessage = ''" class="text-red-700 hover:text-red-950 font-black text-base">&times;</button>
          </div>

          <!-- Form Fields -->
          <form (ngSubmit)="saveUser()" class="space-y-4">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">First Name *</label>
                <input type="text" [(ngModel)]="currentUser.first_name" name="first_name" required class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
              </div>
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">Last Name *</label>
                <input type="text" [(ngModel)]="currentUser.last_name" name="last_name" required class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
              </div>
            </div>

            <div>
              <label class="block text-xs font-black text-slate-800 mb-1">Email Address *</label>
              <input type="email" [(ngModel)]="currentUser.email" name="email" required class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">Phone Number</label>
                <input type="text" [(ngModel)]="currentUser.phone" name="phone" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
              </div>
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">Role *</label>
                <select [(ngModel)]="currentUser.role_id" name="role_id" required class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
                  <option *ngFor="let r of adminRoles" [value]="r.id">{{ r.name }}</option>
                </select>
              </div>
            </div>

            <div>
              <label class="block text-xs font-black text-slate-800 mb-1">{{ isEditing ? 'Password (Leave empty to keep current)' : 'Password *' }}</label>
              <input type="password" [(ngModel)]="currentUser.password" name="password" [required]="!isEditing" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
            </div>

            <div>
              <label class="block text-xs font-black text-slate-800 mb-1">Status</label>
              <select [(ngModel)]="currentUser.status" name="status" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div class="flex justify-end gap-3 border-t-2 border-slate-200 pt-4">
              <button type="button" (click)="showModal = false" class="px-4 py-2 bg-slate-100 text-slate-800 rounded-xl text-sm font-black border-2 border-slate-300">Cancel</button>
              
              <button type="submit" [disabled]="modalLoading" class="px-6 py-2 bg-orange-600 hover:bg-orange-500 text-white font-black rounded-xl text-sm shadow-md shadow-orange-600/30 border-2 border-orange-700 uppercase tracking-wider flex items-center gap-2 disabled:opacity-50">
                <div *ngIf="modalLoading" class="w-4 h-4 rounded-full overflow-hidden border border-white border-t-transparent animate-spin"></div>
                <span>{{ modalLoading ? 'Saving...' : 'Save Admin User' }}</span>
              </button>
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
              Are you sure you want to delete admin user <span class="text-slate-950 font-black">"{{ userToDelete?.first_name }} {{ userToDelete?.last_name }}"</span>? This action cannot be undone.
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
export class AdminUsersComponent implements OnInit {
  users: any[] = [];
  roles: any[] = [];
  adminRoles: any[] = [];
  showModal = false;
  isEditing = false;
  currentUser: any = {};
  loggedInUserRole = '';

  showDeleteModal = false;
  userToDelete: any = null;

  tableLoading = false;
  modalLoading = false;

  pageSuccessMessage = '';
  pageErrorMessage = '';
  modalSuccessMessage = '';
  modalErrorMessage = '';

  constructor(private apiService: ApiService, private authService: AuthService) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.loggedInUserRole = user?.role_slug || '';
    });
    this.loadRoles();
    this.loadAdminUsers();
  }

  loadRoles(): void {
    this.apiService.get<any[]>('admin/roles').subscribe(res => {
      this.roles = res;
      this.adminRoles = res.filter(r => r.slug !== 'master');
    });
  }

  loadAdminUsers(): void {
    this.tableLoading = true;
    this.apiService.get<any>('admin/users', { type: 'admins' }).subscribe({
      next: (res) => {
        this.tableLoading = false;
        this.users = res.data || [];
      },
      error: () => {
        this.tableLoading = false;
      }
    });
  }

  openAddModal(): void {
    this.isEditing = false;
    this.modalErrorMessage = '';
    this.modalSuccessMessage = '';
    this.currentUser = {
      first_name: '',
      last_name: '',
      email: '',
      phone: '',
      role_id: this.adminRoles[0]?.id || 1,
      password: '',
      status: 'Active',
    };
    this.showModal = true;
  }

  openEditModal(user: any): void {
    if ((user.role?.slug === 'super-admin' || user.id === 1) && this.loggedInUserRole !== 'super-admin') {
      this.pageErrorMessage = 'Only a Super Admin can edit Super Admin user details.';
      return;
    }

    this.isEditing = true;
    this.modalErrorMessage = '';
    this.modalSuccessMessage = '';
    this.currentUser = { ...user, password: '' };
    this.showModal = true;
  }

  saveUser(): void {
    this.modalErrorMessage = '';
    this.modalSuccessMessage = '';
    this.modalLoading = true;

    if (this.isEditing) {
      this.apiService.put(`admin/users/${this.currentUser.id}`, this.currentUser).subscribe({
        next: () => {
          this.modalLoading = false;
          this.modalSuccessMessage = `Admin user "${this.currentUser.first_name} ${this.currentUser.last_name}" updated successfully!`;
          this.pageSuccessMessage = `Admin user "${this.currentUser.first_name} ${this.currentUser.last_name}" updated successfully!`;
          setTimeout(() => {
            this.showModal = false;
          }, 1000);
          this.loadAdminUsers();
        },
        error: (err) => {
          this.modalLoading = false;
          this.modalErrorMessage = err.error?.message || 'Error updating admin user.';
        }
      });
    } else {
      this.apiService.post('admin/users', this.currentUser).subscribe({
        next: () => {
          this.modalLoading = false;
          this.modalSuccessMessage = `New admin user "${this.currentUser.first_name} ${this.currentUser.last_name}" created successfully!`;
          this.pageSuccessMessage = `New admin user "${this.currentUser.first_name} ${this.currentUser.last_name}" created successfully!`;
          setTimeout(() => {
            this.showModal = false;
          }, 1000);
          this.loadAdminUsers();
        },
        error: (err) => {
          this.modalLoading = false;
          this.modalErrorMessage = err.error?.message || 'Error creating admin user.';
        }
      });
    }
  }

  confirmDeleteUser(user: any): void {
    this.pageErrorMessage = '';
    this.pageSuccessMessage = '';

    if (user.role?.slug === 'super-admin' || user.id === 1) {
      this.pageErrorMessage = 'Super Admin user cannot be deleted.';
      return;
    }

    this.userToDelete = user;
    this.showDeleteModal = true;
  }

  executeDeleteUser(): void {
    if (!this.userToDelete) return;
    const user = this.userToDelete;

    this.showDeleteModal = false;
    this.tableLoading = true;

    this.apiService.delete(`admin/users/${user.id}`).subscribe({
      next: () => {
        this.tableLoading = false;
        this.pageSuccessMessage = `Admin user "${user.first_name} ${user.last_name}" deleted successfully.`;
        this.userToDelete = null;
        this.loadAdminUsers();
      },
      error: (err) => {
        this.tableLoading = false;
        this.pageErrorMessage = err.error?.message || 'Error deleting user.';
        this.userToDelete = null;
      }
    });
  }
}
