import { DOMAIN, GITHUB_URL } from '@/config/site';

// Zentrale Adressen. Für lokale Vorschauen lässt sich die Adresse über
// NEXT_PUBLIC_SITE_URL überschreiben.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? `https://${DOMAIN}`).replace(/\/+$/, '');

export const SUBMIT_REPO = (process.env.NEXT_PUBLIC_SUBMIT_REPO ?? GITHUB_URL).replace(/\/+$/, '');
