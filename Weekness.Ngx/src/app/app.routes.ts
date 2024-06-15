import { RedirectFunction, Routes } from '@angular/router';
import { DateTime } from 'luxon';
import { WeekPage } from './week/week.page';

const currentWeek: RedirectFunction = () => {
  const { year, weekNumber: week } = DateTime.now();
  return `${year}/${week}`;
};

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: currentWeek },
  { path: ':year/:week', component: WeekPage },
];
