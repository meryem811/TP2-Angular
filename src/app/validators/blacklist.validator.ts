import { SchemaPath, validate } from '@angular/forms/signals';

/** Emails refusés par le formulaire de login. */
export const BLACKLISTED_EMAILS: readonly string[] = [
  'admin@cvtech.tn',
  'test@test.com',
  'spam@gmail.com',
];

/**
 * Validateur personnalisé Signal Forms : refuse les emails de la liste noire.
 * S'utilise comme les validateurs intégrés : blacklist(form.email).
 */
export function blacklist(
  path: SchemaPath<string>,
  emails: readonly string[] = BLACKLISTED_EMAILS,
  message = 'Cet email est blacklisté'
): void {
  validate(path, ({ value }) =>
    emails.includes(value().trim().toLowerCase()) ? { kind: 'blacklist', message } : null
  );
}
