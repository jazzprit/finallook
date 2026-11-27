import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-black text-slate-950 tracking-wide">System Settings</h1>
          <p class="text-slate-500 text-sm mt-1 font-bold">Configure business info, store contact, appointment rules, social media, and SMTP mail</p>
        </div>
        <button (click)="saveSettings()" class="px-5 py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-black rounded-xl shadow-md shadow-orange-600/30 transition-all text-sm border-2 border-orange-700 uppercase tracking-wider">
          Save All Settings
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

      <!-- Settings Cards Form -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        <!-- Business & Contact Info -->
        <div class="bg-white border-2 border-slate-300 rounded-2xl p-6 space-y-4 shadow-sm">
          <h2 class="text-lg font-black text-slate-950 border-b-2 border-slate-200 pb-3">Business & Contact Information</h2>
          <div>
            <label class="block text-xs font-black text-slate-800 mb-1">Store / Business Name</label>
            <input type="text" [(ngModel)]="settingsMap['store_name']" (ngModelChange)="settingsMap['business_name'] = settingsMap['store_name']" name="store_name" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
          </div>
          <div>
            <label class="block text-xs font-black text-slate-800 mb-1">Store Physical Address</label>
            <input type="text" [(ngModel)]="settingsMap['store_address']" (ngModelChange)="settingsMap['business_address'] = settingsMap['store_address']" name="store_address" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-black text-slate-800 mb-1">Phone Number</label>
              <input type="text" [(ngModel)]="settingsMap['store_phone']" (ngModelChange)="settingsMap['business_phone'] = settingsMap['store_phone']" name="store_phone" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
            </div>
            <div>
              <label class="block text-xs font-black text-slate-800 mb-1">Info Contact Email</label>
              <input type="email" [(ngModel)]="settingsMap['info_email']" (ngModelChange)="settingsMap['business_email'] = settingsMap['info_email']" name="info_email" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-black text-slate-800 mb-1">Admin System Email</label>
              <input type="email" [(ngModel)]="settingsMap['admin_email']" name="admin_email" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
            </div>
            <div>
              <label class="block text-xs font-black text-slate-800 mb-1">Currency Symbol</label>
              <input type="text" [(ngModel)]="settingsMap['currency']" name="currency" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
            </div>
          </div>
        </div>

        <!-- Appointment Rules & Social Media -->
        <div class="space-y-8">
          <div class="bg-white border-2 border-slate-300 rounded-2xl p-6 space-y-4 shadow-sm">
            <h2 class="text-lg font-black text-slate-950 border-b-2 border-slate-200 pb-3">Appointment Booking Rules</h2>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">Min Notice (Hours)</label>
                <input type="number" [(ngModel)]="settingsMap['minimum_booking_notice_hours']" name="minimum_booking_notice_hours" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
              </div>
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">Max Booking Days</label>
                <input type="number" [(ngModel)]="settingsMap['maximum_booking_days']" name="maximum_booking_days" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
              </div>
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">Cancellation Notice (Hours)</label>
                <input type="number" [(ngModel)]="settingsMap['cancellation_notice_hours']" name="cancellation_notice_hours" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
              </div>
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">Default Buffer (Mins)</label>
                <input type="number" [(ngModel)]="settingsMap['default_buffer_minutes']" name="default_buffer_minutes" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
              </div>
            </div>
          </div>

          <!-- Social Media & Maps -->
          <div class="bg-white border-2 border-slate-300 rounded-2xl p-6 space-y-4 shadow-sm">
            <h2 class="text-lg font-black text-slate-950 border-b-2 border-slate-200 pb-3">Social Media & Map Links</h2>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">Facebook URL</label>
                <input type="text" [(ngModel)]="settingsMap['facebook_url']" name="facebook_url" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
              </div>
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">Instagram URL</label>
                <input type="text" [(ngModel)]="settingsMap['instagram_url']" name="instagram_url" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
              </div>
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">TikTok URL</label>
                <input type="text" [(ngModel)]="settingsMap['tiktok_url']" name="tiktok_url" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
              </div>
              <div>
                <label class="block text-xs font-black text-slate-800 mb-1">Google Maps URL</label>
                <input type="text" [(ngModel)]="settingsMap['google_maps_url']" name="google_maps_url" class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-950 focus:border-orange-500 font-bold">
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class SettingsComponent implements OnInit {
  settingsMap: any = {};
  successMessage = '';
  errorMessage = '';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadSettings();
  }

  loadSettings(): void {
    this.apiService.get<any[]>('admin/settings').subscribe(res => {
      res.forEach(item => {
        this.settingsMap[item.setting_key] = item.setting_value;
      });
    });
  }

  saveSettings(): void {
    this.successMessage = '';
    this.errorMessage = '';

    const settingsArray = Object.keys(this.settingsMap).map(key => ({
      setting_key: key,
      setting_value: this.settingsMap[key],
    }));

    this.apiService.post('admin/settings', { settings: settingsArray }).subscribe({
      next: () => {
        this.successMessage = 'System settings updated successfully!';
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Error saving settings.';
      }
    });
  }
}
