import data from '@/data/bibliotheken.json';

export type Bibliothek = {
  name: string;
  titel: string;
  kurzbeschreibung: string;
  en: { titel: string; kurzbeschreibung: string };
  kategorie: string;
  sprache: string;
  lizenz: string;
  repo: string;
  docs: string;
  download: string;
  install: string;
};

export const bibliotheken: Bibliothek[] = data;
export const bibliothekKategorien = ['Laufzeit', 'Training', 'Anwendungen', 'Medien'];
