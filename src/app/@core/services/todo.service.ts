import { inject, Injectable } from '@angular/core';
import { TODOS_COLLECTION } from '../collections';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private readonly todos = inject(TODOS_COLLECTION);

  getTodos() {
    // getDocs();
  }
}
