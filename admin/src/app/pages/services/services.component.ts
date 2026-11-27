import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-black text-slate-950 tracking-wide">Services Catalog</h1>
          <p class="text-slate-500 text-sm mt-1 font-bold">Manage barber services, pricing, durations, and buffer times</p>
        </div>
        <button (click)="openAddModal()" class="px-5 py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-black rounded-xl shadow-md shadow-orange-600/30 transition-all border-2 border-orange-700 uppercase tracking-wider flex items-center gap-2 text-sm">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
          Add Service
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

      <!-- Services Grid Container -->
      <div class="relative min-h-[200px]">
        <!-- Grid Inline Loading Indicator -->
        <div *ngIf="gridLoading" class="absolute inset-0 bg-white/80 backdrop-blur-xs flex items-center justify-center gap-3 z-10 rounded-2xl border-2 border-slate-300">
          <div class="w-8 h-8 rounded-full overflow-hidden border-2 border-orange-600 bg-slate-950 p-0.5 animate-spin">
            <img src="assets/logo.png" alt="Loading" class="w-full h-full object-cover rounded-full">
          </div>
          <span class="text-sm font-black text-slate-950 uppercase tracking-wider">Loading Services Catalog...</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div *ngFor="let s of services" class="bg-white border-2 border-slate-300 rounded-2xl p-6 relative flex flex-col justify-between hover:border-orange-500 transition-all shadow-sm">
            <div>
              <div class="flex items-center justify-between mb-3">
                <span class="px-3 py-1 bg-orange-50 text-orange-700 border-2 border-orange-300 text-xs font-black rounded-full uppercase">
                  Order: #{{ s.display_order }}
                </span>
                <span [ngClass]="s.status === 'Active' ? 'bg-emerald-50 text-emerald-800 border-emerald-300' : 'bg-red-50 text-red-800 border-red-300'" class="px-3 py-1 text-xs font-black rounded-full border-2">
                  {{ s.status }}
                </span>
              </div>

              <h3 class="text-lg font-black text-slate-950 mb-1">{{ s.name }}</h3>
              <p class="text-xs text-slate-600 mb-4 line-clamp-2 font-bold">{{ s.description || 'No description provided.' }}</p>

              <div class="grid grid-cols-3 gap-2 bg-slate-50 border-2 border-slate-300 rounded-xl p-3 text-center mb-6">
                <div>
                  <p class="text-[10px] text-slate-500 uppercase font-black">Duration</p>
                  <p class="text-sm font-black text-slate-950 mt-0.5">{{ s.duration_minutes }} Mins</p>
                </div>
                <div>
                  <p class="text-[10px] text-slate-500 uppercase font-black">Price</p>
                  <p class="text-sm font-black text-emerald-700 mt-0.5">\${{ s.price | number:'1.2-2' }}</p>
                </div>
                <div>
                  <p class="text-[10px] text-slate-500 uppercase font-black">Buffer</p>
                  <p class="text-sm font-black text-slate-800 mt-0.5">{{ s.buffer_minutes || 0 }} Mins</p>
                </div>
              </div>
            </div>

            <div class="flex items-center justify-end gap-2 border-t-2 border-slate-200 pt-4">
              <button (click)="editService(s)" class="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-black rounded-lg border-2 border-slate-300">
                Edit
              </button>
              <button (click)="confirmDeleteService(s)" class="px-3.5 py-1.5 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-black rounded-lg border-2 border-red-300">
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Add / Edit Modal Popup -->
      <div *ngIf="showModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
        <div class="bg-white border-2 border-slate-300 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-5 relative">
          
          <!-- Modal Header with Small Spinning Logo Loading Indicator -->
          <div class="flex items-center justify-between border-b-2 border-slate-200 pb-4">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-full overflow-hidden border-2 border-orange-600 bg-slate-950 p-0.5" [ngClass]="{'animate-spin': modalLoading}">
                <img src="assets/logo.png" alt="Logo" class="w-full h-full object-cover rounded-full">
              </div>
              <div>
                <h2 class="text-lg font-black text-slate-950">{{ editId ? 'Edit Service' : 'Add New Service' }}</h2>
                <p class="text-xs text-orange-600 font-bold" *ngIf="modalLoading">Saving service catalog item...</p>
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

          <form (ngSubmit)="saveService()" class="space-y-4">
            <div>
              <label class="block text-xs font-black text-slate-800 mb-1">Service Name *</label>
              <input type="text" [(ngModel)]="form.name" name="name" required placeholder="e.g. Classic Haircut" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">Duration (Minutes) *</label>
                <input type="number" [(ngModel)]="form.duration_minutes" name="duration_minutes" required min="5" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
              </div>
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">Price ($) *</label>
                <input type="number" step="0.01" [(ngModel)]="form.price" name="price" required min="0" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">Buffer Time (Minutes)</label>
                <input type="number" [(ngModel)]="form.buffer_minutes" name="buffer_minutes" min="0" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
              </div>
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">Display Order</label>
                <input type="number" [(ngModel)]="form.display_order" name="display_order" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
              </div>
            </div>

            <div>
              <label class="block text-xs font-black text-slate-800 mb-1">Status</label>
              <select [(ngModel)]="form.status" name="status" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div>
              <label class="block text-xs font-black text-slate-800 mb-1">Description</label>
              <textarea [(ngModel)]="form.description" name="description" rows="3" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl p-3 text-sm text-slate-950 focus:border-orange-500 font-bold"></textarea>
            </div>

            <div class="flex justify-end gap-3 border-t-2 border-slate-200 pt-4">
              <button type="button" (click)="showModal = false" class="px-4 py-2 bg-slate-100 text-slate-800 rounded-xl text-sm font-black border-2 border-slate-300">Cancel</button>
              <button type="submit" [disabled]="modalLoading" class="px-6 py-2 bg-orange-600 hover:bg-orange-500 text-white font-black rounded-xl text-sm shadow-md shadow-orange-600/30 border-2 border-orange-700 uppercase tracking-wider flex items-center gap-2 disabled:opacity-50">
                <div *ngIf="modalLoading" class="w-4 h-4 rounded-full overflow-hidden border border-white border-t-transparent animate-spin"></div>
                <span>{{ modalLoading ? 'Saving...' : 'Save Service' }}</span>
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
              Are you sure you want to delete service <span class="text-slate-950 font-black">"{{ serviceToDelete?.name }}"</span>? This action cannot be undone.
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
              (click)="executeDeleteService()" 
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
export class ServicesComponent implements OnInit {
  services: any[] = [];
  showModal = false;
  editId: number | null = null;

  showDeleteModal = false;
  serviceToDelete: any = null;

  gridLoading = false;
  modalLoading = false;

  pageSuccessMessage = '';
  pageErrorMessage = '';
  modalSuccessMessage = '';
  modalErrorMessage = '';

  form: any = {
    name: '',
    duration_minutes: 30,
    price: 35.00,
    buffer_minutes: 5,
    description: '',
    display_order: 1,
    status: 'Active',
  };

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadServices();
  }

  loadServices(): void {
    this.gridLoading = true;
    this.apiService.get<any[]>('admin/services').subscribe({
      next: (res) => {
        this.gridLoading = false;
        this.services = res;
      },
      error: () => {
        this.gridLoading = false;
      }
    });
  }

  openAddModal(): void {
    this.editId = null;
    this.modalErrorMessage = '';
    this.modalSuccessMessage = '';
    this.form = { name: '', duration_minutes: 30, price: 35.00, buffer_minutes: 5, description: '', display_order: this.services.length + 1, status: 'Active' };
    this.showModal = true;
  }

  editService(s: any): void {
    this.editId = s.id;
    this.modalErrorMessage = '';
    this.modalSuccessMessage = '';
    this.form = { name: s.name, duration_minutes: s.duration_minutes, price: s.price, buffer_minutes: s.buffer_minutes, description: s.description, display_order: s.display_order, status: s.status };
    this.showModal = true;
  }

  saveService(): void {
    this.modalErrorMessage = '';
    this.modalSuccessMessage = '';
    this.modalLoading = true;

    if (this.editId) {
      this.apiService.put(`admin/services/${this.editId}`, this.form).subscribe({
        next: () => {
          this.modalLoading = false;
          this.modalSuccessMessage = `Service "${this.form.name}" updated successfully!`;
          this.pageSuccessMessage = `Service "${this.form.name}" updated successfully!`;
          setTimeout(() => {
            this.showModal = false;
          }, 1000);
          this.loadServices();
        },
        error: (err) => {
          this.modalLoading = false;
          this.modalErrorMessage = err.error?.message || 'Error updating service.';
        }
      });
    } else {
      this.apiService.post('admin/services', this.form).subscribe({
        next: () => {
          this.modalLoading = false;
          this.modalSuccessMessage = `New service "${this.form.name}" created successfully!`;
          this.pageSuccessMessage = `New service "${this.form.name}" created successfully!`;
          setTimeout(() => {
            this.showModal = false;
          }, 1000);
          this.loadServices();
        },
        error: (err) => {
          this.modalLoading = false;
          this.modalErrorMessage = err.error?.message || 'Error creating service.';
        }
      });
    }
  }

  confirmDeleteService(s: any): void {
    this.pageErrorMessage = '';
    this.pageSuccessMessage = '';
    this.serviceToDelete = s;
    this.showDeleteModal = true;
  }

  executeDeleteService(): void {
    if (!this.serviceToDelete) return;
    const s = this.serviceToDelete;

    this.showDeleteModal = false;
    this.gridLoading = true;

    this.apiService.delete(`admin/services/${s.id}`).subscribe({
      next: () => {
        this.gridLoading = false;
        this.pageSuccessMessage = `Service "${s.name}" deleted successfully.`;
        this.serviceToDelete = null;
        this.loadServices();
      },
      error: (err) => {
        this.gridLoading = false;
        this.pageErrorMessage = err.error?.message || 'Error deleting service.';
        this.serviceToDelete = null;
      }
    });
  }
}
