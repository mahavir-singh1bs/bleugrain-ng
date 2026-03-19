import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SessionService } from '../services/session.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const session = inject(SessionService);
  const router = inject(Router);
  const snackBar = inject(MatSnackBar);

  const authReq = req.clone({ withCredentials: true });

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401 || error.status === 419 || error.status === 440) {
        session.destroy();
        router.navigate(['/login']);
      } else if (error.status === 403) {
        snackBar.open('You are not authorized to perform this action.', '', { panelClass: 'snack-error' });
      }
      return throwError(() => error);
    })
  );
};
