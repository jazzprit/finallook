import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { LayoutComponent } from './components/layout/layout.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { AdminUsersComponent } from './pages/admin-users/admin-users.component';
import { MasterBarbersComponent } from './pages/master-barbers/master-barbers.component';
import { PermissionsComponent } from './pages/permissions/permissions.component';
import { CustomersComponent } from './pages/customers/customers.component';
import { ServicesComponent } from './pages/services/services.component';
import { StoreScheduleComponent } from './pages/store-schedule/store-schedule.component';
import { AppointmentsComponent } from './pages/appointments/appointments.component';
import { ContactInquiriesComponent } from './pages/contact-inquiries/contact-inquiries.component';
import { ReviewsComponent } from './pages/reviews/reviews.component';
import { SettingsComponent } from './pages/settings/settings.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'admin-users', component: AdminUsersComponent },
      { path: 'masters', component: MasterBarbersComponent },
      { path: 'permissions', component: PermissionsComponent },
      { path: 'users', redirectTo: 'admin-users', pathMatch: 'full' },
      { path: 'customers', component: CustomersComponent },
      { path: 'services', component: ServicesComponent },
      { path: 'store-days', component: StoreScheduleComponent },
      { path: 'appointments', component: AppointmentsComponent },
      { path: 'contact-inquiries', component: ContactInquiriesComponent },
      { path: 'reviews', component: ReviewsComponent },
      { path: 'settings', component: SettingsComponent },
      { path: 'profile', component: ProfileComponent },
    ]
  },
  { path: '**', redirectTo: 'login' }
];
