import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-slate-100 flex items-center justify-center p-4 relative font-sans">
      <!-- Full Card Form Container -->
      <div class="max-w-md w-full bg-white border-2 border-slate-300 rounded-3xl shadow-xl overflow-hidden relative">
        
        <!-- Loading Overlay during Login API Call -->
        <div *ngIf="loading" class="absolute inset-0 z-50 bg-white/90 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center space-y-4">
          <div class="w-16 h-16 rounded-full border-4 border-orange-200 border-t-orange-600 animate-spin flex items-center justify-center shadow-lg">
            <div class="w-10 h-10 rounded-full overflow-hidden border border-orange-600 bg-slate-950">
              <img src="assets/logo.png" alt="Logo" class="w-full h-full object-cover rounded-full">
            </div>
          </div>
          <div>
            <h3 class="text-base font-black text-slate-950 uppercase tracking-wider">Authenticating...</h3>
            <p class="text-xs text-slate-500 font-bold mt-1">Verifying staff credentials with server</p>
          </div>
        </div>

        <!-- Header -->
        <div class="p-8 text-center border-b-2 border-slate-300 bg-slate-50">
          <div class="w-24 h-24 rounded-full overflow-hidden border-2 border-orange-600 bg-slate-950 shadow-md mx-auto mb-4 p-1">
            <img src="assets/logo.png" alt="Final Look Logo" class="w-full h-full object-cover rounded-full">
          </div>
          <h1 class="text-2xl font-black text-slate-950 tracking-wider uppercase">FINAL LOOK BARBERSHOP</h1>
          <p class="text-orange-600 font-black text-xs uppercase tracking-widest mt-1">Staff Administration Console</p>
        </div>

        <form (ngSubmit)="onLogin()" class="p-8 space-y-6">
          
          <!-- Session Expired or Authentication Error Banner -->
          <div *ngIf="errorMessage" class="bg-red-50 border-2 border-red-300 text-red-800 px-4 py-3.5 rounded-2xl text-xs flex items-center gap-3 font-bold shadow-sm">
            <span class="w-7 h-7 bg-red-100 text-red-700 rounded-full flex items-center justify-center font-black text-xs border border-red-300 flex-shrink-0">⚠️</span>
            <span>{{ errorMessage }}</span>
          </div>

          <div>
            <label class="block text-xs font-black uppercase tracking-wider text-slate-800 mb-2">Email Address</label>
            <input 
              type="email" 
              [(ngModel)]="email" 
              name="email" 
              required
              placeholder="admin@barbershop.com"
              class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-4 py-3.5 text-slate-950 placeholder-slate-400 focus:outline-none focus:border-orange-500 transition-colors text-sm font-bold"
            />
          </div>

          <div>
            <label class="block text-xs font-black uppercase tracking-wider text-slate-800 mb-2">Password</label>
            <input 
              type="password" 
              [(ngModel)]="password" 
              name="password" 
              required
              placeholder="••••••••"
              class="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-4 py-3.5 text-slate-950 placeholder-slate-400 focus:outline-none focus:border-orange-500 transition-colors text-sm font-bold"
            />
          </div>

          <div class="flex items-center justify-between text-sm">
            <label class="flex items-center gap-2 text-slate-700 cursor-pointer font-bold">
              <input type="checkbox" [(ngModel)]="rememberMe" name="rememberMe" class="rounded bg-slate-50 border-2 border-slate-300 text-orange-600 focus:ring-0">
              Remember Me
            </label>
            <a href="javascript:void(0)" (click)="showForgot = true" class="text-orange-600 hover:underline font-black">Forgot Password?</a>
          </div>

          <button 
            type="submit" 
            [disabled]="loading"
            class="w-full bg-orange-600 hover:bg-orange-500 text-white font-black py-4 px-4 rounded-xl shadow-lg shadow-orange-600/30 transition-all flex items-center justify-center gap-3 disabled:opacity-50 text-sm tracking-wider uppercase border-2 border-orange-700"
          >
            <span *ngIf="loading" class="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></span>
            <span>{{ loading ? 'Authenticating...' : 'Sign In to Console' }}</span>
          </button>
        </form>

        <div class="p-4 bg-slate-50 text-center border-t-2 border-slate-300 text-xs text-slate-600 font-mono font-bold">
          Super Admin: admin&#64;barbershop.com / password123
        </div>
      </div>
    </div>
  `
})
export class LoginComponent implements OnInit {
  email = 'admin@barbershop.com';
  password = 'password123';
  rememberMe = false;
  loading = false;
  errorMessage = '';
  showForgot = false;
  returnUrl = '/dashboard';

  constructor(
    private authService: AuthService, 
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/dashboard']);
      return;
    }

    this.route.queryParams.subscribe(params => {
      if (params['returnUrl']) {
        this.returnUrl = params['returnUrl'];
      }
      if (params['expired'] === '1') {
        this.errorMessage = 'Your session has expired. Please log in again to continue.';
      }
    });
  }

  onLogin(): void {
    if (!this.email || !this.password) {
      this.errorMessage = 'Please enter both email and password.';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: () => {
        this.loading = false;
        const targetUrl = this.returnUrl || '/dashboard';
        this.router.navigateByUrl(targetUrl);
      },
      error: (err) => {
        this.loading = false;
        if (err.status === 0) {
          this.errorMessage = 'Network / Server Connection Refused (http://localhost:8000). Please ensure backend server is running.';
        } else {
          this.errorMessage = err.error?.message || err.error?.reason || 'Invalid email or password credentials.';
        }
      }
    });
  }
}
