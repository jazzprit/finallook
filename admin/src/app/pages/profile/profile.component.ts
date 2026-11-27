import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { AuthService, User } from '../../services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 class="text-2xl font-black text-slate-900 tracking-wide">My Profile & Security</h1>
        <p class="text-slate-500 text-sm mt-1 font-medium">Manage your account information and password</p>
      </div>

      <!-- User Profile Card -->
      <div class="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
        <h2 class="text-lg font-black text-slate-900 border-b border-slate-200 pb-3">Personal Details</h2>
        <div class="flex items-center gap-4">
          <div class="w-16 h-16 bg-orange-100 border border-orange-300 text-orange-600 rounded-2xl flex items-center justify-center font-black text-2xl shadow-inner">
            {{ user && user.first_name ? user.first_name[0] : 'U' }}
          </div>
          <div>
            <h3 class="text-lg font-black text-slate-900">{{ user?.full_name }}</h3>
            <p class="text-xs text-orange-600 font-extrabold uppercase tracking-wider">{{ user?.role }}</p>
            <p class="text-xs text-slate-500 font-medium">{{ user?.email }}</p>
          </div>
        </div>
      </div>

      <!-- Password Change Section -->
      <div class="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
        <h2 class="text-lg font-black text-slate-900 border-b border-slate-200 pb-3">Change Password</h2>

        <div *ngIf="message" [ngClass]="isError ? 'bg-red-50 text-red-700 border-red-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'" class="p-3 rounded-xl border text-sm font-bold">
          {{ message }}
        </div>

        <form (ngSubmit)="changePassword()" class="space-y-4">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Current Password</label>
            <input type="password" [(ngModel)]="currentPassword" name="currentPassword" required class="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:border-orange-500 font-medium">
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">New Password</label>
            <input type="password" [(ngModel)]="newPassword" name="newPassword" required minlength="8" class="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:border-orange-500 font-medium">
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Confirm New Password</label>
            <input type="password" [(ngModel)]="confirmPassword" name="confirmPassword" required minlength="8" class="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:border-orange-500 font-medium">
          </div>

          <div class="pt-2">
            <button type="submit" class="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-3.5 px-4 rounded-xl shadow-md shadow-orange-600/20 transition-all text-sm uppercase tracking-wider">
              Update Password
            </button>
          </div>
        </form>
      </div>
    </div>
  `
})
export class ProfileComponent implements OnInit {
  user: any = null;
  currentPassword = '';
  newPassword = '';
  confirmPassword = '';
  message = '';
  isError = false;

  constructor(private authService: AuthService, private apiService: ApiService) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(u => this.user = u);
  }

  changePassword(): void {
    if (this.newPassword !== this.confirmPassword) {
      this.message = 'New passwords do not match.';
      this.isError = true;
      return;
    }

    this.apiService.post('auth/change-password', {
      current_password: this.currentPassword,
      new_password: this.newPassword,
      new_password_confirmation: this.confirmPassword,
    }).subscribe({
      next: () => {
        this.message = 'Password changed successfully.';
        this.isError = false;
        this.currentPassword = '';
        this.newPassword = '';
        this.confirmPassword = '';
      },
      error: (err) => {
        this.message = err.error?.message || 'Error changing password.';
        this.isError = true;
      }
    });
  }
}
