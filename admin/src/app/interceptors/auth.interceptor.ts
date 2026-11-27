import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const authService = inject(AuthService);
  const token = localStorage.getItem('admin_token');

  let authReq = req;
  if (token) {
    authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      // If server returns 401 Unauthorized (expired token, revoked session, or unauthenticated)
      if (error.status === 401) {
        const currentUrl = router.url && router.url !== '/login' ? router.url : '/appointments';
        authService.clearSession();
        
        // Redirect to login with returnUrl and expired notice
        router.navigate(['/login'], { 
          queryParams: { returnUrl: currentUrl, expired: '1' } 
        });
      }
      return throwError(() => error);
    })
  );
};
