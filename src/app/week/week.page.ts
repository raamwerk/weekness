import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  numberAttribute,
  OnDestroy,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DateTime } from 'luxon';
import { HeaderContentDirective } from '../@core/components/header/header-content.directive';
import { KeenSliderComponent } from '../@core/components/keen-slider/keen-slider.component';
import { SpinnerComponent } from '../@core/components/spinner/spinner.component';
import { ModalManager } from '../@core/helpers/modal-manager';
import { SharedModule } from '../@core/shared.module';
import { WEEK_MENU_MODAL_OPTIONS, WeekMenuModal } from './week-menu-modal/week-menu.modal';
import { WeekComponent } from './week/week.component';

@Component({
  selector: 'wx-week-page',
  standalone: true,
  imports: [
    SharedModule,
    SpinnerComponent,
    HeaderContentDirective,
    WeekComponent,
    KeenSliderComponent,
  ],
  templateUrl: './week.page.html',
  styleUrl: './week.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WeekPage implements OnDestroy {
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly ngbModal = inject(NgbModal);
  private readonly modalManager = inject(ModalManager);

  /** @routeParam */ readonly year = input.required({ transform: numberAttribute });
  /** @routeParam */ readonly week = input.required({ transform: numberAttribute });
  /** @queryParam */ readonly calendar = input<string>();

  protected readonly keenSlider = viewChild.required(KeenSliderComponent);
  protected readonly activeSlide = signal(1);

  private readonly currentWeek = computed(() => {
    return DateTime.fromObject({
      weekYear: this.year(),
      weekNumber: this.week(),
    });
  });

  protected readonly weeks = computed(() => [
    this.currentWeek().minus({ weeks: 1 }),
    this.currentWeek(),
    this.currentWeek().plus({ weeks: 1 }),
  ]);

  protected readonly icons = { faChevronLeft, faChevronRight };

  constructor() {
    effect(this.manageMenuModal.bind(this), { allowSignalWrites: true });
  }

  ngOnDestroy(): void {
    this.closeMenuModal();
  }

  protected onNavigate(delta: number): void {
    // force blur on active element to make sure changes are saved on every navigation
    const { activeElement } = this.document;
    if (activeElement instanceof HTMLElement) activeElement.blur();
    const current = this.keenSlider().instance.track.details.rel;
    this.keenSlider().instance.moveToIdx(current + delta);
  }

  protected async onSlideChanged(): Promise<void> {
    window.setTimeout(() => {
      this.activeSlide.set(this.keenSlider().instance.track.details.rel);
    });
  }

  protected async onSlideAnimationEnded(): Promise<void> {
    const { weekYear, weekNumber } = this.weeks()[this.keenSlider().instance.track.details.rel];
    this.keenSlider().instance.track.init(1);
    window.setTimeout(() => {
      this.router.navigate([weekYear, weekNumber], { replaceUrl: true });
    });
  }

  protected onClickTitle(): void {
    const queryParams = { calendar: DateTime.now().toFormat('yyyy-MM') };
    this.router.navigate([], { queryParams, queryParamsHandling: 'merge' });
  }

  private closeMenuModal(): void {
    this.modalManager
      .activeModals()
      .find(ref => ref.componentInstance instanceof WeekMenuModal)
      ?.close();
  }

  private manageMenuModal(): void {
    const calendarValue = this.calendar();
    untracked(() => {
      if (calendarValue) {
        this.ngbModal.open(WeekMenuModal, WEEK_MENU_MODAL_OPTIONS);
      } else {
        this.closeMenuModal();
      }
    });
  }
}
