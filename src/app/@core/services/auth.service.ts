import { effect, inject, Injectable, signal } from '@angular/core';
import { FirebaseError } from '@angular/fire/app';
import { Auth, signInWithEmailAndPassword, User } from '@angular/fire/auth';
import { FirebaseAuthErrorCode } from '../util/firebase-auth-error-code';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  readonly auth = inject(Auth);

  readonly #user = signal<User | null>(this.auth.currentUser);
  readonly user = this.#user.asReadonly();

  constructor() {
    effect(onCleanup => {
      const unsubscribe = this.auth.onAuthStateChanged(user => this.#user.set(user));
      onCleanup(() => unsubscribe());
    });
  }

  async signInWithEmailAndPassword(
    email: string,
    password: string,
  ): Promise<'success' | 'invalid' | 'error'> {
    try {
      await signInWithEmailAndPassword(this.auth, email, password);
      return 'success';
    } catch (err) {
      if (
        err instanceof FirebaseError &&
        err.code === FirebaseAuthErrorCode.INVALID_LOGIN_CREDENTIALS
      ) {
        return 'invalid';
      }
      console.error(err);
      return 'error';
    }
  }

  signOut(): Promise<void> {
    return this.auth.signOut();
  }
}
