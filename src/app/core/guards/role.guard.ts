import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const roleGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const authorizedRoles: string[] = route.data['authorizedRoles'] ?? [];
  if (!authorizedRoles.length || auth.isAuthorized(authorizedRoles)) return true;
  return router.createUrlTree(['/login']);
};
