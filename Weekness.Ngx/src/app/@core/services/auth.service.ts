import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly http = inject(HttpClient);

  signIn(password: string): Observable<{ token: string; }> {
    return this.http.post<{ token: string; }>(`api/auth`, { password });
  }
}
