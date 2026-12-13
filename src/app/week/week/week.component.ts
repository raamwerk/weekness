import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  ErrorHandler,
  inject,
  input,
  numberAttribute,
  signal,
} from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { NgModel } from '@angular/forms';
import { DateTime } from 'luxon';
import { catchError, combineLatest, EMPTY, filter, firstValueFrom, of, switchMap, tap } from 'rxjs';
import { SpinnerComponent } from '../../@core/components/spinner/spinner.component';
import { Day } from '../../@core/models/day';
import { DayService } from '../../@core/services/day.service';
import { SharedModule } from '../../@core/shared.module';
import { createRange } from '../../@core/util/util';

@Component({
  selector: 'wx-week',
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
  private readonly errorHandler = inject(ErrorHandler);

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
    createRange(7).map(i => this.firstDay().plus({ days: i })),
  );
  protected readonly dayData = toSignal(
    combineLatest([
      toObservable(this.year),
      toObservable(this.week),
      toObservable(this.disabled),
    ]).pipe(
      tap(() => this.isLoading.set(true)),
      switchMap(([year, week, disabled]) =>
        disabled ? of(null) : this.dayService.observeWeek(year, week),
      ),
      tap(() => this.isLoading.set(false)),
      // Report errors and keep the last value, like the removed `rejectErrors` option did
      catchError(error => {
        this.errorHandler.handleError(error);
        return EMPTY;
      }),
    ),
    { initialValue: null },
  );
  protected readonly isLoading = signal(false);
  protected readonly isSaving = signal(false);

  protected async onSubmitContent(day: Day, ngModel: NgModel): Promise<void> {
    if (ngModel.pristine) return;
    if (this.isSaving()) await this.savingIsDone();
    if (ngModel.pristine) return;
    this.saveDay(day, ngModel);
  }

  private savingIsDone(): Promise<unknown> {
    return firstValueFrom(toObservable(this.isSaving).pipe(filter(v => v === false)));
  }

  private async saveDay(day: Day, ngModel: NgModel): Promise<void> {
    this.isSaving.set(true);
    await this.dayService.saveDay(day);
    ngModel.control.markAsPristine();
    ngModel.control.markAsUntouched();
    this.isSaving.set(false);
  }
}
