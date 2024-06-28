import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './@core/components/header/header.component';
import { APP_ANIMATIONS } from './app.animations';

@Component({
  selector: 'wx-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  animations: APP_ANIMATIONS,
})
export class AppComponent {
  getRouteValue(outlet: RouterOutlet): string {
    if (!outlet.isActivated) return '0';
    const [year, month] = outlet.activatedRoute.snapshot.url.map(Number);
    return String(year * 100 + month);
  }
}
