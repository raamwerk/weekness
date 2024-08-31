import { booleanAttribute, Component, input } from '@angular/core';

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'button[wxSpinner]',
  standalone: true,
  templateUrl: './spinner-button.component.html',
  styleUrl: './spinner-button.component.scss',
  host: {
    '[disabled]': `wxSpinner() || disabled()`,
  },
})
export class SpinnerButtonComponent {
  readonly wxSpinner = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
}
