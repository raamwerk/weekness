import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { faRightToBracket } from '@fortawesome/free-solid-svg-icons';
import { SpinnerComponent } from '../@core/components/spinner/spinner.component';
import { AuthService } from '../@core/services/auth.service';
import { SharedModule } from '../@core/shared.module';

@Component({
  selector: 'wx-sign-in-page',
  standalone: true,
  imports: [SharedModule, SpinnerComponent],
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

  protected readonly icons = { faRightToBracket };

  async onSubmit(): Promise<void> {
    const result = await this.authService.signInWithEmailAndPassword(this.email(), this.password());
    if (result === 'success') {
      this.error.set(null);
      this.router.navigate(['/'], { replaceUrl: true });
    } else {
      this.error.set(result);
    }
  }
}
