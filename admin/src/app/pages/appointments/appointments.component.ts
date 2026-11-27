import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-black text-slate-950 tracking-wide">Appointments Management</h1>
          <p class="text-slate-500 text-sm mt-1 font-bold">View, schedule, edit, and manage barber shop bookings</p>
        </div>
        <button (click)="openAddModal()" class="px-5 py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-black rounded-xl shadow-md shadow-orange-600/30 transition-all flex items-center gap-2 text-sm border-2 border-orange-700 uppercase tracking-wider">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
          New Appointment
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

      <!-- Status Filter Tabs: Upcoming (Default), Completed, Cancelled, No Show, and All -->
      <div class="bg-white border-2 border-slate-300 rounded-2xl p-4 flex flex-col md:flex-row gap-4 justify-between items-center shadow-sm">
        <div class="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 font-black">
          <button 
            (click)="setStatusFilter('Upcoming')" 
            [ngClass]="selectedStatus === 'Upcoming' ? 'bg-orange-600 text-white font-black border-2 border-orange-700 shadow-sm' : 'bg-slate-100 text-slate-800 border-2 border-slate-300 hover:bg-slate-200'" 
            class="px-4 py-2 rounded-xl text-xs uppercase tracking-wider transition-all whitespace-nowrap flex items-center gap-2"
          >
            <span>📅 Upcoming</span>
          </button>

          <button 
            (click)="setStatusFilter('Completed')" 
            [ngClass]="selectedStatus === 'Completed' ? 'bg-emerald-600 text-white font-black border-2 border-emerald-700 shadow-sm' : 'bg-slate-100 text-slate-800 border-2 border-slate-300 hover:bg-slate-200'" 
            class="px-4 py-2 rounded-xl text-xs uppercase tracking-wider transition-all whitespace-nowrap flex items-center gap-2"
          >
            <span>✓ Completed</span>
          </button>

          <button 
            (click)="setStatusFilter('Cancelled')" 
            [ngClass]="selectedStatus === 'Cancelled' ? 'bg-red-600 text-white font-black border-2 border-red-700 shadow-sm' : 'bg-slate-100 text-slate-800 border-2 border-slate-300 hover:bg-slate-200'" 
            class="px-4 py-2 rounded-xl text-xs uppercase tracking-wider transition-all whitespace-nowrap flex items-center gap-2"
          >
            <span>❌ Cancelled</span>
          </button>

          <button 
            (click)="setStatusFilter('No Show')" 
            [ngClass]="selectedStatus === 'No Show' ? 'bg-amber-600 text-white font-black border-2 border-amber-700 shadow-sm' : 'bg-slate-100 text-slate-800 border-2 border-slate-300 hover:bg-slate-200'" 
            class="px-4 py-2 rounded-xl text-xs uppercase tracking-wider transition-all whitespace-nowrap flex items-center gap-2"
          >
            <span>⚠️ No Show</span>
          </button>

          <button 
            (click)="setStatusFilter('')" 
            [ngClass]="selectedStatus === '' ? 'bg-slate-900 text-white font-black border-2 border-slate-950 shadow-sm' : 'bg-slate-100 text-slate-800 border-2 border-slate-300 hover:bg-slate-200'" 
            class="px-4 py-2 rounded-xl text-xs uppercase tracking-wider transition-all whitespace-nowrap flex items-center gap-2"
          >
            <span>📋 All Appointments</span>
          </button>
        </div>

        <div class="w-full md:w-72">
          <input type="text" [(ngModel)]="search" (input)="loadAppointments()" placeholder="Search appt # or customer..." class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-4 py-2 text-xs text-slate-950 placeholder-slate-400 focus:border-orange-500 font-bold">
        </div>
      </div>

      <!-- Appointments Table Container -->
      <div class="bg-white border-2 border-slate-300 rounded-2xl overflow-hidden shadow-sm relative min-h-[200px]">
        <!-- Table Inline Loading Indicator -->
        <div *ngIf="tableLoading" class="absolute inset-0 bg-white/80 backdrop-blur-xs flex items-center justify-center gap-3 z-10">
          <div class="w-8 h-8 rounded-full overflow-hidden border-2 border-orange-600 bg-slate-950 p-0.5 animate-spin">
            <img src="assets/logo.png" alt="Loading" class="w-full h-full object-cover rounded-full">
          </div>
          <span class="text-sm font-black text-slate-950 uppercase tracking-wider">Loading {{ selectedStatus || 'All' }} Appointments...</span>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-100 border-b-2 border-slate-300 text-xs font-black text-slate-700 uppercase tracking-wider">
                <th class="p-4">Appt #</th>
                <th class="p-4">Customer Name</th>
                <th class="p-4">Barber (Master)</th>
                <th class="p-4">Service</th>
                <th class="p-4">Date & Time</th>
                <th class="p-4">Created By</th>
                <th class="p-4">Modified By</th>
                <th class="p-4">Price</th>
                <th class="p-4">Status</th>
                <th class="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y-2 divide-slate-200 text-sm">
              <tr *ngFor="let a of appointments" class="hover:bg-slate-50 transition-colors">
                <td class="p-4 font-mono text-xs font-black text-orange-700">{{ a.appointment_number }}</td>

                <!-- Prominent Customer Name Column -->
                <td class="p-4">
                  <div class="flex items-center gap-2.5">
                    <div class="w-8 h-8 rounded-full bg-orange-100 border-2 border-orange-500 flex items-center justify-center text-orange-700 font-black text-xs flex-shrink-0 shadow-xs">
                      {{ a.customer?.first_name ? a.customer.first_name[0] : 'C' }}
                    </div>
                    <div>
                      <p class="font-black text-slate-950 text-sm">
                        {{ a.customer?.full_name || (a.customer?.first_name ? (a.customer.first_name + ' ' + (a.customer.last_name || '')) : 'Guest Customer') }}
                      </p>
                      <p class="text-xs text-slate-500 font-bold">
                        {{ a.customer?.phone || a.customer?.email || 'No Phone' }}
                      </p>
                    </div>
                  </div>
                </td>

                <td class="p-4 text-slate-800 font-bold">
                  💈 {{ a.master?.full_name || (a.master?.first_name ? a.master.first_name + ' ' + a.master.last_name : 'Master Barber') }}
                </td>
                <td class="p-4">
                  <p class="text-slate-950 text-xs font-black">{{ a.appointment_services[0]?.service_name || 'Service' }}</p>
                  <p class="text-[10px] text-slate-500 font-bold">{{ a.duration_minutes }} Mins</p>
                </td>
                <td class="p-4 text-xs text-slate-800">
                  <p class="font-black text-orange-700">{{ a.appointment_date | date:'mediumDate' }}</p>
                  <p class="text-slate-700 font-black">{{ formatTime(a.start_time) }} - {{ formatTime(a.end_time) }}</p>
                </td>

                <!-- Created By Column -->
                <td class="p-4 text-xs">
                  <span *ngIf="a.creator" class="font-bold text-slate-900 bg-slate-100 border border-slate-300 px-2 py-0.5 rounded-lg">
                    👤 {{ a.creator.full_name || (a.creator.first_name + ' ' + a.creator.last_name) }}
                  </span>
                  <span *ngIf="!a.creator" class="text-slate-400 font-bold">-</span>
                </td>

                <!-- Modified By Column -->
                <td class="p-4 text-xs">
                  <span *ngIf="a.updater" class="font-bold text-slate-900 bg-slate-100 border border-slate-300 px-2 py-0.5 rounded-lg">
                    ✏️ {{ a.updater.full_name || (a.updater.first_name + ' ' + a.updater.last_name) }}
                  </span>
                  <span *ngIf="!a.updater" class="text-slate-400 font-bold">-</span>
                </td>

                <td class="p-4 font-black text-emerald-700 text-xs">\${{ a.total_amount | number:'1.2-2' }}</td>
                <td class="p-4">
                  <span [ngClass]="getStatusBadgeClass(a.status)" class="px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider border-2">
                    {{ a.status }}
                  </span>
                </td>
                <td class="p-4 text-right space-x-1 whitespace-nowrap">
                  <button (click)="viewDetails(a)" class="px-2.5 py-1 bg-slate-100 text-slate-900 text-xs font-black rounded-lg hover:bg-slate-200 border-2 border-slate-300">Details</button>
                  <button (click)="openEditModal(a)" class="px-2.5 py-1 bg-orange-50 text-orange-800 border-2 border-orange-300 hover:bg-orange-100 text-xs font-black rounded-lg">Edit</button>
                  <button *ngIf="a.status !== 'No Show' && a.status !== 'Cancelled'" (click)="updateStatus(a, 'No Show')" class="px-2.5 py-1 bg-amber-50 text-amber-900 border-2 border-amber-300 hover:bg-amber-100 text-xs font-black rounded-lg">No Show</button>
                  <button *ngIf="a.status !== 'Cancelled'" (click)="updateStatus(a, 'Cancelled')" class="px-2.5 py-1 bg-red-50 text-red-800 border-2 border-red-300 text-xs font-black rounded-lg">Cancel</button>
                </td>
              </tr>
              <tr *ngIf="appointments.length === 0 && !tableLoading">
                <td colspan="10" class="p-8 text-center text-slate-500 text-sm font-bold">No {{ selectedStatus || '' }} appointments matching the selected criteria.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Add / Edit Appointment Modal Popup (Progressive Cascading Disclosure) -->
      <div *ngIf="showAddModal || showEditModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
        <div class="bg-white border-2 border-slate-300 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto relative">
          
          <!-- Modal Header with Small Spinning Logo Loading Indicator -->
          <div class="flex items-center justify-between border-b-2 border-slate-200 pb-4">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-full overflow-hidden border-2 border-orange-600 bg-slate-950 p-0.5" [ngClass]="{'animate-spin': modalLoading}">
                <img src="assets/logo.png" alt="Logo" class="w-full h-full object-cover rounded-full">
              </div>
              <div>
                <h2 class="text-lg font-black text-slate-950">{{ showEditModal ? 'Edit Appointment' : 'Create New Appointment' }}</h2>
                <p class="text-xs text-orange-600 font-bold" *ngIf="modalLoading">{{ showEditModal ? 'Updating...' : 'Booking...' }}</p>
              </div>
            </div>
            <button (click)="closeModals()" class="text-slate-400 hover:text-slate-800 text-2xl font-black">&times;</button>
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

          <form (ngSubmit)="saveAppointment()" class="space-y-4">
            
            <!-- STEP 1: Select Master Barber FIRST -->
            <div>
              <label class="block text-xs font-black text-slate-800 mb-1">
                1. Select Master Barber *
              </label>
              <select [(ngModel)]="selectedBarberId" (change)="onBarberSelected()" name="selectedBarberId" required class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
                <option [ngValue]="null" disabled>-- Select Master Barber --</option>
                <option *ngFor="let m of masters" [ngValue]="m.id">
                  💈 {{ m.full_name || (m.first_name + ' ' + m.last_name) }} ({{ m.email }})
                </option>
              </select>
            </div>

            <!-- STEP 2: Select Service Provided by Barber -->
            <div>
              <label class="block text-xs font-black text-slate-800 mb-1">
                2. Select Service * 
                <span *ngIf="selectedBarberId" class="text-[11px] text-orange-600 font-extrabold ml-1">({{ filteredServices.length }} Services offered by this barber)</span>
              </label>
              <select 
                [(ngModel)]="selectedServiceId" 
                (change)="onServiceSelected()" 
                name="selectedServiceId" 
                [disabled]="!selectedBarberId" 
                required 
                class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <option [ngValue]="null" disabled>-- Select Service --</option>
                <option *ngFor="let s of filteredServices" [ngValue]="s.id">{{ s.name }} ({{ s.duration_minutes }} min - \${{ s.price }})</option>
              </select>
            </div>

            <!-- STEP 3: Available Date & Time -->
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">3. Available Date *</label>
                <input 
                  type="date" 
                  [(ngModel)]="selectedDate" 
                  (change)="onDateSelected()" 
                  name="selectedDate" 
                  [disabled]="!selectedServiceId" 
                  required 
                  class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold disabled:opacity-40 disabled:cursor-not-allowed"
                >
              </div>

              <!-- STEP 4: Available Time Slot -->
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">
                  4. Available Time *
                  <span *ngIf="loadingSlots" class="text-[10px] text-orange-600 font-bold animate-pulse ml-1">Checking...</span>
                </label>

                <input 
                  *ngIf="showEditModal && availableTimeSlots.length === 0" 
                  type="time" 
                  [(ngModel)]="selectedTime" 
                  name="selectedTime" 
                  required 
                  class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold"
                >

                <select 
                  *ngIf="!showEditModal || availableTimeSlots.length > 0"
                  [(ngModel)]="selectedTime" 
                  name="selectedTime" 
                  [disabled]="!selectedDate || isDateClosed || availableTimeSlots.length === 0" 
                  required 
                  class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <option value="" disabled>-- Select Time --</option>
                  <option *ngFor="let slot of availableTimeSlots" [value]="slot.start_time">
                    🕒 {{ slot.time }}
                  </option>
                </select>
              </div>
            </div>

            <!-- Status Option in Edit Mode -->
            <div *ngIf="showEditModal">
              <label class="block text-xs font-black text-slate-800 mb-1">Appointment Status</label>
              <select [(ngModel)]="editStatus" name="editStatus" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
                <option value="No Show">No Show</option>
              </select>
            </div>

            <!-- Customer Details (Step 5) -->
            <div class="border-t-2 border-slate-200 pt-3">
              <h3 class="text-xs font-black text-orange-700 uppercase tracking-wider mb-3">5. Customer Information</h3>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-black text-slate-800 mb-1">First Name *</label>
                  <input type="text" [(ngModel)]="customerForm.customer_first_name" name="customer_first_name" required class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
                </div>
                <div>
                  <label class="block text-xs font-black text-slate-800 mb-1">Last Name *</label>
                  <input type="text" [(ngModel)]="customerForm.customer_last_name" name="customer_last_name" required class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
                </div>
              </div>
              <div class="grid grid-cols-2 gap-4 mt-3">
                <div>
                  <label class="block text-xs font-black text-slate-800 mb-1">Email *</label>
                  <input type="email" [(ngModel)]="customerForm.customer_email" name="customer_email" required class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
                </div>
                <div>
                  <label class="block text-xs font-black text-slate-800 mb-1">Phone *</label>
                  <input type="text" [(ngModel)]="customerForm.customer_phone" name="customer_phone" required class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
                </div>
              </div>
            </div>

            <div>
              <label class="block text-xs font-black text-slate-800 mb-1">Notes</label>
              <textarea [(ngModel)]="customerForm.customer_notes" name="customer_notes" rows="2" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl p-3 text-sm text-slate-950 focus:border-orange-500 font-bold"></textarea>
            </div>

            <div class="flex justify-end gap-3 border-t-2 border-slate-200 pt-4">
              <button type="button" (click)="closeModals()" class="px-4 py-2 bg-slate-100 text-slate-800 rounded-xl text-sm font-black border-2 border-slate-300">Cancel</button>
              <button 
                type="submit" 
                [disabled]="modalLoading || !selectedBarberId || !selectedServiceId || !selectedDate || !selectedTime || isDateClosed" 
                class="px-5 py-2 bg-orange-600 hover:bg-orange-500 text-white font-black rounded-xl text-sm shadow-md shadow-orange-600/30 border-2 border-orange-700 uppercase tracking-wider flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div *ngIf="modalLoading" class="w-4 h-4 rounded-full overflow-hidden border border-white border-t-transparent animate-spin"></div>
                <span>{{ modalLoading ? (showEditModal ? 'Updating...' : 'Booking...') : (showEditModal ? 'Update Appointment' : 'Book Appointment') }}</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Appointment Detail Modal -->
      <div *ngIf="selectedAppt" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
        <div class="bg-white border-2 border-slate-300 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-6">
          <div class="flex items-center justify-between border-b-2 border-slate-200 pb-4">
            <div>
              <h2 class="text-lg font-black text-slate-950">Appointment Details</h2>
              <p class="text-xs text-orange-700 font-mono font-black">{{ selectedAppt.appointment_number }}</p>
            </div>
            <button (click)="selectedAppt = null" class="text-slate-400 hover:text-slate-800 text-2xl font-black">&times;</button>
          </div>

          <div class="space-y-4 text-sm">
            <div class="bg-slate-50 p-4 rounded-xl border-2 border-slate-300">
              <p class="text-xs font-black text-slate-500 uppercase">Customer Info</p>
              <p class="font-black text-slate-950 text-base mt-1">
                👤 {{ selectedAppt.customer?.full_name || (selectedAppt.customer?.first_name + ' ' + (selectedAppt.customer?.last_name || '')) }}
              </p>
              <p class="text-xs text-slate-700 font-bold mt-0.5">
                ✉️ {{ selectedAppt.customer?.email }} | 📞 {{ selectedAppt.customer?.phone }}
              </p>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="bg-slate-50 p-4 rounded-xl border-2 border-slate-300">
                <p class="text-xs font-black text-slate-500 uppercase">Barber (Master)</p>
                <p class="font-black text-orange-700 text-sm mt-1">💈 {{ selectedAppt.master?.full_name || (selectedAppt.master?.first_name ? selectedAppt.master.first_name + ' ' + selectedAppt.master.last_name : 'Unassigned') }}</p>
              </div>
              <div class="bg-slate-50 p-4 rounded-xl border-2 border-slate-300">
                <p class="text-xs font-black text-slate-500 uppercase">Service & Price</p>
                <p class="font-black text-emerald-700 text-sm mt-1">\${{ selectedAppt.total_amount | number:'1.2-2' }}</p>
                <p class="text-[11px] text-slate-600 font-bold">{{ selectedAppt.appointment_services[0]?.service_name }} ({{ selectedAppt.duration_minutes }} mins)</p>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="bg-slate-50 p-4 rounded-xl border-2 border-slate-300">
                <p class="text-xs font-black text-slate-500 uppercase">Created By</p>
                <p class="font-black text-slate-950 text-xs mt-1">
                  {{ selectedAppt.creator ? '👤 ' + (selectedAppt.creator.full_name || selectedAppt.creator.first_name + ' ' + selectedAppt.creator.last_name) : '-' }}
                </p>
              </div>
              <div class="bg-slate-50 p-4 rounded-xl border-2 border-slate-300">
                <p class="text-xs font-black text-slate-500 uppercase">Modified By</p>
                <p class="font-black text-slate-950 text-xs mt-1">
                  {{ selectedAppt.updater ? '✏️ ' + (selectedAppt.updater.full_name || selectedAppt.updater.first_name + ' ' + selectedAppt.updater.last_name) : '-' }}
                </p>
              </div>
            </div>

            <div class="bg-slate-50 p-4 rounded-xl border-2 border-slate-300">
              <p class="text-xs font-black text-slate-500 uppercase">Date & Time</p>
              <p class="font-black text-slate-950 text-sm mt-1">{{ selectedAppt.appointment_date | date:'fullDate' }}</p>
              <p class="text-xs text-slate-700 font-bold">{{ formatTime(selectedAppt.start_time) }} - {{ formatTime(selectedAppt.end_time) }}</p>
            </div>
          </div>

          <div class="flex justify-end border-t-2 border-slate-200 pt-4">
            <button (click)="selectedAppt = null" class="px-5 py-2 bg-slate-100 text-slate-800 font-black rounded-xl text-sm border-2 border-slate-300">Close</button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class AppointmentsComponent implements OnInit {
  appointments: any[] = [];
  services: any[] = [];
  filteredServices: any[] = [];
  masters: any[] = [];
  selectedStatus = 'Upcoming';
  search = '';
  showAddModal = false;
  showEditModal = false;
  editingApptId: number | null = null;
  selectedAppt: any = null;

  tableLoading = false;
  modalLoading = false;
  loadingSlots = false;
  isDateClosed = false;

  todayDate = new Date().toISOString().split('T')[0];

  pageSuccessMessage = '';
  pageErrorMessage = '';
  modalSuccessMessage = '';
  modalErrorMessage = '';

  // Progressive Cascading Modal Form State
  selectedBarberId: number | null = null;
  selectedServiceId: number | null = null;
  selectedDate: string = '';
  selectedTime: string = '';
  editStatus: string = 'Pending';
  availableTimeSlots: any[] = [];

  customerForm: any = {
    customer_first_name: '',
    customer_last_name: '',
    customer_email: '',
    customer_phone: '',
    customer_notes: '',
  };

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadAppointments();
    this.loadServices();
    this.loadMasters();
  }

  loadAppointments(): void {
    this.tableLoading = true;
    this.apiService.get<any>('admin/appointments', { status: this.selectedStatus, search: this.search }).subscribe({
      next: (res) => {
        this.tableLoading = false;
        this.appointments = res.data || [];
      },
      error: () => {
        this.tableLoading = false;
      }
    });
  }

  loadServices(): void {
    this.apiService.get<any[]>('admin/services').subscribe(res => {
      this.services = res;
    });
  }

  loadMasters(): void {
    this.apiService.get<any>('admin/users', { type: 'masters' }).subscribe(res => {
      this.masters = res.data || [];
    });
  }

  onBarberSelected(): void {
    this.selectedServiceId = null;
    this.selectedDate = '';
    this.selectedTime = '';
    this.availableTimeSlots = [];
    this.isDateClosed = false;
    this.modalErrorMessage = '';

    if (!this.selectedBarberId) {
      this.filteredServices = [];
      return;
    }

    const selectedMasterObj = this.masters.find(m => m.id === Number(this.selectedBarberId));
    if (selectedMasterObj && selectedMasterObj.assigned_services && selectedMasterObj.assigned_services.length > 0) {
      this.filteredServices = selectedMasterObj.assigned_services;
    } else {
      this.filteredServices = [...this.services];
    }
  }

  onServiceSelected(): void {
    this.selectedDate = '';
    this.selectedTime = '';
    this.availableTimeSlots = [];
    this.isDateClosed = false;
    this.modalErrorMessage = '';
  }

  onDateSelected(): void {
    this.selectedTime = '';
    this.availableTimeSlots = [];
    this.isDateClosed = false;
    this.modalErrorMessage = '';

    if (!this.selectedDate || !this.selectedServiceId || !this.selectedBarberId) return;

    this.loadingSlots = true;
    this.apiService.get<any>('public/availability', {
      service_id: this.selectedServiceId,
      date: this.selectedDate,
      master_id: this.selectedBarberId
    }).subscribe({
      next: (res) => {
        this.loadingSlots = false;
        if (!res.available) {
          this.isDateClosed = true;
          this.modalErrorMessage = `⚠️ Office / Barber is CLOSED on ${this.selectedDate}: ${res.reason || 'Closed'}. Please select an open working date.`;
        } else {
          this.availableTimeSlots = res.slots || [];
          if (this.availableTimeSlots.length > 0) {
            this.selectedTime = this.availableTimeSlots[0].start_time;
          } else {
            this.modalErrorMessage = `⚠️ No open time slots available on ${this.selectedDate}. Please select another date.`;
          }
        }
      },
      error: () => {
        this.loadingSlots = false;
        this.modalErrorMessage = 'Error loading availability for the selected date.';
      }
    });
  }

  setStatusFilter(status: string): void {
    this.selectedStatus = status;
    this.loadAppointments();
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'Pending': return 'bg-orange-50 text-orange-800 border-orange-300';
      case 'Confirmed': return 'bg-blue-50 text-blue-800 border-blue-300';
      case 'In Progress': return 'bg-orange-50 text-orange-800 border-orange-300';
      case 'Completed': return 'bg-emerald-50 text-emerald-800 border-emerald-300';
      case 'Cancelled': return 'bg-red-50 text-red-800 border-red-300';
      case 'No Show': return 'bg-amber-50 text-amber-900 border-amber-300';
      default: return 'bg-slate-100 text-slate-800';
    }
  }

  formatTime(timeStr: string): string {
    if (!timeStr) return '';
    const [h, m] = timeStr.split(':');
    let hour = parseInt(h, 10);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    hour = hour % 12 || 12;
    return `${hour}:${m} ${ampm}`;
  }

  closeModals(): void {
    this.showAddModal = false;
    this.showEditModal = false;
    this.editingApptId = null;
  }

  openAddModal(): void {
    this.modalErrorMessage = '';
    this.modalSuccessMessage = '';
    this.isDateClosed = false;
    this.showEditModal = false;
    
    this.selectedBarberId = null;
    this.selectedServiceId = null;
    this.selectedDate = '';
    this.selectedTime = '';
    this.filteredServices = [];
    this.availableTimeSlots = [];

    this.customerForm = {
      customer_first_name: '',
      customer_last_name: '',
      customer_email: '',
      customer_phone: '',
      customer_notes: '',
    };
    this.showAddModal = true;
  }

  openEditModal(appt: any): void {
    this.modalErrorMessage = '';
    this.modalSuccessMessage = '';
    this.isDateClosed = false;
    this.showAddModal = false;
    this.showEditModal = true;
    this.editingApptId = appt.id;

    this.selectedBarberId = appt.master_id || (this.masters[0]?.id || null);
    this.onBarberSelected();

    const currentServiceId = appt.appointment_services[0]?.service_id || (this.filteredServices[0]?.id || null);
    this.selectedServiceId = currentServiceId;
    this.selectedDate = appt.appointment_date ? appt.appointment_date.split('T')[0] : '';
    this.selectedTime = appt.start_time ? appt.start_time.substring(0, 5) : '10:00';
    this.editStatus = appt.status || 'Pending';

    this.customerForm = {
      customer_first_name: appt.customer?.first_name || '',
      customer_last_name: appt.customer?.last_name || '',
      customer_email: appt.customer?.email || '',
      customer_phone: appt.customer?.phone || '',
      customer_notes: appt.customer_notes || '',
    };

    if (this.selectedDate && this.selectedServiceId && this.selectedBarberId) {
      this.onDateSelected();
    }
  }

  saveAppointment(): void {
    if (this.isDateClosed || !this.selectedBarberId || !this.selectedServiceId || !this.selectedDate || !this.selectedTime) {
      return;
    }

    this.modalErrorMessage = '';
    this.modalSuccessMessage = '';
    this.modalLoading = true;

    const payload = {
      master_id: Number(this.selectedBarberId),
      service_id: Number(this.selectedServiceId),
      appointment_date: this.selectedDate,
      start_time: this.selectedTime,
      status: this.showEditModal ? this.editStatus : 'Pending',
      customer_first_name: this.customerForm.customer_first_name,
      customer_last_name: this.customerForm.customer_last_name,
      customer_email: this.customerForm.customer_email,
      customer_phone: this.customerForm.customer_phone,
      customer_notes: this.customerForm.customer_notes,
    };

    const request = this.showEditModal && this.editingApptId
      ? this.apiService.put(`admin/appointments/${this.editingApptId}`, payload)
      : this.apiService.post('admin/appointments', payload);

    request.subscribe({
      next: () => {
        this.modalLoading = false;
        const msg = this.showEditModal ? 'Appointment updated successfully!' : 'Appointment booked successfully!';
        this.modalSuccessMessage = msg;
        this.pageSuccessMessage = msg;
        setTimeout(() => {
          this.closeModals();
        }, 1000);
        this.loadAppointments();
      },
      error: (err) => {
        this.modalLoading = false;
        let reason = this.showEditModal ? 'Error updating appointment.' : 'Error booking appointment.';
        if (err.status === 0) {
          reason = 'Network / Server Connection Refused (http://localhost:8000). Please ensure the backend server is running.';
        } else if (err.error?.reason) {
          reason = err.error.reason;
        } else if (err.error?.message) {
          reason = err.error.message;
        } else if (typeof err.error === 'string') {
          reason = err.error;
        } else if (err.message) {
          reason = err.message;
        }
        this.modalErrorMessage = `Action Failed: ${reason}`;
      }
    });
  }

  viewDetails(a: any): void {
    this.selectedAppt = a;
  }

  updateStatus(a: any, newStatus: string): void {
    this.pageErrorMessage = '';
    this.pageSuccessMessage = '';
    this.tableLoading = true;

    this.apiService.patch(`admin/appointments/${a.id}/status`, { status: newStatus }).subscribe({
      next: () => {
        this.tableLoading = false;
        this.pageSuccessMessage = `Appointment #${a.appointment_number} status updated to ${newStatus}.`;
        this.loadAppointments();
      },
      error: (err) => {
        this.tableLoading = false;
        let reason = 'Error updating appointment status.';
        if (err.status === 0) {
          reason = 'Network / Server Connection Refused (http://localhost:8000).';
        } else if (err.error?.reason) {
          reason = err.error.reason;
        } else if (err.error?.message) {
          reason = err.error.message;
        } else if (err.message) {
          reason = err.message;
        }
        this.pageErrorMessage = `Status Update Failed: ${reason}`;
      }
    });
  }
}
