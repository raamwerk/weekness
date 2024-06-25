import { inject } from '@angular/core';
import { CanMatchFn, RedirectCommand, RedirectFunction, Router, Routes } from '@angular/router';
import { DateTime } from 'luxon';
import { AppStore } from './app.store';
import { PasswordPage } from './password/password.page';
import { WeekPage } from './week/week.page';

const currentWeek: RedirectFunction = () => {
  const { year, weekNumber: week } = DateTime.now();
  return `${year}/${week}`;
};

const requireToken: CanMatchFn = () => {
  return inject(AppStore).authToken()
    ? true
    : new RedirectCommand(inject(Router).createUrlTree(['/password']), { replaceUrl: true });
};

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: currentWeek },
  { path: 'password', component: PasswordPage },
  { path: ':year/:week', component: WeekPage, canMatch: [requireToken] },
];
