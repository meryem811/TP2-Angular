import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, input, signal } from '@angular/core';
import { FormField, FormRoot, email, form, minLength, required } from '@angular/forms/signals';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { Credentials } from '../../models/auth.model';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';
import { blacklist } from '../../validators/blacklist.validator';

@Component({
  selector: 'app-login',
  imports: [FormRoot, FormField],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  private readonly auth = inject(AuthService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);

  /** Query param ?returnUrl= (renseigné par l'authGuard), lu via withComponentInputBinding(). */
  readonly returnUrl = input<string>();

  /** Erreur renvoyée par l'API (identifiants incorrects, serveur injoignable...). */
  protected readonly loginError = signal<string | null>(null);

  // 1. le signal qui porte la valeur du formulaire
  private readonly credentials = signal<Credentials>({ email: '', password: '' });

  // 2. le FieldTree créé à partir du signal, avec ses validateurs et sa soumission
  protected readonly loginForm = form(
    this.credentials,
    (f) => {
      required(f.email, { message: 'L\'email est obligatoire' });
      email(f.email, { message: 'Veuillez saisir un email valide' });
      blacklist(f.email);
      required(f.password, { message: 'Le mot de passe est obligatoire' });
      minLength(f.password, 4, {
        message: (password) => `Au moins 4 caractères, actuellement ${password.value().length}`,
      });
    },
    {
      submission: {
        action: async (field) => {
          this.loginError.set(null);
          try {
            await firstValueFrom(this.auth.login(field().value()));
            this.toast.success('Bienvenue, vous êtes connecté');
            await this.router.navigateByUrl(this.returnUrl() || '/cv');
          } catch (err) {
            const message =
              err instanceof HttpErrorResponse && err.status === 401
                ? 'Email ou mot de passe incorrect'
                : 'Impossible de contacter le serveur, réessayez plus tard';
            this.loginError.set(message);
            this.toast.error(message);
          }
          return undefined;
        },
      },
    }
  );
}
