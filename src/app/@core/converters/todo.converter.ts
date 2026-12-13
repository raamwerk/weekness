import { computed, inject, Injectable } from '@angular/core';
import {
  FirestoreDataConverter,
  QueryDocumentSnapshot,
  SnapshotOptions,
  Timestamp,
} from '@angular/fire/firestore';
import { DateTime } from 'luxon';
import { Todo, TodoInDb } from '../models/todo';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root',
})
export class TodoConverter implements FirestoreDataConverter<Todo, TodoInDb> {
  private readonly authService = inject(AuthService);
  private readonly username = computed(() => this.authService.user()?.email ?? 'unknown');

  toFirestore(todo: Todo): TodoInDb {
    const todoInDb: TodoInDb = {
      id: todo.id,
      name: todo.name,
      description: todo.description,
      categories: todo.categories,
      addedOn: todo.addedOn ? Timestamp.fromMillis(todo.addedOn.toMillis()) : Timestamp.now(),
      addedBy: todo.addedBy ?? this.username(),
      modifiedOn: Timestamp.now(),
      modifiedBy: this.username(),
    };
    if (todo.completedOn) todoInDb.completedOn = Timestamp.fromMillis(todo.completedOn.toMillis());
    if (todo.completedBy) todoInDb.completedBy = todo.completedBy;
    return todoInDb;
  }

  fromFirestore(snapshot: QueryDocumentSnapshot<TodoInDb>, options?: SnapshotOptions): Todo {
    const todoInDb = snapshot.data(options);
    const todo: Todo = {
      id: todoInDb.id,
      name: todoInDb.name,
      description: todoInDb.description,
      categories: todoInDb.categories,
      addedOn: DateTime.fromMillis(todoInDb.addedOn.toMillis()),
      addedBy: todoInDb.addedBy,
      modifiedOn: DateTime.fromMillis(todoInDb.modifiedOn.toMillis()),
      modifiedBy: todoInDb.modifiedBy,
    };
    if (todoInDb.completedOn)
      todo.completedOn = DateTime.fromMillis(todoInDb.completedOn.toMillis());
    if (todoInDb.completedBy) todo.completedBy = todoInDb.completedBy;
    return todo;
  }
}
