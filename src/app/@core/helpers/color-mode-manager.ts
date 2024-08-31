import { effect, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ColorModeManager {
  private get prefersDarkMode(): boolean {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  private get defaultMode(): string {
    return this.prefersDarkMode ? 'dark' : 'light';
  }

  private get storedMode(): string | null {
    return window.localStorage.getItem('data-bs-theme');
  }

  readonly mode = signal(this.storedMode ?? this.defaultMode);

  constructor() {
    effect(() => {
      document.body.setAttribute('data-bs-theme', this.mode());
      window.localStorage.setItem('data-bs-theme', this.mode());
    });
  }

  toggle(): void {
    this.mode.update(current => (current === 'dark' ? 'light' : 'dark'));
  }
}
