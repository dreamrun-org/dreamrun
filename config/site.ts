// Eine Stelle für Marke, GitHub-Organisation und Domain. Alles andere leitet
// daraus ab, damit ein Wechsel nur hier passiert.
export const SITE_NAME = 'Dreamrun';
export const GITHUB_ORG = 'dreamrun-org';
export const DOMAIN = 'dreamrun.org';

// Konten, Profile und Uploads sind vorbereitet, aber vor dem Livegang aus.
// Auf true setzen, sobald Anmeldung und Uploads freigeschaltet werden sollen.
export const FEATURE_ACCOUNTS = false;

// Repository, in dem Issues (z. B. "Läuft bei mir") landen.
export const GITHUB_REPO = `${GITHUB_ORG}/${SITE_NAME.toLowerCase()}`;
export const GITHUB_URL = `https://github.com/${GITHUB_REPO}`;

// Breadcrumb-Marke: ":dreamrun".
export const BRAND_PATH = `:${SITE_NAME.toLowerCase()}`;
