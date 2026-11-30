import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { API } from '../config/api.config';
import { AuthService } from '../services/auth.service';

/**
 * Intercepteur fonctionnel : centralise l'ajout du token.
 * La requête est immutable : on la clone en lui ajoutant le header Authorization.
 * Le token n'est envoyé qu'à notre API, jamais à un domaine tiers.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).token();

  if (token && req.url.startsWith(API.base)) {
    const cloneReq = req.clone({ setHeaders: { Authorization: token } });
    return next(cloneReq);
  }
  return next(req);
};
