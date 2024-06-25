import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { faRightToBracket } from '@fortawesome/free-solid-svg-icons';
import { firstValueFrom } from 'rxjs';
import { SpinnerComponent } from '../@core/components/spinner/spinner.component';
import { AuthService } from '../@core/services/auth.service';
import { SharedModule } from '../@core/shared.module';
import { AppStore } from '../app.store';

@Component({
  selector: 'wx-password-page',
  standalone: true,
  imports: [SharedModule, SpinnerComponent],
  templateUrl: './password.page.html',
  styleUrl: './password.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PasswordPage {

  private readonly router = inject(Router);
  private readonly app = inject(AppStore);
  private readonly authService = inject(AuthService);

  protected readonly password = signal('');
  protected readonly icons = { faRightToBracket };

  async onSubmit(): Promise<void> {
    const obs = this.authService.signIn(this.password());
    try {
      const { token } = await firstValueFrom(obs);
      this.app.authToken.set(token);
      this.router.navigate(['/']);
    } catch (err) {
      console.error(err);
      window.alert('Fout');
    }
  }

}
