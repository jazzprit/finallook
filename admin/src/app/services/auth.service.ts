import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { ApiService } from './api.service';

export interface User {
  id: number;
  first_name: string;
  last_name: string;
  full_name: string;
  email: string;
  phone?: string;
  photo?: string;
  role?: string;
  role_slug?: string;
  permissions?: string[];
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(this.getStoredUser());
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private apiService: ApiService, private router: Router) {}

  public get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  public getToken(): string | null {
    const token = localStorage.getItem('admin_token');
    if (!token || token === 'null' || token === 'undefined' || token.trim() === '') {
      return null;
    }
    return token;
  }

  public isLoggedIn(): boolean {
    const token = this.getToken();
    const user = this.currentUserValue;
    return !!token && !!user;
  }

  private getStoredUser(): User | null {
    try {
      const data = localStorage.getItem('admin_user');
      if (!data || data === 'null' || data === 'undefined') return null;
      return JSON.parse(data);
    } catch (e) {
      return null;
    }
  }

  login(credentials: { email: string; password: string }): Observable<any> {
    return this.apiService.post<any>('auth/login', credentials).pipe(
      tap(res => {
        if (res.token && res.user) {
          localStorage.setItem('admin_token', res.token);
          localStorage.setItem('admin_user', JSON.stringify(res.user));
          this.currentUserSubject.next(res.user);
        }
      })
    );
  }

  checkMe(): Observable<any> {
    return this.apiService.get<any>('auth/me').pipe(
      tap(res => {
        if (res && res.user) {
          localStorage.setItem('admin_user', JSON.stringify(res.user));
          this.currentUserSubject.next(res.user);
        }
      })
    );
  }

  clearSession(): void {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    this.currentUserSubject.next(null);
  }

  logout(): void {
    if (this.getToken()) {
      this.apiService.post('auth/logout', {}).subscribe({
        error: () => {}
      });
    }
    this.clearSession();
    this.router.navigate(['/login']);
  }

  hasPermission(module: string, action: string): boolean {
    const user = this.currentUserValue;
    if (!user) return false;
    if (user.role_slug === 'super-admin') return true;
    const permKey = `${module}.${action}`;
    return user.permissions ? user.permissions.includes(permKey) : false;
  }
}
