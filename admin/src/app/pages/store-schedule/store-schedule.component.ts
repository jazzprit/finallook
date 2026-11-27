import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-store-schedule',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="space-y-8">
      <div>
        <h1 class="text-2xl font-black text-slate-950 tracking-wide">Store Hours & Schedule Exceptions</h1>
        <p class="text-slate-500 text-sm mt-1 font-bold">Configure weekly operating schedule and store/master holiday exceptions</p>
      </div>

      <!-- Outer Page Success Alert Banner -->
      <div *ngIf="successMessage" class="bg-emerald-50 border-2 border-emerald-300 text-emerald-900 px-5 py-4 rounded-2xl font-extrabold text-sm shadow-sm flex items-center justify-between transition-all">
        <div class="flex items-center gap-3">
          <span class="w-7 h-7 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center font-black text-xs border border-emerald-300">✓</span>
          <span>{{ successMessage }}</span>
        </div>
        <button (click)="successMessage = ''" class="text-emerald-700 hover:text-emerald-950 font-black text-lg">&times;</button>
      </div>

      <!-- Outer Page Error Alert Banner -->
      <div *ngIf="errorMessage" class="bg-red-50 border-2 border-red-300 text-red-900 px-5 py-4 rounded-2xl font-extrabold text-sm shadow-sm flex items-center justify-between transition-all">
        <div class="flex items-center gap-3">
          <span class="w-7 h-7 bg-red-100 text-red-700 rounded-full flex items-center justify-center font-black text-xs border border-red-300">⚠️</span>
          <span>{{ errorMessage }}</span>
        </div>
        <button (click)="errorMessage = ''" class="text-red-700 hover:text-red-950 font-black text-lg">&times;</button>
      </div>

      <!-- Weekly Operating Schedule -->
      <div class="bg-white border-2 border-slate-300 rounded-2xl p-6 space-y-6 shadow-sm">
        <div class="flex items-center justify-between border-b-2 border-slate-200 pb-4">
          <div>
            <h2 class="text-lg font-black text-slate-950">Regular Store Operating Hours</h2>
            <p class="text-xs text-slate-500 font-bold">Weekly open/close times</p>
          </div>
          <button (click)="saveStoreHours()" class="px-5 py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-black rounded-xl text-sm transition-all shadow-md shadow-orange-600/30 border-2 border-orange-700 uppercase tracking-wider">
            Save Store Hours
          </button>
        </div>

        <div class="space-y-3">
          <div *ngFor="let h of storeHours" class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-slate-50 border-2 border-slate-200 rounded-xl">
            <div class="flex items-center gap-3 w-40">
              <input type="checkbox" [(ngModel)]="h.is_open" class="w-4 h-4 rounded bg-white border-2 border-slate-400 text-orange-600 focus:ring-0">
              <span class="font-black text-sm" [ngClass]="h.is_open ? 'text-slate-950' : 'text-slate-400'">{{ getDayName(h.day_of_week) }}</span>
            </div>

            <div *ngIf="h.is_open" class="flex items-center gap-4 text-sm font-bold">
              <div class="flex items-center gap-2">
                <span class="text-xs text-slate-700 font-black">Open:</span>
                <input type="time" [(ngModel)]="h.opening_time" class="bg-white border-2 border-slate-300 rounded-lg px-3 py-1.5 text-slate-950 text-xs font-black">
              </div>
              <div class="flex items-center gap-2">
                <span class="text-xs text-slate-700 font-black">Close:</span>
                <input type="time" [(ngModel)]="h.closing_time" class="bg-white border-2 border-slate-300 rounded-lg px-3 py-1.5 text-slate-950 text-xs font-black">
              </div>
            </div>

            <div *ngIf="!h.is_open" class="text-xs font-black text-red-700 uppercase tracking-wider">
              CLOSED
            </div>
          </div>
        </div>
      </div>

      <!-- Schedule Exceptions (Store Days) -->
      <div class="bg-white border-2 border-slate-300 rounded-2xl p-6 space-y-6 shadow-sm">
        <div class="flex items-center justify-between border-b-2 border-slate-200 pb-4">
          <div>
            <h2 class="text-lg font-black text-slate-950">Store & Barber Schedule Exceptions / Days Off</h2>
            <p class="text-xs text-slate-500 font-bold">Holidays, personal days off, vacation days</p>
          </div>
          <button (click)="openAddExceptionModal()" class="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-950 font-black rounded-xl text-sm transition-all border-2 border-slate-300">
            + Add Schedule Exception
          </button>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-100 border-b-2 border-slate-200 text-xs font-black text-slate-700 uppercase tracking-wider">
                <th class="p-4">Owner</th>
                <th class="p-4">Type</th>
                <th class="p-4">Date Range</th>
                <th class="p-4">Description</th>
                <th class="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y-2 divide-slate-200 text-sm">
              <tr *ngFor="let day of storeDays" class="hover:bg-slate-50">
                <td class="p-4">
                  <span class="font-black text-slate-950" *ngIf="day.owner_type === 'STORE'">🏪 Entire Store</span>
                  <span class="font-black text-orange-700" *ngIf="day.owner_type === 'MASTER'">💈 {{ day.master?.full_name || (day.master?.first_name ? day.master.first_name + ' ' + day.master.last_name : 'Barber') }}</span>
                </td>
                <td class="p-4">
                  <span class="px-2.5 py-1 bg-slate-100 text-slate-800 text-xs font-black rounded-lg border-2 border-slate-300">{{ day.type }}</span>
                </td>
                <td class="p-4 text-slate-800 text-xs font-mono font-black">
                  {{ formatOnlyDate(day.from_date) }} <span *ngIf="day.type === 'MULTIPLE'">to {{ formatOnlyDate(day.to_date) }}</span>
                </td>
                <td class="p-4 text-slate-600 text-xs font-bold">{{ day.description || 'No reason provided' }}</td>
                <td class="p-4 text-right">
                  <button (click)="confirmDeleteStoreDay(day.id)" class="text-red-700 hover:text-red-900 text-xs font-black">Delete</button>
                </td>
              </tr>
              <tr *ngIf="storeDays.length === 0">
                <td colspan="5" class="p-6 text-center text-slate-500 text-xs font-bold">No active schedule exceptions defined.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Add Exception Modal Popup with Inner Alert Banner -->
      <div *ngIf="showExceptionModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
        <div class="bg-white border-2 border-slate-300 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
          <div class="flex items-center justify-between border-b-2 border-slate-200 pb-4">
            <h2 class="text-lg font-black text-slate-950">Add Schedule Exception</h2>
            <button (click)="showExceptionModal = false" class="text-slate-400 hover:text-slate-800 text-2xl font-black">&times;</button>
          </div>

          <!-- Error Alert Banner Inside Modal Popup -->
          <div *ngIf="modalErrorMessage" class="bg-red-50 border-2 border-red-300 text-red-900 px-4 py-3 rounded-2xl font-extrabold text-xs shadow-sm flex items-center justify-between transition-all">
            <div class="flex items-center gap-2">
              <span class="w-6 h-6 bg-red-100 text-red-700 rounded-full flex items-center justify-center font-black text-[10px] border border-red-300">⚠️</span>
              <span>{{ modalErrorMessage }}</span>
            </div>
            <button (click)="modalErrorMessage = ''" class="text-red-700 hover:text-red-950 font-black text-base">&times;</button>
          </div>

          <!-- Success Alert Banner Inside Modal Popup -->
          <div *ngIf="modalSuccessMessage" class="bg-emerald-50 border-2 border-emerald-300 text-emerald-900 px-4 py-3 rounded-2xl font-extrabold text-xs shadow-sm flex items-center justify-between transition-all">
            <div class="flex items-center gap-2">
              <span class="w-6 h-6 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center font-black text-[10px] border border-emerald-300">✓</span>
              <span>{{ modalSuccessMessage }}</span>
            </div>
            <button (click)="modalSuccessMessage = ''" class="text-emerald-700 hover:text-emerald-950 font-black text-base">&times;</button>
          </div>

          <form (ngSubmit)="saveStoreDay()" class="space-y-4">
            <div>
              <label class="block text-xs font-black text-slate-800 mb-1">Applicable To</label>
              <select [(ngModel)]="exceptionForm.owner_type" name="owner_type" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
                <option value="STORE">🏪 Entire Store (Store Holiday)</option>
                <option value="MASTER">💈 Specific Barber (Barber Time Off)</option>
              </select>
            </div>

            <div *ngIf="exceptionForm.owner_type === 'MASTER'">
              <label class="block text-xs font-black text-slate-800 mb-1">Select Master Barber *</label>
              <select [(ngModel)]="exceptionForm.owner_id" name="owner_id" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
                <option *ngFor="let m of masters" [value]="m.id">
                  💈 {{ m.full_name || (m.first_name + ' ' + m.last_name) }} ({{ m.email }})
                </option>
              </select>
            </div>

            <div>
              <label class="block text-xs font-black text-slate-800 mb-1">Duration Type</label>
              <select [(ngModel)]="exceptionForm.type" name="type" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
                <option value="SINGLE">Single Day Exception</option>
                <option value="MULTIPLE">Multiple Days Exception</option>
              </select>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">From Date</label>
                <input type="date" [(ngModel)]="exceptionForm.from_date" name="from_date" required class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
              </div>
              <div *ngIf="exceptionForm.type === 'MULTIPLE'">
                <label class="block text-xs font-black text-slate-800 mb-1">To Date</label>
                <input type="date" [(ngModel)]="exceptionForm.to_date" name="to_date" required class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
              </div>
            </div>

            <div>
              <label class="block text-xs font-black text-slate-800 mb-1">Description / Reason</label>
              <input type="text" [(ngModel)]="exceptionForm.description" name="description" placeholder="e.g. Christmas Holiday / Vacation" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
            </div>

            <div class="flex justify-end gap-3 border-t-2 border-slate-200 pt-4">
              <button type="button" (click)="showExceptionModal = false" class="px-4 py-2 bg-slate-100 text-slate-800 rounded-xl text-sm font-black border-2 border-slate-300">Cancel</button>
              <button type="submit" class="px-5 py-2 bg-orange-600 hover:bg-orange-500 text-white rounded-xl text-sm font-black shadow-md shadow-orange-600/30 border-2 border-orange-700 uppercase tracking-wider">Save Exception</button>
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
              Are you sure you want to delete this schedule exception? This action cannot be undone.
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
              (click)="executeDeleteStoreDay()" 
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
export class StoreScheduleComponent implements OnInit {
  storeHours: any[] = [];
  storeDays: any[] = [];
  masters: any[] = [];
  showExceptionModal = false;

  showDeleteModal = false;
  idToDelete: number | null = null;

  successMessage = '';
  errorMessage = '';
  modalErrorMessage = '';
  modalSuccessMessage = '';

  exceptionForm: any = {
    owner_type: 'STORE',
    owner_id: null,
    type: 'SINGLE',
    from_date: new Date().toISOString().split('T')[0],
    to_date: new Date().toISOString().split('T')[0],
    description: '',
    status: 'Active',
  };

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadHours();
    this.loadStoreDays();
    this.loadMasters();
  }

  getDayName(day: number): string {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[day] || 'Day';
  }

  formatOnlyDate(dateStr: string): string {
    if (!dateStr) return '';
    return dateStr.split('T')[0];
  }

  loadHours(): void {
    this.apiService.get<any[]>('admin/store-hours').subscribe(res => this.storeHours = res);
  }

  saveStoreHours(): void {
    this.successMessage = '';
    this.errorMessage = '';

    this.apiService.post('admin/store-hours', { hours: this.storeHours }).subscribe({
      next: () => {
        this.successMessage = 'Store operating hours updated successfully!';
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Error updating store hours.';
      }
    });
  }

  loadStoreDays(): void {
    this.apiService.get<any[]>('admin/store-days').subscribe(res => this.storeDays = res);
  }

  loadMasters(): void {
    this.apiService.get<any>('admin/users', { type: 'masters' }).subscribe(res => {
      this.masters = res.data || [];
      if (this.masters.length > 0) this.exceptionForm.owner_id = this.masters[0].id;
    });
  }

  openAddExceptionModal(): void {
    this.modalErrorMessage = '';
    this.modalSuccessMessage = '';
    this.exceptionForm.from_date = new Date().toISOString().split('T')[0];
    this.exceptionForm.to_date = new Date().toISOString().split('T')[0];
    this.showExceptionModal = true;
  }

  saveStoreDay(): void {
    this.modalErrorMessage = '';
    this.modalSuccessMessage = '';

    if (this.exceptionForm.type === 'SINGLE') {
      this.exceptionForm.to_date = this.exceptionForm.from_date;
    } else if (this.exceptionForm.type === 'MULTIPLE') {
      if (this.exceptionForm.to_date < this.exceptionForm.from_date) {
        this.modalErrorMessage = 'The to date field must be a date after or equal to from date.';
        return;
      }
    }

    this.apiService.post('admin/store-days', this.exceptionForm).subscribe({
      next: () => {
        this.modalSuccessMessage = 'Schedule exception created successfully!';
        this.successMessage = 'Schedule exception created successfully!';
        setTimeout(() => {
          this.showExceptionModal = false;
        }, 1000);
        this.loadStoreDays();
      },
      error: (err) => {
        let msg = 'The to date field must be a date after or equal to from date.';
        if (err.error?.errors?.to_date?.[0]) {
          msg = err.error.errors.to_date[0];
        } else if (err.error?.errors?.from_date?.[0]) {
          msg = err.error.errors.from_date[0];
        } else if (err.error?.message) {
          msg = err.error.message;
        } else if (err.error?.reason) {
          msg = err.error.reason;
        }
        this.modalErrorMessage = msg;
      }
    });
  }

  confirmDeleteStoreDay(id: number): void {
    this.successMessage = '';
    this.errorMessage = '';
    this.idToDelete = id;
    this.showDeleteModal = true;
  }

  executeDeleteStoreDay(): void {
    if (!this.idToDelete) return;
    const id = this.idToDelete;

    this.showDeleteModal = false;

    this.apiService.delete(`admin/store-days/${id}`).subscribe({
      next: () => {
        this.successMessage = 'Schedule exception deleted successfully.';
        this.idToDelete = null;
        this.loadStoreDays();
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Error deleting schedule exception.';
        this.idToDelete = null;
      }
    });
  }
}
