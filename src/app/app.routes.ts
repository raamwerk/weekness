import { inject } from '@angular/core';
import { CanMatchFn, RedirectCommand, RedirectFunction, Router, Routes } from '@angular/router';
import { DateTime } from 'luxon';
import { AuthService } from './@core/services/auth.service';
import { SignInPage } from './sign-in/sign-in.page';
import { WeekPage } from './week/week.page';

const currentWeek: RedirectFunction = () => {
  const { year, weekNumber: week } = DateTime.now();
  return `${year}/${week}`;
};

function requireUserState(shouldBe: { authenticated: boolean }): CanMatchFn {
  return async () => {
    const router = inject(Router);
    const authService = inject(AuthService);
    await authService.auth.authStateReady();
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

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: currentWeek },
  {
    path: 'sign-in',
    component: SignInPage,
    canMatch: [requireUserState({ authenticated: false })],
  },
  {
    path: ':year/:week',
    component: WeekPage,
    canMatch: [requireUserState({ authenticated: true })],
  },
];
