import { Routes } from '@angular/router';
import { DateTime } from 'luxon';
import { requireUserState } from './@core/guards/require-user-state.guard';
import { $with } from './@core/util/util';
import { SignInPage } from './sign-in/sign-in.page';
import { WeekPage } from './week/week.page';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: () =>
      $with(DateTime.now(), ({ weekYear, weekNumber }) => `${weekYear}/${weekNumber}`),
  },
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
