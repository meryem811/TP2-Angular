/** Point d'entrée unique pour les urls de l'API CvTech (swagger : https://apilb.tridevs.net/explorer/). */
const API_BASE = 'https://apilb.tridevs.net/api';

export const API = {
  base: API_BASE,
  personnes: `${API_BASE}/personnes/`,
  login: `${API_BASE}/Users/login`,
} as const;

/** Clés utilisées dans le localStorage. */
export const STORAGE_KEYS = {
  token: 'token',
  email: 'email',
} as const;
