import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-master-barbers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="space-y-6 font-sans">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-black text-slate-950 tracking-wide">Master Barbers</h1>
          <p class="text-slate-500 text-sm mt-1 font-bold">Manage master barber profiles, photo avatars, bios, experience, and service assignments</p>
        </div>
        <button (click)="openAddModal()" class="px-5 py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-black rounded-xl shadow-md shadow-orange-600/30 transition-all text-sm flex items-center gap-2 border-2 border-orange-700 uppercase tracking-wider">
          <span>+ Add Master Barber</span>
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

      <!-- Masters Grid Container -->
      <div class="relative min-h-[200px]">
        <!-- Grid Inline Loading Spinner -->
        <div *ngIf="gridLoading" class="absolute inset-0 bg-white/80 backdrop-blur-xs flex items-center justify-center gap-3 z-10 rounded-2xl border-2 border-slate-300">
          <div class="w-8 h-8 rounded-full overflow-hidden border-2 border-orange-600 bg-slate-950 p-0.5 animate-spin">
            <img src="assets/logo.png" alt="Loading" class="w-full h-full object-cover rounded-full">
          </div>
          <span class="text-sm font-black text-slate-950 uppercase tracking-wider">Loading Master Barbers...</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div *ngFor="let m of masters" class="bg-white border-2 border-slate-300 rounded-2xl p-6 space-y-4 flex flex-col justify-between hover:border-orange-500 transition-all shadow-sm">
            <div class="space-y-4">
              <div class="flex items-center gap-4 border-b-2 border-slate-200 pb-4">
                <!-- Avatar Image or Dummy User Icon Fallback -->
                <div class="w-16 h-16 rounded-2xl overflow-hidden border-2 border-orange-500 bg-orange-100 flex items-center justify-center font-black text-orange-700 text-2xl shadow-inner flex-shrink-0">
                  <img *ngIf="m.photo" [src]="m.photo" [alt]="m.first_name" class="w-full h-full object-cover">
                  <span *ngIf="!m.photo" class="text-3xl text-orange-600">👤</span>
                </div>
                <div class="overflow-hidden">
                  <h3 class="font-black text-slate-950 text-lg truncate">{{ m.first_name }} {{ m.last_name }}</h3>
                  <p class="text-xs text-orange-700 font-black uppercase tracking-wider">{{ m.master_profile?.experience_years || 0 }} Years Experience</p>
                  <p class="text-xs text-slate-500 font-bold truncate">{{ m.email }}</p>
                </div>
              </div>

              <p class="text-slate-700 text-xs italic leading-relaxed font-bold">{{ m.master_profile?.bio || 'No bio provided.' }}</p>

              <div>
                <p class="text-[11px] font-black text-slate-500 uppercase tracking-wider mb-1">Assigned Services:</p>
                <div class="flex flex-wrap gap-1.5">
                  <span *ngFor="let s of m.assigned_services" class="px-2.5 py-1 bg-slate-100 border-2 border-slate-300 text-slate-900 rounded-md text-[11px] font-bold">
                    {{ s.name }}
                  </span>
                  <span *ngIf="!m.assigned_services?.length" class="text-xs text-slate-400 font-bold italic">None assigned</span>
                </div>
              </div>
            </div>

            <div class="pt-4 border-t-2 border-slate-200 flex items-center justify-between">
              <span [ngClass]="m.status === 'Active' ? 'text-emerald-700' : 'text-red-700'" class="text-xs font-black">
                ● {{ m.status }}
              </span>
              <div class="flex gap-2">
                <button (click)="openEditModal(m)" class="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-lg text-xs font-black border-2 border-slate-300">Edit Barber</button>
                <button (click)="confirmDeleteMaster(m)" class="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-700 border-2 border-red-300 rounded-lg text-xs font-black">Delete</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Add/Edit Master Modal Popup with Dummy User Icon Fallback -->
      <div *ngIf="showModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
        <div class="bg-white border-2 border-slate-300 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto relative">
          
          <!-- Modal Header -->
          <div class="flex items-center justify-between border-b-2 border-slate-200 pb-4">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-full overflow-hidden border-2 border-orange-600 bg-slate-950 p-0.5" [ngClass]="{'animate-spin': modalLoading}">
                <img src="assets/logo.png" alt="Logo" class="w-full h-full object-cover rounded-full">
              </div>
              <div>
                <h2 class="text-lg font-black text-slate-950">{{ isEditing ? 'Edit Master Barber' : 'Add Master Barber' }}</h2>
                <p class="text-xs text-orange-600 font-bold" *ngIf="modalLoading">Saving barber profile & photo...</p>
              </div>
            </div>
            <button (click)="showModal = false" class="text-slate-400 hover:text-slate-800 text-2xl font-black">&times;</button>
          </div>

          <!-- Success Alert Banner -->
          <div *ngIf="modalSuccessMessage" class="bg-emerald-50 border-2 border-emerald-300 text-emerald-900 px-4 py-3 rounded-2xl font-extrabold text-xs shadow-sm flex items-center justify-between transition-all">
            <div class="flex items-center gap-2">
              <span class="w-6 h-6 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center font-black text-[10px] border border-emerald-300">✓</span>
              <span>{{ modalSuccessMessage }}</span>
            </div>
            <button (click)="modalSuccessMessage = ''" class="text-emerald-700 hover:text-emerald-950 font-black text-base">&times;</button>
          </div>

          <!-- Error Alert Banner -->
          <div *ngIf="modalErrorMessage" class="bg-red-50 border-2 border-red-300 text-red-900 px-4 py-3 rounded-2xl font-extrabold text-xs shadow-sm flex items-center justify-between transition-all">
            <div class="flex items-center gap-2">
              <span class="w-6 h-6 bg-red-100 text-red-700 rounded-full flex items-center justify-center font-black text-[10px] border border-red-300">⚠️</span>
              <span>{{ modalErrorMessage }}</span>
            </div>
            <button (click)="modalErrorMessage = ''" class="text-red-700 hover:text-red-950 font-black text-base">&times;</button>
          </div>

          <!-- Form Fields with Dummy User Avatar Preview -->
          <form (ngSubmit)="saveMaster()" class="space-y-4">
            
            <!-- Photo Upload Area -->
            <div class="bg-slate-50 border-2 border-slate-300 rounded-2xl p-4 space-y-3">
              <label class="block text-xs font-black text-slate-800 uppercase tracking-wider">Barber Photo Avatar</label>
              <div class="flex items-center gap-4">
                <div class="w-20 h-20 rounded-2xl overflow-hidden border-2 border-orange-500 bg-orange-100 flex items-center justify-center font-black text-orange-700 text-3xl shadow-inner flex-shrink-0">
                  <img *ngIf="currentMaster.photo" [src]="currentMaster.photo" alt="Barber Photo Preview" class="w-full h-full object-cover">
                  <span *ngIf="!currentMaster.photo" class="text-4xl text-orange-600">👤</span>
                </div>
                <div class="space-y-2 flex-1">
                  <input 
                    type="file" 
                    id="barberPhotoInput"
                    accept="image/*" 
                    (change)="onPhotoSelected($event)" 
                    class="hidden"
                  >
                  <label 
                    for="barberPhotoInput" 
                    class="inline-block px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white font-black text-xs rounded-xl shadow-xs border-2 border-orange-700 cursor-pointer uppercase tracking-wider transition-all"
                  >
                    📁 Upload Photo Image
                  </label>
                  <button 
                    *ngIf="currentMaster.photo" 
                    type="button" 
                    (click)="removePhoto()" 
                    class="block text-xs font-bold text-red-600 hover:underline"
                  >
                    Remove Photo
                  </button>
                  <p class="text-[11px] text-slate-500 font-bold leading-tight">Supports PNG, JPG, WEBP. Recommended size: 500x500 square photo.</p>
                </div>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">First Name *</label>
                <input type="text" [(ngModel)]="currentMaster.first_name" name="first_name" required class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
              </div>
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">Last Name *</label>
                <input type="text" [(ngModel)]="currentMaster.last_name" name="last_name" required class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
              </div>
            </div>

            <div>
              <label class="block text-xs font-black text-slate-800 mb-1">Email Address *</label>
              <input type="email" [(ngModel)]="currentMaster.email" name="email" required class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">Phone Number</label>
                <input type="text" [(ngModel)]="currentMaster.phone" name="phone" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
              </div>
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">Experience Years</label>
                <input type="number" [(ngModel)]="currentMaster.experience_years" name="experience_years" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
              </div>
            </div>

            <div>
              <label class="block text-xs font-black text-slate-800 mb-1">Barber Bio</label>
              <textarea rows="3" [(ngModel)]="currentMaster.bio" name="bio" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl p-3 text-sm text-slate-950 focus:border-orange-500 font-bold" placeholder="Specialties, craftsmanship experience..."></textarea>
            </div>

            <div>
              <label class="block text-xs font-black text-slate-800 mb-1">Assigned Services</label>
              <div class="grid grid-cols-2 gap-2 bg-slate-50 border-2 border-slate-300 rounded-xl p-3 max-h-40 overflow-y-auto">
                <label *ngFor="let s of allServices" class="flex items-center gap-2 text-xs text-slate-950 cursor-pointer font-bold">
                  <input type="checkbox" [checked]="isServiceSelected(s.id)" (change)="toggleService(s.id)" class="w-4 h-4 rounded bg-white border-2 border-slate-400 text-orange-600 focus:ring-0">
                  <span>{{ s.name }}</span>
                </label>
              </div>
            </div>

            <div>
              <label class="block text-xs font-black text-slate-800 mb-1">{{ isEditing ? 'Password (Leave empty to keep current)' : 'Password *' }}</label>
              <input type="password" [(ngModel)]="currentMaster.password" name="password" [required]="!isEditing" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
            </div>

            <div class="flex justify-end gap-3 border-t-2 border-slate-200 pt-4">
              <button type="button" (click)="showModal = false" class="px-4 py-2 bg-slate-100 text-slate-800 rounded-xl text-sm font-black border-2 border-slate-300">Cancel</button>
              <button type="submit" [disabled]="modalLoading" class="px-6 py-2 bg-orange-600 hover:bg-orange-500 text-white font-black rounded-xl text-sm shadow-md shadow-orange-600/30 border-2 border-orange-700 uppercase tracking-wider flex items-center gap-2 disabled:opacity-50">
                <div *ngIf="modalLoading" class="w-4 h-4 rounded-full overflow-hidden border border-white border-t-transparent animate-spin"></div>
                <span>{{ modalLoading ? 'Saving...' : 'Save Barber' }}</span>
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
              Are you sure you want to delete master barber <span class="text-slate-950 font-black">"{{ masterToDelete?.first_name }} {{ masterToDelete?.last_name }}"</span>? This action cannot be undone.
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
              (click)="executeDeleteMaster()" 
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
export class MasterBarbersComponent implements OnInit {
  masters: any[] = [];
  allServices: any[] = [];
  masterRoleId = 4;
  showModal = false;
  isEditing = false;
  currentMaster: any = {};
  selectedServiceIds: number[] = [];

  showDeleteModal = false;
  masterToDelete: any = null;

  gridLoading = false;
  modalLoading = false;

  pageSuccessMessage = '';
  pageErrorMessage = '';
  modalSuccessMessage = '';
  modalErrorMessage = '';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadServices();
    this.loadRoles();
    this.loadMasters();
  }

  loadRoles(): void {
    this.apiService.get<any[]>('admin/roles').subscribe(res => {
      const role = res.find(r => r.slug === 'master');
      if (role) this.masterRoleId = role.id;
    });
  }

  loadServices(): void {
    this.apiService.get<any[]>('admin/services').subscribe(res => {
      this.allServices = res;
    });
  }

  loadMasters(): void {
    this.gridLoading = true;
    this.apiService.get<any>('admin/users', { type: 'masters' }).subscribe({
      next: (res) => {
        this.gridLoading = false;
        this.masters = res.data || [];
      },
      error: () => {
        this.gridLoading = false;
      }
    });
  }

  onPhotoSelected(event: any): void {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        this.modalErrorMessage = 'File size exceeds 5MB limit.';
        return;
      }
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.currentMaster.photo = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  removePhoto(): void {
    this.currentMaster.photo = null;
  }

  openAddModal(): void {
    this.isEditing = false;
    this.modalErrorMessage = '';
    this.modalSuccessMessage = '';
    this.selectedServiceIds = [];
    this.currentMaster = {
      first_name: '',
      last_name: '',
      email: '',
      phone: '',
      photo: null,
      role_id: this.masterRoleId,
      password: '',
      status: 'Active',
      bio: '',
      experience_years: 5,
      display_order: 1,
    };
    this.showModal = true;
  }

  openEditModal(m: any): void {
    this.isEditing = true;
    this.modalErrorMessage = '';
    this.modalSuccessMessage = '';
    this.selectedServiceIds = (m.assigned_services || []).map((s: any) => s.id);
    this.currentMaster = {
      ...m,
      role_id: this.masterRoleId,
      password: '',
      photo: m.photo || null,
      bio: m.master_profile?.bio || '',
      experience_years: m.master_profile?.experience_years || 0,
      display_order: m.master_profile?.display_order || 0,
    };
    this.showModal = true;
  }

  isServiceSelected(id: number): boolean {
    return this.selectedServiceIds.includes(id);
  }

  toggleService(id: number): void {
    if (this.isServiceSelected(id)) {
      this.selectedServiceIds = this.selectedServiceIds.filter(sId => sId !== id);
    } else {
      this.selectedServiceIds.push(id);
    }
  }

  saveMaster(): void {
    this.modalErrorMessage = '';
    this.modalSuccessMessage = '';
    this.modalLoading = true;

    const payload = {
      ...this.currentMaster,
      role_id: this.masterRoleId,
      services: this.selectedServiceIds,
    };

    if (this.isEditing) {
      this.apiService.put(`admin/users/${this.currentMaster.id}`, payload).subscribe({
        next: () => {
          this.modalLoading = false;
          this.modalSuccessMessage = `Master barber "${this.currentMaster.first_name} ${this.currentMaster.last_name}" updated successfully!`;
          this.pageSuccessMessage = `Master barber "${this.currentMaster.first_name} ${this.currentMaster.last_name}" updated successfully!`;
          setTimeout(() => {
            this.showModal = false;
          }, 1000);
          this.loadMasters();
        },
        error: (err) => {
          this.modalLoading = false;
          this.modalErrorMessage = err.error?.message || 'Error updating master barber.';
        }
      });
    } else {
      this.apiService.post('admin/users', payload).subscribe({
        next: () => {
          this.modalLoading = false;
          this.modalSuccessMessage = `New master barber "${this.currentMaster.first_name} ${this.currentMaster.last_name}" created successfully!`;
          this.pageSuccessMessage = `New master barber "${this.currentMaster.first_name} ${this.currentMaster.last_name}" created successfully!`;
          setTimeout(() => {
            this.showModal = false;
          }, 1000);
          this.loadMasters();
        },
        error: (err) => {
          this.modalLoading = false;
          this.modalErrorMessage = err.error?.message || 'Error creating master barber.';
        }
      });
    }
  }

  confirmDeleteMaster(m: any): void {
    this.pageErrorMessage = '';
    this.pageSuccessMessage = '';
    this.masterToDelete = m;
    this.showDeleteModal = true;
  }

  executeDeleteMaster(): void {
    if (!this.masterToDelete) return;
    const m = this.masterToDelete;

    this.showDeleteModal = false;
    this.gridLoading = true;

    this.apiService.delete(`admin/users/${m.id}`).subscribe({
      next: () => {
        this.gridLoading = false;
        this.pageSuccessMessage = `Master barber "${m.first_name} ${m.last_name}" deleted successfully.`;
        this.masterToDelete = null;
        this.loadMasters();
      },
      error: (err) => {
        this.gridLoading = false;
        this.pageErrorMessage = err.error?.message || 'Error deleting master barber.';
        this.masterToDelete = null;
      }
    });
  }
}
