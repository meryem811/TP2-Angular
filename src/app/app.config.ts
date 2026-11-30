import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideSignalFormsConfig } from '@angular/forms/signals';

import { routes } from './app.routes';
import { authInterceptor } from './interceptors/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // withComponentInputBinding : les paramètres de route arrivent dans les input() des composants
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withInterceptors([authInterceptor])),
    // Classes CSS automatiques pour tous les [formField] : bordure rouge Bootstrap (is-invalid)
    // sur un champ invalide, uniquement s'il a été touché ou modifié.
    provideSignalFormsConfig({
      classes: {
        'is-invalid': ({ state }) => state().invalid() && (state().touched() || state().dirty()),
      },
    }),
  ],
};
