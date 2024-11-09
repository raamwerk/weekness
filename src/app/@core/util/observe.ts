import {
  DocumentData,
  DocumentReference,
  DocumentSnapshot,
  onSnapshot,
  Query,
  QuerySnapshot,
  SnapshotListenOptions,
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';

export function observeDocument<AppModelType, DbModelType extends DocumentData>(
  reference: DocumentReference<AppModelType, DbModelType>,
  options?: SnapshotListenOptions,
): Observable<DocumentSnapshot<AppModelType, DbModelType>> {
  return new Observable(subscriber =>
    subscriber.add(
      options ? onSnapshot(reference, options, subscriber) : onSnapshot(reference, subscriber),
    ),
  );
}

export function observeQuery<AppModelType, DbModelType extends DocumentData>(
  query: Query<AppModelType, DbModelType>,
  options?: SnapshotListenOptions,
): Observable<QuerySnapshot<AppModelType, DbModelType>> {
  return new Observable(subscriber =>
    subscriber.add(
      options ? onSnapshot(query, options, subscriber) : onSnapshot(query, subscriber),
    ),
  );
}
