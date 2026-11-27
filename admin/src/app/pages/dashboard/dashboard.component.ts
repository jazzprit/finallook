import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-8">
      <!-- Header Title & Timeframe Selector Tabs -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-black text-slate-950 tracking-wide">Business Overview & Intelligence</h1>
          <p class="text-slate-500 text-sm mt-1 font-bold">Real-time barber shop performance metrics, chair utilization, and analytics</p>
        </div>

        <div class="flex items-center gap-3">
          <!-- Timeframe Selector Tabs: Daily, Weekly, Monthly, Yearly -->
          <div class="bg-slate-100 p-1.5 rounded-2xl border-2 border-slate-300 flex items-center gap-1 shadow-inner">
            <button 
              (click)="setPeriod('daily')" 
              [ngClass]="selectedPeriod === 'daily' ? 'bg-orange-600 text-white font-black shadow-sm' : 'text-slate-700 hover:text-slate-950 font-bold'" 
              class="px-3.5 py-1.5 rounded-xl text-xs uppercase tracking-wider transition-all"
            >
              Daily
            </button>
            <button 
              (click)="setPeriod('weekly')" 
              [ngClass]="selectedPeriod === 'weekly' ? 'bg-orange-600 text-white font-black shadow-sm' : 'text-slate-700 hover:text-slate-950 font-bold'" 
              class="px-3.5 py-1.5 rounded-xl text-xs uppercase tracking-wider transition-all"
            >
              Weekly
            </button>
            <button 
              (click)="setPeriod('monthly')" 
              [ngClass]="selectedPeriod === 'monthly' ? 'bg-orange-600 text-white font-black shadow-sm' : 'text-slate-700 hover:text-slate-950 font-bold'" 
              class="px-3.5 py-1.5 rounded-xl text-xs uppercase tracking-wider transition-all"
            >
              Monthly
            </button>
            <button 
              (click)="setPeriod('yearly')" 
              [ngClass]="selectedPeriod === 'yearly' ? 'bg-orange-600 text-white font-black shadow-sm' : 'text-slate-700 hover:text-slate-950 font-bold'" 
              class="px-3.5 py-1.5 rounded-xl text-xs uppercase tracking-wider transition-all"
            >
              Yearly
            </button>
          </div>

          <button (click)="loadDashboard()" class="p-2.5 bg-white border-2 border-slate-300 hover:border-slate-400 text-slate-800 rounded-xl transition-all shadow-sm flex items-center justify-center">
            <svg class="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
          </button>
        </div>
      </div>

      <!-- Loading State Indicator -->
      <div *ngIf="loading" class="bg-white border-2 border-slate-300 rounded-3xl p-12 text-center shadow-sm">
        <div class="w-10 h-10 rounded-full overflow-hidden border-2 border-orange-600 bg-slate-950 p-0.5 animate-spin mx-auto mb-3">
          <img src="assets/logo.png" alt="Loading" class="w-full h-full object-cover rounded-full">
        </div>
        <p class="text-sm font-black text-slate-950 uppercase tracking-wider">Loading {{ stats?.period_label || selectedPeriod }} Analytics...</p>
      </div>

      <!-- Top Primary High-Value KPI Cards Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" *ngIf="stats?.kpis && !loading">
        
        <!-- Period Revenue KPI Card -->
        <div class="bg-white border-2 border-slate-300 rounded-3xl p-5 hover:border-orange-500 transition-all shadow-sm">
          <div class="flex items-center justify-between text-slate-500 text-xs font-black uppercase tracking-wider">
            <span>{{ stats.period_label }} Revenue</span>
            <div class="w-8 h-8 rounded-xl bg-emerald-100 border-2 border-emerald-300 text-emerald-800 font-black flex items-center justify-center">$</div>
          </div>
          <p class="text-3xl font-black text-slate-950 mt-3">\${{ stats.kpis.selected_period_revenue | number:'1.2-2' }}</p>
          <p class="text-[11px] text-slate-500 mt-2 font-bold">Earned {{ stats.period_label }} (Excludes No Show)</p>
        </div>

        <!-- Average Ticket Value (ARPU) Card -->
        <div class="bg-white border-2 border-slate-300 rounded-3xl p-5 hover:border-orange-500 transition-all shadow-sm">
          <div class="flex items-center justify-between text-slate-500 text-xs font-black uppercase tracking-wider">
            <span>Average Ticket (ARPU)</span>
            <div class="w-8 h-8 rounded-xl bg-orange-100 border-2 border-orange-300 text-orange-800 font-black flex items-center justify-center">🎟️</div>
          </div>
          <p class="text-3xl font-black text-slate-950 mt-3">\${{ stats.kpis.avg_ticket_size | number:'1.2-2' }}</p>
          <p class="text-[11px] text-slate-500 mt-2 font-bold">Avg earnings per completed booking</p>
        </div>

        <!-- Chair Utilization Rate (%) Card -->
        <div class="bg-white border-2 border-slate-300 rounded-3xl p-5 hover:border-orange-500 transition-all shadow-sm">
          <div class="flex items-center justify-between text-slate-500 text-xs font-black uppercase tracking-wider">
            <span>Chair Utilization</span>
            <div class="w-8 h-8 rounded-xl bg-blue-100 border-2 border-blue-300 text-blue-800 font-black flex items-center justify-center">💈</div>
          </div>
          <p class="text-3xl font-black text-slate-950 mt-3">{{ stats.kpis.chair_utilization_rate }}%</p>
          <p class="text-[11px] text-slate-500 mt-2 font-bold">Shop capacity utilization rate</p>
        </div>

        <!-- Client Rebooking / Retention Rate (%) Card -->
        <div class="bg-white border-2 border-slate-300 rounded-3xl p-5 hover:border-orange-500 transition-all shadow-sm">
          <div class="flex items-center justify-between text-slate-500 text-xs font-black uppercase tracking-wider">
            <span>Client Rebooking Rate</span>
            <div class="w-8 h-8 rounded-xl bg-purple-100 border-2 border-purple-300 text-purple-800 font-black flex items-center justify-center">🔄</div>
          </div>
          <p class="text-3xl font-black text-slate-950 mt-3">{{ stats.kpis.rebooking_rate }}%</p>
          <p class="text-[11px] text-slate-500 mt-2 font-bold">Repeat clients with multiple bookings</p>
        </div>
      </div>

      <!-- Secondary KPI Overview Grid -->
      <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3" *ngIf="stats?.kpis && !loading">
        <div class="bg-white border-2 border-slate-300 rounded-2xl p-4 text-center shadow-sm">
          <p class="text-[11px] text-slate-500 uppercase font-black">Barbers</p>
          <p class="text-xl font-black text-slate-950 mt-1">{{ stats.kpis.total_masters }}</p>
        </div>
        <div class="bg-white border-2 border-slate-300 rounded-2xl p-4 text-center shadow-sm">
          <p class="text-[11px] text-slate-500 uppercase font-black">Services</p>
          <p class="text-xl font-black text-slate-950 mt-1">{{ stats.kpis.total_services }}</p>
        </div>
        <div class="bg-white border-2 border-slate-300 rounded-2xl p-4 text-center shadow-sm">
          <p class="text-[11px] text-slate-500 uppercase font-black">Upcoming</p>
          <p class="text-xl font-black text-blue-700 mt-1">{{ stats.kpis.upcoming_appointments }}</p>
        </div>
        <div class="bg-white border-2 border-slate-300 rounded-2xl p-4 text-center shadow-sm">
          <p class="text-[11px] text-slate-500 uppercase font-black">Completed</p>
          <p class="text-xl font-black text-emerald-700 mt-1">{{ stats.kpis.completed_appointments }}</p>
        </div>
        <div class="bg-white border-2 border-slate-300 rounded-2xl p-4 text-center shadow-sm">
          <p class="text-[11px] text-slate-500 uppercase font-black">Cancelled</p>
          <p class="text-xl font-black text-red-700 mt-1">{{ stats.kpis.cancelled_appointments }}</p>
        </div>
        <div class="bg-amber-50 border-2 border-amber-300 rounded-2xl p-4 text-center shadow-sm">
          <p class="text-[11px] text-amber-900 uppercase font-black">No Show</p>
          <p class="text-xl font-black text-amber-700 mt-1">{{ stats.kpis.no_show_appointments || 0 }}</p>
        </div>
        <div class="bg-white border-2 border-slate-300 rounded-2xl p-4 text-center shadow-sm">
          <p class="text-[11px] text-slate-500 uppercase font-black">Avg Rating</p>
          <p class="text-xl font-black text-orange-600 mt-1">★ {{ stats.kpis.avg_rating }}</p>
        </div>
      </div>

      <!-- Dynamic Revenue Trend Bar Chart Overview -->
      <div class="bg-white border-2 border-slate-300 rounded-3xl p-6 shadow-sm" *ngIf="stats?.revenue_chart && !loading">
        <div class="flex items-center justify-between mb-4">
          <div>
            <h2 class="text-lg font-black text-slate-950">{{ stats.period_label }} Revenue Trend</h2>
            <p class="text-xs text-slate-500 font-bold">Earned revenue breakdown for {{ stats.period_label }} (Excludes No Show & Cancelled)</p>
          </div>
          <span class="px-3 py-1 bg-orange-100 text-orange-800 border-2 border-orange-300 rounded-xl text-xs font-black uppercase">
            {{ selectedPeriod }} View
          </span>
        </div>

        <div class="flex items-end gap-2 sm:gap-4 h-56 pt-8 border-b-2 border-slate-200 pb-4 px-2 overflow-x-auto">
          <div *ngFor="let item of stats.revenue_chart" class="flex-1 flex flex-col items-center gap-2 group h-full justify-end min-w-[36px]">
            <div class="text-[11px] text-orange-700 font-black opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              \${{ item.revenue }}
            </div>
            <div 
              class="w-full max-w-[48px] bg-gradient-to-t from-orange-600 to-orange-400 rounded-t-xl transition-all duration-500 group-hover:brightness-110 shadow-xs"
              [style.height.%]="getBarHeight(item.revenue)"
            ></div>
            <span class="text-xs text-slate-800 font-black mt-1 whitespace-nowrap">{{ item.label || item.day }}</span>
          </div>
        </div>
      </div>

      <!-- Barbers Shift Status Today Widget -->
      <div class="bg-white border-2 border-slate-300 rounded-3xl p-6 shadow-sm space-y-4" *ngIf="stats?.masters_on_duty && !loading">
        <div class="flex items-center justify-between border-b-2 border-slate-200 pb-3">
          <div>
            <h2 class="text-lg font-black text-slate-950">Barbers On Duty Today</h2>
            <p class="text-xs text-slate-500 font-bold">Live shift status and today's scheduled haircuts per barber</p>
          </div>
          <span class="px-3 py-1 bg-slate-100 text-slate-800 border-2 border-slate-300 rounded-xl text-xs font-black">
            💈 {{ stats.masters_on_duty.length }} Barbers
          </span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div *ngFor="let m of stats.masters_on_duty" class="p-4 rounded-2xl border-2 flex items-center justify-between" [ngClass]="m.is_working ? 'bg-emerald-50/60 border-emerald-300' : 'bg-slate-50 border-slate-300'">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full flex items-center justify-center font-black text-sm border-2 shadow-xs" [ngClass]="m.is_working ? 'bg-emerald-100 border-emerald-400 text-emerald-800' : 'bg-slate-200 border-slate-400 text-slate-600'">
                {{ m.name[0] }}
              </div>
              <div>
                <p class="font-black text-slate-950 text-sm">{{ m.name }}</p>
                <p class="text-xs font-bold" [ngClass]="m.is_working ? 'text-emerald-700' : 'text-slate-500'">
                  {{ m.is_working ? '🟢 Working (' + m.hours + ')' : '🔴 Day Off / Leave' }}
                </p>
              </div>
            </div>
            <div class="text-right" *ngIf="m.is_working">
              <span class="px-2.5 py-1 bg-emerald-600 text-white rounded-lg text-xs font-black">
                {{ m.today_appointments }} Cuts
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Two Column Section: Popular Services & Top Masters -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8" *ngIf="!loading">
        <!-- Popular Services -->
        <div class="bg-white border-2 border-slate-300 rounded-3xl p-6 shadow-sm space-y-4">
          <div class="flex items-center justify-between border-b-2 border-slate-200 pb-3">
            <h2 class="text-lg font-black text-slate-950">Popular Services</h2>
            <span class="text-xs text-slate-500 font-bold">{{ stats?.period_label }}</span>
          </div>
          <div class="space-y-3" *ngIf="stats?.popular_services">
            <div *ngFor="let s of stats.popular_services" class="flex items-center justify-between p-4 bg-slate-50 border-2 border-slate-200 rounded-2xl">
              <div>
                <p class="font-black text-slate-950 text-sm">{{ s.service_name }}</p>
                <p class="text-xs text-slate-500 font-bold">{{ s.total_bookings }} Completed Bookings</p>
              </div>
              <p class="font-black text-emerald-700 text-sm">\${{ s.total_revenue | number:'1.2-2' }}</p>
            </div>
            <div *ngIf="stats.popular_services.length === 0" class="p-6 text-center text-slate-500 text-xs font-bold">
              No completed services recorded for {{ stats.period_label }}.
            </div>
          </div>
        </div>

        <!-- Top Masters -->
        <div class="bg-white border-2 border-slate-300 rounded-3xl p-6 shadow-sm space-y-4">
          <div class="flex items-center justify-between border-b-2 border-slate-200 pb-3">
            <h2 class="text-lg font-black text-slate-950">Top Performing Barbers</h2>
            <span class="text-xs text-slate-500 font-bold">{{ stats?.period_label }}</span>
          </div>
          <div class="space-y-3" *ngIf="stats?.top_masters">
            <div *ngFor="let m of stats.top_masters" class="flex items-center justify-between p-4 bg-slate-50 border-2 border-slate-200 rounded-2xl">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 bg-orange-100 border-2 border-orange-400 rounded-full flex items-center justify-center font-black text-orange-700 shadow-xs">
                  {{ m.name[0] }}
                </div>
                <div>
                  <p class="font-black text-slate-950 text-sm">{{ m.name }}</p>
                  <p class="text-xs text-slate-500 font-bold">{{ m.appointments_count }} Completed Bookings</p>
                </div>
              </div>
              <div class="text-right">
                <p class="font-black text-orange-600 text-sm">★ {{ m.avg_rating }}</p>
                <p class="text-xs text-slate-600 font-bold">\${{ m.total_revenue | number:'1.2-2' }}</p>
              </div>
            </div>
            <div *ngIf="stats.top_masters.length === 0" class="p-6 text-center text-slate-500 text-xs font-bold">
              No barber revenue recorded for {{ stats.period_label }}.
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Two Column Section: VIP Customers & Client Reviews Feed -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8" *ngIf="!loading">
        <!-- VIP Customers Leaderboard -->
        <div class="bg-white border-2 border-slate-300 rounded-3xl p-6 shadow-sm space-y-4">
          <div class="flex items-center justify-between border-b-2 border-slate-200 pb-3">
            <div>
              <h2 class="text-lg font-black text-slate-950">VIP Top Clients</h2>
              <p class="text-xs text-slate-500 font-bold">Highest spending loyal customers</p>
            </div>
            <span class="px-3 py-1 bg-purple-100 text-purple-900 border-2 border-purple-300 rounded-xl text-xs font-black">
              👑 Top 5
            </span>
          </div>

          <div class="space-y-3" *ngIf="stats?.vip_customers">
            <div *ngFor="let c of stats.vip_customers" class="flex items-center justify-between p-4 bg-slate-50 border-2 border-slate-200 rounded-2xl">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 bg-purple-100 border-2 border-purple-400 rounded-full flex items-center justify-center font-black text-purple-800 shadow-xs">
                  {{ c.name[0] }}
                </div>
                <div>
                  <p class="font-black text-slate-950 text-sm">{{ c.name }}</p>
                  <p class="text-xs text-slate-500 font-bold">{{ c.completed_count }} Total Visits | {{ c.phone }}</p>
                </div>
              </div>
              <div class="text-right">
                <p class="font-black text-purple-700 text-sm">\${{ c.total_spent | number:'1.2-2' }}</p>
                <p class="text-[10px] text-slate-500 font-bold uppercase">Total Spent</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Recent Client Reviews Feed -->
        <div class="bg-white border-2 border-slate-300 rounded-3xl p-6 shadow-sm space-y-4">
          <div class="flex items-center justify-between border-b-2 border-slate-200 pb-3">
            <div>
              <h2 class="text-lg font-black text-slate-950">Recent Client Reviews</h2>
              <p class="text-xs text-slate-500 font-bold">Live customer feedback & ratings</p>
            </div>
            <span class="px-3 py-1 bg-orange-100 text-orange-900 border-2 border-orange-300 rounded-xl text-xs font-black">
              ★ {{ stats?.kpis?.avg_rating }} Rating
            </span>
          </div>

          <div class="space-y-3" *ngIf="stats?.recent_reviews">
            <div *ngFor="let r of stats.recent_reviews" class="p-4 bg-slate-50 border-2 border-slate-200 rounded-2xl space-y-1">
              <div class="flex items-center justify-between">
                <p class="font-black text-slate-950 text-sm">
                  {{ r.customer?.full_name || (r.customer?.first_name ? r.customer.first_name + ' ' + r.customer.last_name : 'Client') }}
                </p>
                <div class="text-amber-500 font-black text-xs">
                  {{ getStars(r.rating) }}
                </div>
              </div>
              <p class="text-xs text-slate-700 font-medium italic">"{{ r.comment }}"</p>
              <p class="text-[10px] text-slate-500 font-bold">
                Barber: {{ r.master?.full_name || r.master?.first_name }}
              </p>
            </div>
            <div *ngIf="stats.recent_reviews.length === 0" class="p-6 text-center text-slate-500 text-xs font-bold">
              No recent reviews recorded.
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class DashboardComponent implements OnInit {
  stats: any = null;
  selectedPeriod: string = 'weekly';
  loading: boolean = false;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  setPeriod(period: string): void {
    this.selectedPeriod = period;
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.loading = true;
    this.apiService.get<any>('admin/dashboard', { period: this.selectedPeriod }).subscribe({
      next: (res) => {
        this.loading = false;
        this.stats = res;
      },
      error: (err) => {
        this.loading = false;
        console.error('Dashboard load error:', err);
      }
    });
  }

  getBarHeight(revenue: number): number {
    if (!this.stats?.revenue_chart) return 10;
    const max = Math.max(...this.stats.revenue_chart.map((i: any) => i.revenue), 100);
    return Math.max(12, Math.round((revenue / max) * 100));
  }

  getStars(rating: number): string {
    const full = Math.floor(rating || 5);
    return '★'.repeat(full) + '☆'.repeat(5 - full);
  }
}
