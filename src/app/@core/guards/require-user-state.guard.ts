import { inject } from '@angular/core';
import { CanMatchFn, RedirectCommand, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export function requireUserState(shouldBe: { authenticated: boolean }): CanMatchFn {
  return () => {
    const router = inject(Router);
    const authService = inject(AuthService);
    // we can assume auth state ready because of app initializer
    const userIsAuthenticated = Boolean(authService.user());
    if (
      (userIsAuthenticated && shouldBe.authenticated) ||
      (!userIsAuthenticated && !shouldBe.authenticated)
    ) {
      return true;
    }
    const dest = userIsAuthenticated ? ['/'] : ['/sign-in'];
    return new RedirectCommand(router.createUrlTree(dest), { replaceUrl: true });
  };
}
