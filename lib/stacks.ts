import data from '@/data/stacks.json';

export type StackFile = { pfad: string; sprache: string; code: string };

export type CheckStatus = 'passed' | 'warning' | 'failed' | 'unavailable';
// evidence ist Pflicht für "passed": eine URL oder ein Rohwert, der das
// Ergebnis belegt.
export type VerificationCheck = {
  id: string;
  status: CheckStatus;
  detail: string;
  evidence?: string | null;
  evidenceNote?: string | null;
  checkedAt: string;
};
export type Verifikation = 'geprueft' | 'teilweise' | 'risiko' | 'nicht-geprueft';
export type Gewerblich = 'ja' | 'ja-mit-auflagen' | 'nein' | 'pruefen';

export type StackFacts = {
  repo: string; revision: string; datei: string; groesseGb: number; lizenz: string;
  gated: boolean; parameterB: number | null; quantisierung: string | null;
  format: string | null; engine: string | null; codeLizenz: string | null;
  startfaehig: boolean; minSpeicherGb: number; empfohlenGb: number; minVramGb: number; geprueftAm: string;
  baseModel?: string | null;
  baseModelLizenz?: string | null;
  sha256: string | null;
  sha256Dateien: { datei: string; sha256: string; bytes: number }[];
  accelerators: string[];
  lizenzLink: string | null;
  lizenzHinweis: boolean;
  gewerblich: Gewerblich;
  verification?: { checkedAt: string; checks: VerificationCheck[] };
};

export type Stack = {
  name: string; titel: string; kurzbeschreibung: string; beschreibung: string;
  en: { titel: string; kurzbeschreibung: string; beschreibung: string; anleitung: string[] };
  kategorie: string; hardware: string[]; ram: number; vram: number;
  schwierigkeit: string; pruefstatus: string; verifikation: Verifikation;
  featured: boolean; beispiel: boolean;
  github: string; huggingface: string; lizenz: string;
  anleitung: string[]; rueckmeldungen: { geraet: string; ram: string; ergebnis: string; geschwindigkeit: string }[];
  fakten?: StackFacts;
};

// Plakette allein aus den Checks ableiten: failed gewinnt. "Geprüft" nur, wenn
// alle verfügbaren Checks bestanden sind und mindestens einer der beiden Scans
// (Hugging Face oder eigener Scan) bestanden ist. Ohne Checks bleibt der Stack
// "nicht geprüft".
export function badgeFromChecks(checks?: VerificationCheck[]): Verifikation {
  if (!checks || checks.length === 0) return 'nicht-geprueft';
  if (checks.some((check) => check.status === 'failed')) return 'risiko';
  const verfuegbar = checks.filter((check) => check.status !== 'unavailable');
  const scanBestanden = checks.some(
    (check) => (check.id === 'hf_security_scan' || check.id === 'dreamrun_scan') && check.status === 'passed',
  );
  if (verfuegbar.length > 0 && verfuegbar.every((check) => check.status === 'passed') && scanBestanden) return 'geprueft';
  return 'teilweise';
}

export const stacks: Stack[] = (data as unknown as Stack[]).map((stack) => ({
  ...stack,
  verifikation: stack.verifikation ?? badgeFromChecks(stack.fakten?.verification?.checks),
}));

// Nur die Felder, die Karten und Filter im Browser brauchen. Alles andere
// bleibt auf dem Server, damit die Listen-Seiten klein ausgeliefert werden.
export type KatalogStack = {
  name: string;
  titel: string;
  kurzbeschreibung: string;
  en: { titel: string; kurzbeschreibung: string };
  kategorie: string;
  hardware: string[];
  ram: number;
  empfohlen: number;
  vram: number;
  schwierigkeit: string;
  pruefstatus: string;
  verifikation: Verifikation;
  gewerblich: Gewerblich;
  fakten?: { groesseGb: number; lizenz: string };
};

export const katalogStacks: KatalogStack[] = stacks.map((s) => ({
  name: s.name,
  titel: s.titel,
  kurzbeschreibung: s.kurzbeschreibung,
  en: { titel: s.en.titel, kurzbeschreibung: s.en.kurzbeschreibung },
  kategorie: s.kategorie,
  hardware: s.hardware,
  ram: s.ram,
  empfohlen: s.fakten?.empfohlenGb ?? s.ram + 4,
  vram: s.vram,
  schwierigkeit: s.schwierigkeit,
  pruefstatus: s.pruefstatus,
  verifikation: s.verifikation,
  gewerblich: s.fakten?.gewerblich ?? 'pruefen',
  fakten: s.fakten ? { groesseGb: s.fakten.groesseGb, lizenz: s.fakten.lizenz } : undefined,
}));

export const categories = ['Chat', 'Bild', 'Audio', 'Agenten', 'Code', 'Dokumente'];
