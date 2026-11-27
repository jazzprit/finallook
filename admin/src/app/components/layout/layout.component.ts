import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService, User } from '../../services/auth.service';
import { LoadingService } from '../../services/loading.service';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="min-h-screen bg-slate-100 flex text-slate-950 font-sans relative">
      <!-- Non-blocking Top Accent Loading Bar -->
      <div *ngIf="loadingService.isLoading$ | async" class="fixed top-0 left-0 right-0 z-50 h-1.5 bg-orange-200 overflow-hidden">
        <div class="h-full bg-orange-600 animate-pulse w-full"></div>
      </div>

      <!-- Collapsible Left Sidebar -->
      <aside 
        [ngClass]="isSidebarOpen ? 'w-64 border-r-2' : 'w-0 border-r-0 overflow-hidden opacity-0 pointer-events-none'" 
        class="bg-white border-slate-300 flex flex-col justify-between flex-shrink-0 z-30 shadow-md transition-all duration-300 ease-in-out relative"
      >
        <div class="w-64 flex-shrink-0">
          <!-- Brand Logo Header & Sidebar Close Button -->
          <div class="h-20 flex items-center justify-between px-4 border-b-2 border-slate-300 bg-slate-100/70">
            <div class="flex items-center gap-3 overflow-hidden">
              <div class="w-10 h-10 rounded-full overflow-hidden border-2 border-orange-600 bg-slate-950 shadow-md flex-shrink-0 p-0.5">
                <img src="assets/logo.png" alt="Final Look Logo" class="w-full h-full object-cover rounded-full">
              </div>
              <div class="overflow-hidden">
                <span class="font-black text-sm text-slate-950 tracking-wider block leading-tight truncate">FINAL LOOK</span>
                <span class="text-[10px] text-orange-600 font-black uppercase tracking-widest block mt-0.5">Admin Console</span>
              </div>
            </div>

            <!-- Three Lines Close Button on Sidebar Top -->
            <button 
              (click)="toggleSidebar()" 
              class="p-1.5 text-slate-700 hover:text-orange-600 hover:bg-slate-200 border-2 border-slate-300 rounded-xl transition-all font-black flex-shrink-0"
              title="Close Menu"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>
          </div>

          <!-- Medium-Small (13.5px) Navigation Links -->
          <nav class="p-3 space-y-1">
            <a 
              routerLink="/dashboard" 
              routerLinkActive="bg-orange-600 text-white border-l-4 border-l-orange-950 shadow-md font-black" 
              [routerLinkActiveOptions]="{ exact: true }"
              class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13.5px] text-slate-700 hover:text-slate-950 hover:bg-slate-100 border-2 border-transparent transition-all font-bold"
            >
              <span class="text-sm">📊</span>
              <span>Dashboard</span>
            </a>

            <div class="pt-2.5 pb-1 px-3.5 text-[10.5px] font-black text-orange-600 uppercase tracking-wider border-t border-slate-200 mt-1.5">Staff Management</div>

            <a 
              routerLink="/admin-users" 
              routerLinkActive="bg-orange-600 text-white border-l-4 border-l-orange-950 shadow-md font-black" 
              class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13.5px] text-slate-700 hover:text-slate-950 hover:bg-slate-100 border-2 border-transparent transition-all font-bold"
            >
              <span class="text-sm">🛡️</span>
              <span>Admin Users</span>
            </a>

            <a 
              routerLink="/masters" 
              routerLinkActive="bg-orange-600 text-white border-l-4 border-l-orange-950 shadow-md font-black" 
              class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13.5px] text-slate-700 hover:text-slate-950 hover:bg-slate-100 border-2 border-transparent transition-all font-bold"
            >
              <span class="text-sm">✂️</span>
              <span>Master Barbers</span>
            </a>

            <a 
              routerLink="/permissions" 
              routerLinkActive="bg-orange-600 text-white border-l-4 border-l-orange-950 shadow-md font-black" 
              class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13.5px] text-slate-700 hover:text-slate-950 hover:bg-slate-100 border-2 border-transparent transition-all font-bold"
            >
              <span class="text-sm">🔐</span>
              <span>Roles & Permissions</span>
            </a>

            <div class="pt-2.5 pb-1 px-3.5 text-[10.5px] font-black text-orange-600 uppercase tracking-wider border-t border-slate-200 mt-1.5">Salon Operations</div>

            <a 
              routerLink="/customers" 
              routerLinkActive="bg-orange-600 text-white border-l-4 border-l-orange-950 shadow-md font-black" 
              class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13.5px] text-slate-700 hover:text-slate-950 hover:bg-slate-100 border-2 border-transparent transition-all font-bold"
            >
              <span class="text-sm">👥</span>
              <span>Customers</span>
            </a>

            <a 
              routerLink="/services" 
              routerLinkActive="bg-orange-600 text-white border-l-4 border-l-orange-950 shadow-md font-black" 
              class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13.5px] text-slate-700 hover:text-slate-950 hover:bg-slate-100 border-2 border-transparent transition-all font-bold"
            >
              <span class="text-sm">💈</span>
              <span>Services Catalog</span>
            </a>

            <a 
              routerLink="/store-days" 
              routerLinkActive="bg-orange-600 text-white border-l-4 border-l-orange-950 shadow-md font-black" 
              class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13.5px] text-slate-700 hover:text-slate-950 hover:bg-slate-100 border-2 border-transparent transition-all font-bold"
            >
              <span class="text-sm">📅</span>
              <span>Store Schedule</span>
            </a>

            <a 
              routerLink="/appointments" 
              routerLinkActive="bg-orange-600 text-white border-l-4 border-l-orange-950 shadow-md font-black" 
              class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13.5px] text-slate-700 hover:text-slate-950 hover:bg-slate-100 border-2 border-transparent transition-all font-bold"
            >
              <span class="text-sm">🗓️</span>
              <span>Appointments</span>
            </a>

            <a 
              routerLink="/contact-inquiries" 
              routerLinkActive="bg-orange-600 text-white border-l-4 border-l-orange-950 shadow-md font-black" 
              class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13.5px] text-slate-700 hover:text-slate-950 hover:bg-slate-100 border-2 border-transparent transition-all font-bold"
            >
              <span class="text-sm">✉️</span>
              <span>Contact Inquiries</span>
            </a>

            <a 
              routerLink="/reviews" 
              routerLinkActive="bg-orange-600 text-white border-l-4 border-l-orange-950 shadow-md font-black" 
              class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13.5px] text-slate-700 hover:text-slate-950 hover:bg-slate-100 border-2 border-transparent transition-all font-bold"
            >
              <span class="text-sm">⭐</span>
              <span>Client Reviews</span>
            </a>

            <a 
              routerLink="/settings" 
              routerLinkActive="bg-orange-600 text-white border-l-4 border-l-orange-950 shadow-md font-black" 
              class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13.5px] text-slate-700 hover:text-slate-950 hover:bg-slate-100 border-2 border-transparent transition-all font-bold"
            >
              <span class="text-sm">⚙️</span>
              <span>System Settings</span>
            </a>
          </nav>
        </div>

        <!-- Sidebar Footer / Logged User Profile Summary -->
        <div class="p-3.5 border-t-2 border-slate-300 bg-slate-50 flex items-center justify-between gap-3 flex-shrink-0 w-64">
          <a routerLink="/profile" class="flex items-center gap-3 min-w-0 flex-1 hover:opacity-80 transition-opacity">
            <div class="w-9.5 h-9.5 rounded-full bg-orange-100 border-2 border-orange-500 flex items-center justify-center font-black text-orange-700 text-xs flex-shrink-0 shadow-sm">
              {{ getUserInitial() }}
            </div>
            <div class="min-w-0 flex-1">
              <p class="text-xs font-black text-slate-950 truncate">{{ currentUser?.full_name || 'Staff User' }}</p>
              <p class="text-[9.5px] text-orange-600 font-bold uppercase truncate">{{ currentUser?.role || 'Administrator' }}</p>
            </div>
          </a>
          <button (click)="logout()" class="p-1.5 text-slate-400 hover:text-red-600 rounded-xl hover:bg-red-50 transition-all font-black text-xs" title="Sign Out">
            🚪
          </button>
        </div>
      </aside>

      <!-- Main Layout Body Container -->
      <div class="flex-1 flex flex-col min-w-0">
        <!-- Top App Navigation Header -->
        <header class="h-20 bg-white border-b-2 border-slate-300 px-6 flex items-center justify-between flex-shrink-0 shadow-xs z-20">
          <div class="flex items-center gap-4">
            <!-- Three Lines Hamburger Toggle Button when Sidebar is Closed or Open -->
            <button 
              (click)="toggleSidebar()" 
              class="p-2 text-slate-800 hover:text-orange-600 bg-slate-100 hover:bg-orange-50 border-2 border-slate-300 hover:border-orange-400 rounded-xl transition-all font-black flex items-center justify-center shadow-xs"
              [title]="isSidebarOpen ? 'Collapse Sidebar' : 'Open Sidebar Menu'"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>

            <div>
              <span class="text-[10px] font-mono font-black text-orange-600 uppercase tracking-widest">FINAL LOOK BARBERSHOP</span>
              <h2 class="text-sm font-black text-slate-950">Management Console</h2>
            </div>
          </div>

          <div class="flex items-center gap-4">
            <div class="hidden sm:flex items-center gap-2 px-3 py-1 bg-emerald-50 border-2 border-emerald-300 text-emerald-900 rounded-xl text-xs font-black">
              <span class="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span>API Server Active</span>
            </div>

            <a routerLink="/profile" class="flex items-center gap-2.5 border-2 border-slate-300 rounded-2xl p-1 pr-3 hover:border-slate-400 transition-all bg-slate-50">
              <div class="w-8 h-8 rounded-full bg-orange-600 text-white font-black flex items-center justify-center text-xs shadow-sm">
                {{ getUserInitial() }}
              </div>
              <div class="hidden md:block text-left">
                <p class="text-xs font-black text-slate-950 leading-tight">{{ currentUser?.full_name }}</p>
                <p class="text-[9px] text-slate-500 font-bold leading-tight">{{ currentUser?.email }}</p>
              </div>
            </a>
          </div>
        </header>

        <!-- Main Page Content Body -->
        <main class="flex-1 p-6 md:p-8 overflow-y-auto">
          <router-outlet></router-outlet>
        </main>
      </div>
    </div>
  `
})
export class LayoutComponent implements OnInit {
  currentUser: User | null = null;
  isSidebarOpen = true;

  constructor(
    public authService: AuthService,
    public loadingService: LoadingService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // 1. Strict upfront local session check
    if (!this.authService.isLoggedIn()) {
      this.authService.clearSession();
      const currentUrl = this.router.url && this.router.url !== '/login' ? this.router.url : '/dashboard';
      this.router.navigate(['/login'], { queryParams: { returnUrl: currentUrl } });
      return;
    }

    // 2. Subscribe to current user subject
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      if (!user) {
        this.router.navigate(['/login']);
      }
    });

    // 3. Live server session validation via /v1/auth/me
    this.authService.checkMe().subscribe({
      error: (err) => {
        if (err.status === 401 || err.status === 403) {
          this.authService.clearSession();
          this.router.navigate(['/login'], { queryParams: { expired: '1' } });
        }
      }
    });
  }

  getUserInitial(): string {
    if (this.currentUser && this.currentUser.first_name && this.currentUser.first_name.length > 0) {
      return this.currentUser.first_name[0];
    }
    return 'A';
  }

  toggleSidebar(): void {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  logout(): void {
    this.authService.logout();
  }
}
