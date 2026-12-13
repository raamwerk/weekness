import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { faRightToBracket } from '@fortawesome/free-solid-svg-icons';
import { SpinnerButtonComponent } from '../@core/components/spinner-button/spinner-button.component';
import { AuthService } from '../@core/services/auth.service';
import { SharedModule } from '../@core/shared.module';

@Component({
  selector: 'wx-sign-in-page',
  standalone: true,
  imports: [SharedModule, SpinnerButtonComponent],
  templateUrl: './sign-in.page.html',
  styleUrl: './sign-in.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignInPage {
  private readonly router = inject(Router);
  private readonly authService = inject(AuthService);

  protected readonly email = signal('');
  protected readonly password = signal('');
  protected readonly error = signal<'invalid' | 'error' | null>(null);
  protected readonly loading = signal(false);

  protected readonly icons = { faRightToBracket };

  async onSubmit(): Promise<void> {
    this.loading.set(true);
    try {
      const result = await this.authService.signInWithEmailAndPassword(
        this.email(),
        this.password(),
      );
      if (result === 'success') {
        this.error.set(null);
        await this.router.navigate(['/'], { replaceUrl: true });
      } else {
        this.error.set(result);
      }
    } finally {
      this.loading.set(false);
    }
  }
}
