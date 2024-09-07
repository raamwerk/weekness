import { inject, Injectable } from '@angular/core';
import {
  doc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  Query,
  setDoc,
  where,
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { DAYS_COLLECTION } from '../collections';
import { Day, dayFromWeekDay } from '../models/day';
import { createRange } from '../util/util';

@Injectable({
  providedIn: 'root',
})
export class DayService {
  private readonly days = inject(DAYS_COLLECTION);

  async getWeek(year: number, week: number): Promise<Day[]> {
    const snapshot = await getDocs(this.queryWeek(year, week));
    const days = snapshot.docs.map(doc => doc.data());
    return this.toFullWeek(days, year, week);
  }

  observeWeek(year: number, week: number): Observable<Day[]> {
    return new Observable<Day[]>(subscriber => {
      const q = this.queryWeek(year, week);
      subscriber.add(
        onSnapshot(q, {
          next: snapshot => {
            const days = snapshot.docs.map(doc => doc.data());
            const fullWeek = this.toFullWeek(days, year, week);
            subscriber.next(fullWeek);
          },
          error: err => subscriber.error(err),
        }),
      );
    });
  }

  async saveDay(day: Day): Promise<Day> {
    await setDoc(doc(this.days, day.id), day);
    return day;
  }

  private queryWeek(year: number, week: number): Query<Day> {
    return query(
      this.days,
      where('year', '==', year),
      where('week', '==', week),
      orderBy('id', 'asc'),
    );
  }

  private toFullWeek(days: Day[], year: number, week: number): Day[] {
    return createRange(7, { start: 1 }).map(
      weekDay => days.find(d => d.weekDay === weekDay) ?? dayFromWeekDay(year, week, weekDay),
    );
  }
}
