import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Day } from '../models/day';

@Injectable({
  providedIn: 'root',
})
export class DayService {

  private readonly http = inject(HttpClient);

  getWeek(year: number, week: number): Observable<Day[]> {
    return this.http.get<Day[]>(`api/years/${year}/weeks/${week}`);
  }

  saveDay(day: Day): Observable<Day> {
    const { year, week, weekDay } = day;
    return this.http.put<Day>(`api/years/${year}/weeks/${week}/days/${weekDay}`, day);
  }

}
