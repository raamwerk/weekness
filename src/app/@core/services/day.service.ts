import { inject, Injectable } from '@angular/core';
import {
  collection,
  doc,
  Firestore,
  getDocs,
  orderBy,
  query,
  setDoc,
  where,
} from '@angular/fire/firestore';
import { Day, DAY_CONVERTER, dayFromWeekDay } from '../models/day';
import { createRange } from '../util/util';

@Injectable({
  providedIn: 'root',
})
export class DayService {
  private readonly firestore = inject(Firestore);
  private readonly days = collection(this.firestore, 'days').withConverter(DAY_CONVERTER);

  async getWeek(year: number, week: number): Promise<Day[]> {
    const snapshot = await getDocs(
      query(this.days, where('year', '==', year), where('week', '==', week), orderBy('id', 'asc')),
    );
    const days = snapshot.docs.map(doc => doc.data());
    return createRange(7, { start: 1 }).map(
      weekDay => days.find(d => d.weekDay === weekDay) ?? dayFromWeekDay(year, week, weekDay),
    );
  }

  async saveDay(day: Day): Promise<Day> {
    await setDoc(doc(this.days, day.id), day);
    return day;
  }
}
