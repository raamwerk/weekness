import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  numberAttribute,
  signal,
} from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { NgModel } from '@angular/forms';
import { DateTime } from 'luxon';
import { filter, firstValueFrom } from 'rxjs';
import { SpinnerComponent } from '../../@core/components/spinner/spinner.component';
import { Day } from '../../@core/models/day';
import { DayService } from '../../@core/services/day.service';
import { SharedModule } from '../../@core/shared.module';
import { createRange } from '../../@core/util/util';

@Component({
  selector: 'wx-week',
  standalone: true,
  imports: [SharedModule, SpinnerComponent],
  templateUrl: './week.component.html',
  styleUrl: './week.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: `list-group list-group-flush`,
  },
})
export class WeekComponent {
  private readonly dayService = inject(DayService);

  readonly year = input.required({ transform: numberAttribute });
  readonly week = input.required({ transform: numberAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });

  protected readonly firstDay = computed(() =>
    DateTime.fromObject({
      weekYear: this.year(),
      weekNumber: this.week(),
    }),
  );

  protected readonly today = signal(DateTime.now().startOf('day'));
  protected readonly days = computed(() =>
    createRange(7).map((i) => this.firstDay().plus({ days: i })),
  );
  protected readonly dayData = signal<Day[] | null>(null);
  protected readonly isSaving = signal(false);

  constructor() {
    effect(this.refreshWeek.bind(this), { allowSignalWrites: true });
  }

  protected async onSubmitContent(day: Day, ngModel: NgModel): Promise<void> {
    if (ngModel.pristine) return;
    if (this.isSaving()) await this.untilSavingIsDone();
    if (ngModel.pristine) return;
    this.saveDay(day, ngModel);
  }

  private untilSavingIsDone(): Promise<unknown> {
    return firstValueFrom(toObservable(this.isSaving).pipe(filter((v) => v === false)));
  }

  private async saveDay(day: Day, ngModel: NgModel): Promise<void> {
    this.isSaving.set(true);
    const obs = this.dayService.saveDay(day);
    await firstValueFrom(obs);
    ngModel.control.markAsPristine();
    ngModel.control.markAsUntouched();
    this.isSaving.set(false);
  }

  private async refreshWeek(): Promise<void> {
    const year = this.year();
    const week = this.week();
    const disabled = this.disabled();
    this.dayData.set(null);
    if (!disabled) {
      this.dayData.set(await firstValueFrom(this.dayService.getWeek(year, week)));
    }
  }
}
