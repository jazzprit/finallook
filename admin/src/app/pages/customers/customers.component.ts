import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-black text-slate-950 tracking-wide">Customer Management</h1>
          <p class="text-slate-500 text-sm mt-1 font-bold">Client database, appointment history, and duplicate detection</p>
        </div>
        <button (click)="openAddModal()" class="px-5 py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-black rounded-xl shadow-md shadow-orange-600/30 transition-all flex items-center gap-2 text-sm border-2 border-orange-700 uppercase tracking-wider">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
          Add Customer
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

      <!-- Search & Filters -->
      <div class="bg-white border-2 border-slate-300 rounded-2xl p-4 flex justify-between items-center shadow-sm">
        <div class="w-full md:w-96 relative">
          <input 
            type="text" 
            [(ngModel)]="search" 
            (input)="loadCustomers()"
            placeholder="Search by customer name, email, or phone..." 
            class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-950 placeholder-slate-400 focus:outline-none focus:border-orange-500 font-bold"
          />
          <svg class="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
        </div>
      </div>

      <!-- Customers Table Container -->
      <div class="bg-white border-2 border-slate-300 rounded-2xl overflow-hidden shadow-sm relative min-h-[200px]">
        <!-- Table Inline Loading Indicator -->
        <div *ngIf="tableLoading" class="absolute inset-0 bg-white/80 backdrop-blur-xs flex items-center justify-center gap-3 z-10">
          <div class="w-8 h-8 rounded-full overflow-hidden border-2 border-orange-600 bg-slate-950 p-0.5 animate-spin">
            <img src="assets/logo.png" alt="Loading" class="w-full h-full object-cover rounded-full">
          </div>
          <span class="text-sm font-black text-slate-950 uppercase tracking-wider">Loading Customers...</span>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-100 border-b-2 border-slate-300 text-xs font-black text-slate-700 uppercase tracking-wider">
                <th class="p-4">Customer Name</th>
                <th class="p-4">Email Address</th>
                <th class="p-4">Phone</th>
                <th class="p-4">Total Appts</th>
                <th class="p-4">Notes</th>
                <th class="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y-2 divide-slate-200 text-sm">
              <tr *ngFor="let c of customers" class="hover:bg-slate-50 transition-colors">
                <td class="p-4">
                  <div class="flex items-center gap-3">
                    <div class="w-9 h-9 bg-orange-100 border-2 border-orange-400 text-orange-700 rounded-full flex items-center justify-center font-black">
                      {{ c && c.first_name ? c.first_name[0] : 'C' }}
                    </div>
                    <div>
                      <p class="font-black text-slate-950">{{ c.first_name }} {{ c.last_name }}</p>
                      <p class="text-xs text-slate-500 font-bold">ID: #{{ c.id }}</p>
                    </div>
                  </div>
                </td>
                <td class="p-4 text-slate-800 font-bold">{{ c.email }}</td>
                <td class="p-4 text-slate-800 font-mono text-xs font-black">{{ c.phone }}</td>
                <td class="p-4">
                  <span class="px-2.5 py-1 bg-orange-50 text-orange-700 border-2 border-orange-300 font-black rounded-lg text-xs">
                    {{ c.appointments_count || 0 }} Appts
                  </span>
                </td>
                <td class="p-4 text-xs text-slate-600 max-w-xs truncate font-bold">{{ c.notes || 'No notes' }}</td>
                <td class="p-4 text-right space-x-2">
                  <button (click)="editCustomer(c)" class="p-2 text-slate-500 hover:text-orange-600 rounded-lg hover:bg-slate-100 transition-colors">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                  </button>
                  <button (click)="confirmDeleteCustomer(c)" class="p-2 text-slate-500 hover:text-red-600 rounded-lg hover:bg-slate-100 transition-colors">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                  </button>
                </td>
              </tr>
              <tr *ngIf="customers.length === 0 && !tableLoading">
                <td colspan="6" class="p-8 text-center text-slate-500 font-bold text-sm">No customers found.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Add / Edit Customer Modal Popup -->
      <div *ngIf="showModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
        <div class="bg-white border-2 border-slate-300 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-5 relative overflow-hidden">
          
          <!-- Modal Header with Small Spinning Logo Loading Indicator -->
          <div class="flex items-center justify-between border-b-2 border-slate-200 pb-4">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-full overflow-hidden border-2 border-orange-600 bg-slate-950 p-0.5" [ngClass]="{'animate-spin': modalLoading}">
                <img src="assets/logo.png" alt="Logo" class="w-full h-full object-cover rounded-full">
              </div>
              <div>
                <h2 class="text-lg font-black text-slate-950">{{ editId ? 'Edit Customer' : 'Add New Customer' }}</h2>
                <p class="text-xs text-orange-600 font-bold" *ngIf="modalLoading">Saving customer record...</p>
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

          <div *ngIf="duplicateAlert" class="bg-orange-50 border-2 border-orange-300 text-orange-900 px-4 py-3 rounded-2xl text-xs font-bold shadow-sm">
            {{ duplicateAlert }}
          </div>

          <form (ngSubmit)="saveCustomer()" class="space-y-4">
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
                <input type="email" [(ngModel)]="form.email" (blur)="checkDuplicate()" name="email" required class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
              </div>
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">Phone *</label>
                <input type="text" [(ngModel)]="form.phone" (blur)="checkDuplicate()" name="phone" required class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
              </div>
            </div>

            <div>
              <label class="block text-xs font-black text-slate-800 mb-1">Customer Notes / Preferences</label>
              <textarea [(ngModel)]="form.notes" name="notes" rows="3" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl p-3 text-sm text-slate-950 focus:border-orange-500 font-bold"></textarea>
            </div>

            <div class="flex justify-end gap-3 border-t-2 border-slate-200 pt-4">
              <button type="button" (click)="showModal = false" class="px-4 py-2 bg-slate-100 text-slate-800 rounded-xl text-sm font-black border-2 border-slate-300">Cancel</button>
              <button type="submit" [disabled]="modalLoading" class="px-6 py-2 bg-orange-600 hover:bg-orange-500 text-white font-black rounded-xl text-sm shadow-md shadow-orange-600/30 border-2 border-orange-700 uppercase tracking-wider flex items-center gap-2 disabled:opacity-50">
                <div *ngIf="modalLoading" class="w-4 h-4 rounded-full overflow-hidden border border-white border-t-transparent animate-spin"></div>
                <span>{{ modalLoading ? 'Saving...' : 'Save Customer' }}</span>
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
              Are you sure you want to delete customer <span class="text-slate-950 font-black">"{{ customerToDelete?.first_name }} {{ customerToDelete?.last_name }}"</span>? This action cannot be undone.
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
              (click)="executeDeleteCustomer()" 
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
export class CustomersComponent implements OnInit {
  customers: any[] = [];
  search = '';
  showModal = false;
  editId: number | null = null;
  duplicateAlert = '';

  showDeleteModal = false;
  customerToDelete: any = null;

  tableLoading = false;
  modalLoading = false;

  pageSuccessMessage = '';
  pageErrorMessage = '';
  modalSuccessMessage = '';
  modalErrorMessage = '';

  form: any = {
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    status: 'Active',
    notes: '',
  };

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers(): void {
    this.tableLoading = true;
    this.apiService.get<any>('admin/customers', { search: this.search }).subscribe({
      next: (res) => {
        this.tableLoading = false;
        this.customers = res.data || [];
      },
      error: () => {
        this.tableLoading = false;
      }
    });
  }

  openAddModal(): void {
    this.editId = null;
    this.duplicateAlert = '';
    this.modalErrorMessage = '';
    this.modalSuccessMessage = '';
    this.form = { first_name: '', last_name: '', email: '', phone: '', status: 'Active', notes: '' };
    this.showModal = true;
  }

  editCustomer(c: any): void {
    this.editId = c.id;
    this.duplicateAlert = '';
    this.modalErrorMessage = '';
    this.modalSuccessMessage = '';
    this.form = { first_name: c.first_name, last_name: c.last_name, email: c.email, phone: c.phone, status: c.status, notes: c.notes };
    this.showModal = true;
  }

  checkDuplicate(): void {
    if (!this.editId && (this.form.email || this.form.phone)) {
      this.apiService.get<any>('admin/customers/check-duplicate', { email: this.form.email, phone: this.form.phone }).subscribe(res => {
        if (res.exists) {
          this.duplicateAlert = `Notice: Customer "${res.customer.first_name} ${res.customer.last_name}" already exists with this email/phone. Creating a new appointment will reuse their existing customer record automatically.`;
        } else {
          this.duplicateAlert = '';
        }
      });
    }
  }

  saveCustomer(): void {
    this.modalErrorMessage = '';
    this.modalSuccessMessage = '';
    this.modalLoading = true;

    if (this.editId) {
      this.apiService.put(`admin/customers/${this.editId}`, this.form).subscribe({
        next: () => {
          this.modalLoading = false;
          this.modalSuccessMessage = `Customer "${this.form.first_name} ${this.form.last_name}" updated successfully!`;
          this.pageSuccessMessage = `Customer "${this.form.first_name} ${this.form.last_name}" updated successfully!`;
          setTimeout(() => {
            this.showModal = false;
          }, 1000);
          this.loadCustomers();
        },
        error: (err) => {
          this.modalLoading = false;
          this.modalErrorMessage = err.error?.message || 'Error updating customer record.';
        }
      });
    } else {
      this.apiService.post('admin/customers', this.form).subscribe({
        next: () => {
          this.modalLoading = false;
          this.modalSuccessMessage = `New customer "${this.form.first_name} ${this.form.last_name}" created successfully!`;
          this.pageSuccessMessage = `New customer "${this.form.first_name} ${this.form.last_name}" created successfully!`;
          setTimeout(() => {
            this.showModal = false;
          }, 1000);
          this.loadCustomers();
        },
        error: (err) => {
          this.modalLoading = false;
          if (err.status === 409 && err.error?.customer) {
            this.duplicateAlert = `Customer already exists: ${err.error.customer.first_name} ${err.error.customer.last_name}`;
            this.modalErrorMessage = `Customer already exists: ${err.error.customer.first_name} ${err.error.customer.last_name}`;
          } else {
            this.modalErrorMessage = err.error?.message || 'Error creating customer record.';
          }
        }
      });
    }
  }

  confirmDeleteCustomer(c: any): void {
    this.pageErrorMessage = '';
    this.pageSuccessMessage = '';
    this.customerToDelete = c;
    this.showDeleteModal = true;
  }

  executeDeleteCustomer(): void {
    if (!this.customerToDelete) return;
    const c = this.customerToDelete;

    this.showDeleteModal = false;
    this.tableLoading = true;

    this.apiService.delete(`admin/customers/${c.id}`).subscribe({
      next: () => {
        this.tableLoading = false;
        this.pageSuccessMessage = `Customer "${c.first_name} ${c.last_name}" deleted successfully.`;
        this.customerToDelete = null;
        this.loadCustomers();
      },
      error: (err) => {
        this.tableLoading = false;
        this.pageErrorMessage = err.error?.message || 'Error deleting customer.';
        this.customerToDelete = null;
      }
    });
  }
}
