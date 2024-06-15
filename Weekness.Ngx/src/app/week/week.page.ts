import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SharedModule } from '../@core/shared.module';

@Component({
  selector: 'wx-week-page',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './week.page.html',
  styleUrl: './week.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WeekPage { }
