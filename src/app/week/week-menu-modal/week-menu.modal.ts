import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  computed,
  inject,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { faMoon, faSun } from '@fortawesome/free-solid-svg-icons';
import { NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { DateTime } from 'luxon';
import { ColorModeManager } from '../../@core/helpers/color-mode-manager';
import { AuthService } from '../../@core/services/auth.service';
import { SharedModule } from '../../@core/shared.module';
import { CalendarComponent } from './calendar/calendar.component';

export const WEEK_MENU_MODAL_OPTIONS: NgbModalOptions = {
  fullscreen: true,
};

@Component({
  selector: 'wx-week-menu-modal',
  standalone: true,
  imports: [SharedModule, CalendarComponent],
  templateUrl: './week-menu.modal.html',
  styleUrl: './week-menu.modal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.Emulated,
  providers: [],
  host: {
    class: `modal-content`,
  },
})
export class WeekMenuModal {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly authService = inject(AuthService);
  protected readonly colorModeManager = inject(ColorModeManager);

  private readonly queryParamMap = toSignal(this.route.queryParamMap, { requireSync: true });

  protected readonly icons = { faSun, faMoon };

  readonly year = computed(() =>
    Number(this.queryParamMap().get('calendar')?.split('-')[0] ?? DateTime.now().year),
  );
  readonly month = computed(() =>
    Number(this.queryParamMap().get('calendar')?.split('-')[1] ?? DateTime.now().month),
  );

  protected onClickDay(day: DateTime): void {
    this.router.navigate([day.weekYear, day.weekNumber]);
  }

  protected async onClickSignOut(): Promise<void> {
    await this.authService.signOut();
    this.router.navigate(['/']);
  }

  protected updateQuery(queryParams: { month?: number; year?: number }): void {
    this.router.navigate([], { queryParams, queryParamsHandling: 'merge', replaceUrl: true });
  }
}
