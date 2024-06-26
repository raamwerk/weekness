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

  getState(outlet: RouterOutlet): string {
    return outlet.isActivated ? outlet.activatedRoute.snapshot.url.join('') : '';
  }

}
