import { Timestamp } from '@angular/fire/firestore';
import { DateTime } from 'luxon';
import { createId } from '../util/create-id';

export interface Todo {
  id: string;
  name: string;
  description?: string;
  categories?: string[];
  addedOn?: DateTime;
  addedBy?: string;
  modifiedOn?: DateTime;
  modifiedBy?: string;
  completedOn?: DateTime;
  completedBy?: string;
}

export interface TodoInDb {
  id: string;
  name: string;
  description?: string;
  categories?: string[];
  addedOn: Timestamp;
  addedBy: string;
  modifiedOn: Timestamp;
  modifiedBy: string;
  completedOn?: Timestamp;
  completedBy?: string;
}

export function createTodo(): Todo {
  return { id: createId(), name: '' };
}
