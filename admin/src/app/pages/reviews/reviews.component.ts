import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-reviews',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-black text-slate-900 tracking-wide">Reviews Management</h1>
          <p class="text-slate-500 text-sm mt-1 font-medium">Moderate customer reviews and ratings</p>
        </div>
      </div>

      <!-- Filters -->
      <div class="bg-white border border-slate-200 rounded-2xl p-4 flex gap-3 overflow-x-auto shadow-sm">
        <button (click)="setStatusFilter('')" [ngClass]="selectedStatus === '' ? 'bg-orange-600 text-white font-bold' : 'bg-slate-100 text-slate-700 border border-slate-300'" class="px-3.5 py-1.5 rounded-xl text-xs transition-all">All Reviews</button>
        <button (click)="setStatusFilter('Pending')" [ngClass]="selectedStatus === 'Pending' ? 'bg-orange-600 text-white font-bold' : 'bg-slate-100 text-slate-700 border border-slate-300'" class="px-3.5 py-1.5 rounded-xl text-xs transition-all">Pending Approval</button>
        <button (click)="setStatusFilter('Approved')" [ngClass]="selectedStatus === 'Approved' ? 'bg-emerald-600 text-white font-bold' : 'bg-slate-100 text-slate-700 border border-slate-300'" class="px-3.5 py-1.5 rounded-xl text-xs transition-all">Approved</button>
        <button (click)="setStatusFilter('Rejected')" [ngClass]="selectedStatus === 'Rejected' ? 'bg-red-600 text-white font-bold' : 'bg-slate-100 text-slate-700 border border-slate-300'" class="px-3.5 py-1.5 rounded-xl text-xs transition-all">Rejected</button>
      </div>

      <!-- Reviews Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div *ngFor="let r of reviews" class="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between hover:border-slate-300 transition-all shadow-sm">
          <div>
            <div class="flex items-center justify-between mb-3">
              <div class="flex items-center gap-1 text-orange-600 font-black text-sm">
                <span>{{ r.rating }} ★</span>
              </div>
              <span [ngClass]="getStatusBadgeClass(r.status)" class="px-3 py-1 rounded-full text-xs font-bold uppercase border">
                {{ r.status }}
              </span>
            </div>

            <p class="text-slate-800 text-sm italic mb-4 font-medium">"{{ r.review }}"</p>
          </div>

          <div class="border-t border-slate-200 pt-4 flex items-center justify-between">
            <div>
              <p class="text-xs font-black text-slate-900">{{ r.customer?.full_name || 'Customer' }}</p>
              <p class="text-[11px] text-slate-500 font-medium" *ngIf="r.master">Assigned Barber: {{ r.master.full_name }}</p>
            </div>

            <div class="flex items-center gap-2">
              <button *ngIf="r.status !== 'Approved'" (click)="updateStatus(r, 'Approved')" class="px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold rounded-lg">Approve</button>
              <button *ngIf="r.status !== 'Rejected'" (click)="updateStatus(r, 'Rejected')" class="px-3 py-1 bg-red-50 text-red-700 border border-red-200 text-xs font-bold rounded-lg">Reject</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ReviewsComponent implements OnInit {
  reviews: any[] = [];
  selectedStatus = '';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadReviews();
  }

  loadReviews(): void {
    this.apiService.get<any>('admin/reviews', { status: this.selectedStatus }).subscribe(res => {
      this.reviews = res.data || [];
    });
  }

  setStatusFilter(status: string): void {
    this.selectedStatus = status;
    this.loadReviews();
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'Pending': return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'Approved': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Rejected': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-slate-100 text-slate-700';
    }
  }

  updateStatus(r: any, status: string): void {
    this.apiService.patch(`admin/reviews/${r.id}/status`, { status }).subscribe(() => {
      this.loadReviews();
    });
  }
}
