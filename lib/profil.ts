export const HANDLE_MUSTER = /^[a-z0-9][a-z0-9_-]{2,23}$/;

export const RESERVIERT = new Set([
  'api', 'auth', 'profil', 'profile', 'admin', 'login', 'logout', 'signin', 'signout',
  'neu', 'new', 'dream', 'support', 'hilfe', 'help', 'downloads', 'stacks',
]);

export function normalisiereHandle(wert: unknown) {
  return typeof wert === 'string' ? wert.trim().toLowerCase().replace(/^@/, '') : '';
}

export function saeubere(wert: unknown, max: number) {
  return typeof wert === 'string' ? wert.trim().slice(0, max) : '';
}

export function istWebAdresse(wert: string) {
  return /^https:\/\/[^\s]+$/i.test(wert);
}

export function dateiEndung(name: string) {
  const teil = name.split('.').pop();
  return teil ? teil.toLowerCase() : '';
}
