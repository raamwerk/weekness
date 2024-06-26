import { HttpErrorResponse, HttpStatusCode, type HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AppStore } from '../../app.store';

export function errorInterceptor(): HttpInterceptorFn {
  return (req, next) => {
    const app = inject(AppStore);
    const router = inject(Router);
    return next(req).pipe(
      catchError((err) => {
        if (err instanceof HttpErrorResponse && err.status === HttpStatusCode.Unauthorized) {
          app.authToken.set('');
          router.navigate(['/'], { replaceUrl: true });
        }
        return throwError(() => err);
      }),
    );
  };
}
