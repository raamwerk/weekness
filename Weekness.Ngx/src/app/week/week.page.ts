import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  numberAttribute,
  signal,
  untracked,
} from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { NgModel } from '@angular/forms';
import { Router } from '@angular/router';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DateTime } from 'luxon';
import { filter, firstValueFrom } from 'rxjs';
import { HeaderContentDirective } from '../@core/components/header/header-content.directive';
import { SpinnerComponent } from '../@core/components/spinner/spinner.component';
import { ModalManager } from '../@core/helpers/modal-manager';
import { Day } from '../@core/models/day';
import { DayService } from '../@core/services/day.service';
import { SharedModule } from '../@core/shared.module';
import { createRange } from '../@core/util/util';
import { WEEK_MENU_MODAL_OPTIONS, WeekMenuModal } from './week-menu-modal/week-menu.modal';

@Component({
  selector: 'wx-week-page',
  standalone: true,
  imports: [SharedModule, SpinnerComponent, HeaderContentDirective],
  templateUrl: './week.page.html',
  styleUrl: './week.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(panleft)': `onNavigate(+1)`,
    '(panright)': `onNavigate(-1)`,
  },
})
export class WeekPage {
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly ngbModal = inject(NgbModal);
  private readonly modalManager = inject(ModalManager);
  private readonly dayService = inject(DayService);

  readonly year = input.required({ transform: numberAttribute });
  readonly week = input.required({ transform: numberAttribute });
  /** @queryParam */ readonly calendar = input<string>();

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

  protected readonly icons = { faChevronLeft, faChevronRight };

  constructor() {
    effect(this.refreshWeek.bind(this), { allowSignalWrites: true });
    effect(this.manageMenuModal.bind(this), { allowSignalWrites: true });
  }

  protected onNavigate(delta: number): void {
    // force blur on active element to make sure changes are saved on pan gesture
    const { activeElement } = this.document;
    if (activeElement instanceof HTMLElement) activeElement.blur();
    const { weekYear, weekNumber } = this.firstDay().plus({ weeks: delta });
    this.router.navigate([weekYear, weekNumber]);
  }

  protected onClickTitle(): void {
    const queryParams = { calendar: DateTime.now().toFormat('yyyy-MM') };
    this.router.navigate([], { queryParams, queryParamsHandling: 'merge' });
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
    this.dayData.set(null);
    this.dayData.set(await firstValueFrom(this.dayService.getWeek(this.year(), this.week())));
  }

  private manageMenuModal(): void {
    const calendarValue = this.calendar();
    untracked(() => {
      if (calendarValue) {
        // const [year, month] = calendarValue.split('-').map(Number);
        /*const ref = */ this.ngbModal.open(WeekMenuModal, WEEK_MENU_MODAL_OPTIONS);
        // const modal = ref.componentInstance as WeekMenuModal;
        // modal.year.set(year);
        // modal.month.set(month);
      } else {
        this.modalManager
          .activeModals()
          .find((ref) => ref.componentInstance?.constructor === WeekMenuModal)
          ?.close();
      }
    });
  }
}
