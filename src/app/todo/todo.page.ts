import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { faSquare, faSquareCheck } from '@fortawesome/free-regular-svg-icons';
import { SharedModule } from '../@core/shared.module';

@Component({
  selector: 'wx-todo-page',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './todo.page.html',
  styleUrl: './todo.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.Emulated,
  providers: [],
})
export class TodoPage {
  protected readonly icons = { faSquare, faSquareCheck };
}
