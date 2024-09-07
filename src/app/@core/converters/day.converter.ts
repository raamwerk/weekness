import { Injectable } from '@angular/core';
import {
  FirestoreDataConverter,
  QueryDocumentSnapshot,
  SnapshotOptions,
} from '@angular/fire/firestore';
import { Day } from '../models/day';

@Injectable({
  providedIn: 'root',
})
export class DayConverter implements FirestoreDataConverter<Day, Day> {
  toFirestore(day: Day): Day {
    return day;
  }

  fromFirestore(snapshot: QueryDocumentSnapshot<Day>, options?: SnapshotOptions): Day {
    const day = snapshot.data(options);
    return day as Day;
  }
}
