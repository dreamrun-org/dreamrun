import type { Lang } from './i18n';

// Zahlen und Einheiten je Sprache: DE "4,26 GB", EN "4.26 GB".
export function formatNumber(value: number, lang: Lang, digits = 2) {
  const text = value.toFixed(digits).replace(/\.0+$/, '').replace(/(\.\d*?)0+$/, '$1');
  return lang === 'de' ? text.replace('.', ',') : text;
}

export function formatGb(value: number, lang: Lang) {
  return `${formatNumber(value, lang)} GB`;
}

export function ramMinimum(gb: number, lang: Lang) {
  return lang === 'de' ? `Mindestens ${gb} GB RAM` : `At least ${gb} GB RAM`;
}

export function vramMinimum(gb: number, lang: Lang) {
  return lang === 'de' ? `Mindestens ${gb} GB VRAM` : `At least ${gb} GB VRAM`;
}

export function formatDate(iso: string, lang: Lang) {
  const [year, month, day] = iso.split('-');
  if (!year || !month || !day) return iso;
  return lang === 'de' ? `${day}.${month}.${year}` : `${year}-${month}-${day}`;
}

// Lizenzangaben aus den Daten tragen teils deutsche Zusätze.
export function licenseLabel(lizenz: string) {
  return { de: lizenz, en: lizenz.replace('(Basis-Modell)', '(base model)') };
}

export function shortHash(hash: string | null | undefined, length = 12) {
  return hash ? hash.slice(0, length) : '–';
}

// Bestehende Helfer für Profil-Uploads.
export function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1).replace('.', ',')} MB`;
}

export function datum(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString('de-DE');
}
