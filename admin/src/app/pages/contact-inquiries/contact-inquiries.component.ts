import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-contact-inquiries',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-black text-slate-950 tracking-wide">Contact Inquiries</h1>
          <p class="text-slate-500 text-sm mt-1 font-bold">Manage, review, and respond to customer website messages</p>
        </div>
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

      <!-- Status Filter Tabs & Search Bar -->
      <div class="bg-white border-2 border-slate-300 rounded-2xl p-4 flex flex-col md:flex-row gap-4 justify-between items-center shadow-sm">
        <div class="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 font-black">
          <button 
            (click)="setStatusFilter('')" 
            [ngClass]="selectedStatus === '' ? 'bg-slate-900 text-white font-black border-2 border-slate-950 shadow-sm' : 'bg-slate-100 text-slate-800 border-2 border-slate-300 hover:bg-slate-200'" 
            class="px-4 py-2 rounded-xl text-xs uppercase tracking-wider transition-all whitespace-nowrap flex items-center gap-2"
          >
            <span>✉️ All Inquiries</span>
          </button>

          <button 
            (click)="setStatusFilter('New')" 
            [ngClass]="selectedStatus === 'New' ? 'bg-orange-600 text-white font-black border-2 border-orange-700 shadow-sm' : 'bg-slate-100 text-slate-800 border-2 border-slate-300 hover:bg-slate-200'" 
            class="px-4 py-2 rounded-xl text-xs uppercase tracking-wider transition-all whitespace-nowrap flex items-center gap-2"
          >
            <span>🟡 New</span>
          </button>

          <button 
            (click)="setStatusFilter('Replied')" 
            [ngClass]="selectedStatus === 'Replied' ? 'bg-emerald-600 text-white font-black border-2 border-emerald-700 shadow-sm' : 'bg-slate-100 text-slate-800 border-2 border-slate-300 hover:bg-slate-200'" 
            class="px-4 py-2 rounded-xl text-xs uppercase tracking-wider transition-all whitespace-nowrap flex items-center gap-2"
          >
            <span>✓ Replied</span>
          </button>
        </div>

        <div class="w-full md:w-72">
          <input type="text" [(ngModel)]="search" (input)="loadInquiries()" placeholder="Search name, email, subject..." class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-4 py-2 text-xs text-slate-950 placeholder-slate-400 focus:border-orange-500 font-bold">
        </div>
      </div>

      <!-- Contact Inquiries Table Container -->
      <div class="bg-white border-2 border-slate-300 rounded-2xl overflow-hidden shadow-sm relative min-h-[200px]">
        <!-- Table Inline Loading Indicator -->
        <div *ngIf="tableLoading" class="absolute inset-0 bg-white/80 backdrop-blur-xs flex items-center justify-center gap-3 z-10">
          <div class="w-8 h-8 rounded-full overflow-hidden border-2 border-orange-600 bg-slate-950 p-0.5 animate-spin">
            <img src="assets/logo.png" alt="Loading" class="w-full h-full object-cover rounded-full">
          </div>
          <span class="text-sm font-black text-slate-950 uppercase tracking-wider">Loading Contact Inquiries...</span>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-100 border-b-2 border-slate-300 text-xs font-black text-slate-700 uppercase tracking-wider">
                <th class="p-4">Customer</th>
                <th class="p-4">Subject</th>
                <th class="p-4">Message Snippet</th>
                <th class="p-4">Submitted Date</th>
                <th class="p-4">Status</th>
                <th class="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y-2 divide-slate-200 text-sm">
              <tr *ngFor="let msg of inquiries" class="hover:bg-slate-50 transition-colors">
                
                <!-- Customer Name & Contact Info -->
                <td class="p-4">
                  <div class="flex items-center gap-2.5">
                    <div class="w-8 h-8 rounded-full bg-orange-100 border-2 border-orange-500 flex items-center justify-center text-orange-800 font-black text-xs flex-shrink-0 shadow-xs">
                      {{ msg.name ? msg.name[0] : 'C' }}
                    </div>
                    <div>
                      <p class="font-black text-slate-950 text-sm">{{ msg.name }}</p>
                      <p class="text-xs text-slate-500 font-bold">{{ msg.email }} <span *ngIf="msg.phone">| {{ msg.phone }}</span></p>
                    </div>
                  </div>
                </td>

                <td class="p-4 font-black text-slate-900 text-xs">{{ msg.subject }}</td>

                <td class="p-4 text-xs text-slate-600 font-medium max-w-xs truncate">
                  {{ msg.message }}
                </td>

                <td class="p-4 text-xs font-mono font-black text-slate-800 whitespace-nowrap">
                  {{ msg.created_at | date:'medium' }}
                </td>

                <td class="p-4">
                  <span [ngClass]="getStatusBadgeClass(msg.status)" class="px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider border-2">
                    {{ msg.status }}
                  </span>
                </td>

                <td class="p-4 text-right space-x-1 whitespace-nowrap">
                  <button (click)="openReplyModal(msg)" class="px-3 py-1.5 bg-orange-600 hover:bg-orange-500 text-white text-xs font-black rounded-lg shadow-sm border-2 border-orange-700 uppercase tracking-wider flex-inline items-center gap-1">
                    <span>{{ msg.status === 'Replied' ? '👁️ View Reply' : '💬 Reply' }}</span>
                  </button>
                </td>
              </tr>
              <tr *ngIf="inquiries.length === 0 && !tableLoading">
                <td colspan="6" class="p-8 text-center text-slate-500 text-sm font-bold">No {{ selectedStatus || '' }} contact inquiries found.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Reply Modal Popup -->
      <div *ngIf="showModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
        <div class="bg-white border-2 border-slate-300 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto relative">
          
          <!-- Header -->
          <div class="flex items-center justify-between border-b-2 border-slate-200 pb-4">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-full overflow-hidden border-2 border-orange-600 bg-slate-950 p-0.5" [ngClass]="{'animate-spin': modalLoading}">
                <img src="assets/logo.png" alt="Logo" class="w-full h-full object-cover rounded-full">
              </div>
              <div>
                <h2 class="text-lg font-black text-slate-950">Contact Inquiry Reply</h2>
                <p class="text-xs text-orange-600 font-bold" *ngIf="modalLoading">Sending email reply to customer...</p>
              </div>
            </div>
            <button (click)="closeModal()" class="text-slate-400 hover:text-slate-800 text-2xl font-black">&times;</button>
          </div>

          <!-- Modal Error Banner -->
          <div *ngIf="modalErrorMessage" class="bg-red-50 border-2 border-red-300 text-red-900 px-4 py-3 rounded-2xl font-extrabold text-xs shadow-sm flex items-center justify-between transition-all">
            <div class="flex items-center gap-2">
              <span class="w-6 h-6 bg-red-100 text-red-700 rounded-full flex items-center justify-center font-black text-[10px] border border-red-300">⚠️</span>
              <span>{{ modalErrorMessage }}</span>
            </div>
            <button (click)="modalErrorMessage = ''" class="text-red-700 hover:text-red-950 font-black text-base">&times;</button>
          </div>

          <!-- Modal Success Banner -->
          <div *ngIf="modalSuccessMessage" class="bg-emerald-50 border-2 border-emerald-300 text-emerald-900 px-4 py-3 rounded-2xl font-extrabold text-xs shadow-sm flex items-center justify-between transition-all">
            <div class="flex items-center gap-2">
              <span class="w-6 h-6 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center font-black text-[10px] border border-emerald-300">✓</span>
              <span>{{ modalSuccessMessage }}</span>
            </div>
            <button (click)="modalSuccessMessage = ''" class="text-emerald-700 hover:text-emerald-950 font-black text-base">&times;</button>
          </div>

          <!-- Customer Message Content Summary -->
          <div class="bg-slate-50 border-2 border-slate-200 rounded-2xl p-4 space-y-2 text-xs">
            <div class="flex items-center justify-between border-b border-slate-200 pb-2">
              <div>
                <p class="font-black text-slate-950 text-sm">👤 {{ selectedInquiry?.name }}</p>
                <p class="text-slate-500 font-bold">✉️ {{ selectedInquiry?.email }} <span *ngIf="selectedInquiry?.phone">| 📞 {{ selectedInquiry?.phone }}</span></p>
              </div>
              <span [ngClass]="getStatusBadgeClass(selectedInquiry?.status)" class="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border">
                {{ selectedInquiry?.status }}
              </span>
            </div>

            <div class="pt-1">
              <p class="font-black text-orange-700 uppercase tracking-wider text-[10px]">Subject:</p>
              <p class="font-bold text-slate-900 text-xs mt-0.5">{{ selectedInquiry?.subject }}</p>
            </div>

            <div class="pt-1">
              <p class="font-black text-slate-500 uppercase tracking-wider text-[10px]">Customer Message:</p>
              <p class="font-medium text-slate-800 text-xs mt-1 bg-white border border-slate-300 rounded-xl p-3 leading-relaxed whitespace-pre-wrap">
                {{ selectedInquiry?.message }}
              </p>
            </div>
          </div>

          <!-- Single Reply Rule Notice for Already Replied Inquiries -->
          <div *ngIf="selectedInquiry?.status === 'Replied' || selectedInquiry?.reply_message" class="bg-amber-50 border-2 border-amber-300 rounded-2xl p-4 space-y-2">
            <div class="flex items-center gap-2 text-amber-900 font-black text-xs uppercase tracking-wider">
              <span>⚠️ Single Reply Rule</span>
            </div>
            <p class="text-xs text-amber-950 font-bold leading-relaxed">
              A reply has already been sent for this inquiry. Only 1 reply is permitted per message.
            </p>
            <div class="bg-white border border-amber-300 rounded-xl p-3 mt-2 text-xs text-slate-900 space-y-1">
              <p class="font-black text-emerald-700">Sent Reply:</p>
              <p class="font-medium text-slate-800 italic">"{{ selectedInquiry.reply_message }}"</p>
              <p class="text-[10px] text-slate-500 font-bold pt-1 border-t border-slate-200 mt-2">
                Replied by {{ selectedInquiry.replier?.full_name || 'Admin' }} on {{ selectedInquiry.replied_at | date:'medium' }}
              </p>
            </div>
          </div>

          <!-- Reply Form (Enabled only if not replied yet) -->
          <form *ngIf="selectedInquiry?.status !== 'Replied' && !selectedInquiry?.reply_message" (ngSubmit)="sendReply()" class="space-y-4">
            <div>
              <label class="block text-xs font-black text-slate-800 mb-1">
                Your Email Response to Customer *
              </label>
              <textarea 
                [(ngModel)]="replyText" 
                name="replyText" 
                rows="4" 
                required 
                placeholder="Type your response here..."
                class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl p-3 text-sm text-slate-950 focus:border-orange-500 font-bold"
              ></textarea>
            </div>

            <div class="flex justify-end gap-3 border-t-2 border-slate-200 pt-4">
              <button type="button" (click)="closeModal()" class="px-4 py-2 bg-slate-100 text-slate-800 rounded-xl text-sm font-black border-2 border-slate-300">Cancel</button>
              <button 
                type="submit" 
                [disabled]="modalLoading || !replyText || replyText.trim().length < 3" 
                class="px-5 py-2 bg-orange-600 hover:bg-orange-500 text-white font-black rounded-xl text-sm shadow-md shadow-orange-600/30 border-2 border-orange-700 uppercase tracking-wider flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div *ngIf="modalLoading" class="w-4 h-4 rounded-full overflow-hidden border border-white border-t-transparent animate-spin"></div>
                <span>{{ modalLoading ? 'Sending Reply...' : '✉️ Send Email Reply' }}</span>
              </button>
            </div>
          </form>

          <div *ngIf="selectedInquiry?.status === 'Replied' || selectedInquiry?.reply_message" class="flex justify-end border-t-2 border-slate-200 pt-4">
            <button (click)="closeModal()" class="px-5 py-2 bg-slate-100 text-slate-800 font-black rounded-xl text-sm border-2 border-slate-300">Close</button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ContactInquiriesComponent implements OnInit {
  inquiries: any[] = [];
  selectedStatus = '';
  search = '';
  tableLoading = false;
  modalLoading = false;

  showModal = false;
  selectedInquiry: any = null;
  replyText = '';

  pageSuccessMessage = '';
  pageErrorMessage = '';
  modalSuccessMessage = '';
  modalErrorMessage = '';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadInquiries();
  }

  loadInquiries(): void {
    this.tableLoading = true;
    this.apiService.get<any>('admin/contact-messages', { status: this.selectedStatus, search: this.search }).subscribe({
      next: (res) => {
        this.tableLoading = false;
        this.inquiries = res.data || [];
      },
      error: () => {
        this.tableLoading = false;
      }
    });
  }

  setStatusFilter(status: string): void {
    this.selectedStatus = status;
    this.loadInquiries();
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'New': return 'bg-orange-50 text-orange-800 border-orange-300';
      case 'Replied': return 'bg-emerald-50 text-emerald-800 border-emerald-300';
      case 'Closed': return 'bg-slate-100 text-slate-600 border-slate-300';
      default: return 'bg-slate-100 text-slate-800';
    }
  }

  openReplyModal(msg: any): void {
    this.selectedInquiry = msg;
    this.replyText = '';
    this.modalErrorMessage = '';
    this.modalSuccessMessage = '';
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.selectedInquiry = null;
    this.replyText = '';
  }

  sendReply(): void {
    if (!this.selectedInquiry || !this.replyText || this.replyText.trim().length < 3) return;

    this.modalErrorMessage = '';
    this.modalSuccessMessage = '';
    this.modalLoading = true;

    this.apiService.post(`admin/contact-messages/${this.selectedInquiry.id}/reply`, {
      reply_message: this.replyText
    }).subscribe({
      next: (res: any) => {
        this.modalLoading = false;
        const msg = 'Reply email sent successfully to customer!';
        this.modalSuccessMessage = msg;
        this.pageSuccessMessage = msg;
        setTimeout(() => {
          this.closeModal();
        }, 1200);
        this.loadInquiries();
      },
      error: (err) => {
        this.modalLoading = false;
        let reason = 'Error sending reply to customer.';
        if (err.error?.message) {
          reason = err.error.message;
        } else if (err.error?.reason) {
          reason = err.error.reason;
        }
        this.modalErrorMessage = reason;
      }
    });
  }
}
