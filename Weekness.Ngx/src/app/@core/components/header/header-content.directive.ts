import { Directive, TemplateRef, effect, inject } from '@angular/core';
import { HeaderContentStore } from './header-content.store';

@Directive({
  selector: '[wxHeaderContent]',
  standalone: true,
})
export class HeaderContentDirective {
  private readonly store = inject(HeaderContentStore);
  readonly template = inject(TemplateRef);

  constructor() {
    effect(
      (onCleanup) => {
        this.store.add(this);
        onCleanup(() => this.store.remove(this));
      },
      { allowSignalWrites: true },
    );
  }
}
