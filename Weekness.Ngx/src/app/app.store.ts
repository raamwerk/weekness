import { Injectable, effect, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AppStore {
  readonly authToken = signal(window.localStorage.getItem('wx:authToken') ?? '');

  constructor() {
    effect(() => window.localStorage.setItem('wx:authToken', this.authToken()));
  }
}
