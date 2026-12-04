import daten from '@/data/bundles.json';
import { stacks, type StackFile } from './stacks';

export type BundleFile = {
  name: string;
  bytes: number;
  kind: 'manifest' | 'readme' | 'script';
};

type Eintrag = {
  files: { name: string; bytes: number }[];
  zip: { name: string; bytes: number } | null;
  sources: StackFile[];
};

const bundesDaten = daten as unknown as Record<string, Eintrag>;

const KIND: Record<string, BundleFile['kind']> = {
  'dream.yaml': 'manifest',
  'README.md': 'readme',
};

export function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1).replace('.', ',')} MB`;
}

export function bundleFiles(slug: string): BundleFile[] {
  const eintrag = bundesDaten[slug];
  if (!eintrag) return [];
  return eintrag.files
    .map((datei) => ({
      name: datei.name,
      bytes: datei.bytes,
      kind: KIND[datei.name] ?? (datei.name.endsWith('.sh') ? 'script' : 'readme'),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function bundleZip(slug: string): { name: string; bytes: number } | null {
  return bundesDaten[slug]?.zip ?? null;
}

export type BundleUebersicht = {
  name: string;
  titel: string;
  titelEn: string;
  files: BundleFile[];
  zip: { name: string; bytes: number } | null;
  bytes: number;
};

// Nur die Angaben, die die Übersichtsseite im Browser braucht – nicht der
// komplette Stack, damit die Seite klein bleibt.
export function bundles(): BundleUebersicht[] {
  return stacks
    .map((stack) => {
      const files = bundleFiles(stack.name);
      const zip = bundleZip(stack.name);
      return {
        name: stack.name,
        titel: stack.titel,
        titelEn: stack.en.titel,
        files,
        zip,
        bytes: files.reduce((sum, f) => sum + f.bytes, 0),
      };
    })
    .filter((bundle) => bundle.files.length > 0);
}

export function bundleSources(slug: string): StackFile[] {
  return bundesDaten[slug]?.sources ?? [];
}

export const fileLabel: Record<string, { de: string; en: string }> = {
  'dream.yaml': { de: 'Manifest', en: 'Manifest' },
  'README.md': { de: 'Anleitung und Voraussetzungen', en: 'Instructions and prerequisites' },
  'start.sh': { de: 'Startskript für Mac/Linux', en: 'Start script for Mac/Linux' },
  'start.ps1': { de: 'Startskript für Windows', en: 'Start script for Windows' },
  'docker-compose.yml': { de: 'Docker-Konfiguration', en: 'Docker configuration' },
};
