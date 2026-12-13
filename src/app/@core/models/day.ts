import { FirestoreDataConverter } from '@angular/fire/firestore';
import { DateTime, WeekdayNumbers } from 'luxon';

export interface Day {
  id: string;
  year: number;
  week: number;
  weekDay: number;
  content: string;
}

export const DAY_CONVERTER: FirestoreDataConverter<Day, Day> = {
  toFirestore: data => data as Day,
  fromFirestore: (snapshot, options) => {
    const data = snapshot.data(options);
    return data as Day;
  },
};

export function dayFromWeekDay(year: number, week: number, weekDay: number): Day {
  const dt = DateTime.fromObject({
    weekYear: year,
    weekNumber: week,
    weekday: weekDay as WeekdayNumbers,
  });
  return {
    id: dt.toFormat('yyyy-MM-dd'),
    year: year,
    week: week,
    weekDay: weekDay,
    content: '',
  };
}
