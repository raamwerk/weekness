import { type HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AppStore } from '../../app.store';

export function authInterceptor(): HttpInterceptorFn {
  return (req, next) => {
    const app = inject(AppStore);
    if (app.authToken()) {
      const headers = req.headers.set('Authorization', app.authToken());
      req = req.clone({ headers });
    }
    return next(req);
  };
}
