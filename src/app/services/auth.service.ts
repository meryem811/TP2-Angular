import { HttpClient } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { API, STORAGE_KEYS } from '../config/api.config';
import { Credentials, LoginResponse } from '../models/auth.model';

@Service()
export class AuthService {
  private readonly http = inject(HttpClient);

  // L'état d'authentification est initialisé à partir du localStorage
  // pour survivre à un rechargement de la page.
  readonly #token = signal<string | null>(localStorage.getItem(STORAGE_KEYS.token));
  readonly #email = signal<string | null>(localStorage.getItem(STORAGE_KEYS.email));

  readonly token = this.#token.asReadonly();
  readonly email = this.#email.asReadonly();
  readonly isAuthenticated = computed(() => !!this.#token());

  /** POST /Users/login puis stockage du token dans le localStorage. */
  login(credentials: Credentials): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(API.login, credentials).pipe(
      tap((response) => {
        localStorage.setItem(STORAGE_KEYS.token, response.id);
        localStorage.setItem(STORAGE_KEYS.email, credentials.email);
        this.#token.set(response.id);
        this.#email.set(credentials.email);
      })
    );
  }

  logout(): void {
    localStorage.removeItem(STORAGE_KEYS.token);
    localStorage.removeItem(STORAGE_KEYS.email);
    this.#token.set(null);
    this.#email.set(null);
  }
}
