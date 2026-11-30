/** Données envoyées à POST /Users/login */
export interface Credentials {
  email: string;
  password: string;
}

/** Réponse de LoopBack : `id` est le token d'accès. */
export interface LoginResponse {
  id: string;
  ttl: number;
  created: string;
  userId: number;
}
