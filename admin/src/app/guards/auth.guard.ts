import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    return true;
  }

  // Session is missing or invalid. Clear any garbage session data
  authService.clearSession();

  // Preserve target route URL in queryParams
  const returnUrl = state.url && state.url !== '/' && state.url !== '/login' ? state.url : '/dashboard';
  router.navigate(['/login'], { queryParams: { returnUrl } });
  return false;
};
