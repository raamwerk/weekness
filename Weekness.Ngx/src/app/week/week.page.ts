import { ChangeDetectionStrategy, Component, computed, inject, input, numberAttribute } from '@angular/core';
import { Router } from '@angular/router';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { DateTime } from 'luxon';
import { SharedModule } from '../@core/shared.module';
import { createRange } from '../@core/util/util';

@Component({
  selector: 'wx-week-page',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './week.page.html',
  styleUrl: './week.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WeekPage {

  private readonly router = inject(Router);

  readonly year = input.required({ transform: numberAttribute });
  readonly week = input.required({ transform: numberAttribute });

  protected readonly firstDay = computed(() => DateTime.fromObject({
    weekYear: this.year(),
    weekNumber: this.week(),
  }));

  protected readonly days = computed(() => createRange(7)
    .map(i => this.firstDay().plus({ days: i })));

  protected readonly icons = { faChevronLeft, faChevronRight };

  protected onClickNavigate(delta: number): void {
    const { weekYear, weekNumber } = this.firstDay().plus({ weeks: delta });
    this.router.navigate([weekYear, weekNumber]);
  }

}
