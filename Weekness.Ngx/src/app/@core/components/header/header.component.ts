import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SharedModule } from '../../shared.module';
import { HeaderContentStore } from './header-content.store';

@Component({
  selector: 'wx-header,header[wxHeader]',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {

  protected readonly store = inject(HeaderContentStore);

}
