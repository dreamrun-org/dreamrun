import de from '@/locales/de.json';
import en from '@/locales/en.json';

export type Lang = 'de' | 'en';

const dictionaries = { de, en } as const;

type Json = string | number | boolean | Json[] | { [key: string]: Json };

// Platzhalter wie {gb} werden mit den übergebenen Werten ersetzt, damit die
// Texte vollständig in den Sprachdateien stehen.
export function lookup(lang: Lang, key: string, vars?: Record<string, string | number>): string {
  let node: Json | undefined = dictionaries[lang];
  for (const part of key.split('.')) {
    if (node && typeof node === 'object' && !Array.isArray(node)) node = (node as { [k: string]: Json })[part];
    else return key;
  }
  if (typeof node !== 'string') return key;
  if (!vars) return node;
  return node.replace(/\{(\w+)\}/g, (treffer, name: string) => (name in vars ? String(vars[name]) : treffer));
}

// Für Server-Komponenten: liefert beide Sprachen, die Auswahl passiert im
// Browser über <Translation>.
export function tr(key: string, vars?: Record<string, string | number>): { de: string; en: string } {
  return { de: lookup('de', key, vars), en: lookup('en', key, vars) };
}
