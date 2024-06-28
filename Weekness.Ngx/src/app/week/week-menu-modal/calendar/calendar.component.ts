import {
  ChangeDetectionStrategy,
  Component,
  computed,
  model,
  output,
  signal,
  untracked,
} from '@angular/core';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { DateTime } from 'luxon';
import { SharedModule } from '../../../@core/shared.module';
import { createRange } from '../../../@core/util/util';

@Component({
  selector: 'wx-calendar',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './calendar.component.html',
  styleUrl: './calendar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CalendarComponent {
  readonly year = model(DateTime.now().year);
  readonly month = model(DateTime.now().month as number);

  readonly clickDay = output<DateTime>();

  protected readonly dayHeaders = signal(
    createRange(7).map((i) => DateTime.now().startOf('week').plus({ days: i })),
  );

  protected readonly today = signal(DateTime.now().startOf('day'));
  protected readonly firstDay = computed(() =>
    DateTime.fromObject({ year: this.year(), month: this.month() }),
  );
  protected readonly lastDay = computed(() => this.firstDay().endOf('month').startOf('day'));
  protected readonly weeks = computed(() => {
    const weekMap: Record<number, DateTime[]> = {};
    let day = this.firstDay().startOf('week');
    return untracked(() => {
      while (
        day.month === this.month() ||
        !Object.keys(weekMap).length ||
        Object.keys(weekMap).includes(String(day.weekNumber))
      ) {
        (weekMap[day.weekNumber] ??= []).push(day);
        day = day.plus({ days: 1 });
      }
      return Object.values(weekMap);
    });
  });

  protected readonly icons = { faChevronLeft, faChevronRight };

  onNavigate(delta: number): void {
    const dt = DateTime.fromObject({ year: this.year(), month: this.month() }).plus({
      months: delta,
    });
    this.year.set(dt.year);
    this.month.set(dt.month);
  }
}
