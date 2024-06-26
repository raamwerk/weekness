import { Injectable, signal } from '@angular/core';
import { HeaderContentDirective } from './header-content.directive';

@Injectable({
  providedIn: 'root',
})
export class HeaderContentStore {
  readonly directives = signal<HeaderContentDirective[]>([]);

  add(directive: HeaderContentDirective): void {
    this.directives.update((dirs) => [...dirs, directive]);
  }

  remove(directive: HeaderContentDirective): void {
    this.directives.update((dirs) => dirs.filter((d) => d !== directive));
  }
}
