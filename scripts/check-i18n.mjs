// Meldet fehlende oder leere Schlüssel in den Sprachdateien — auch solche, die
// nur indirekt über Daten (Checks, Plaketten, Lizenzen) aufgerufen werden.
// Aufruf: node scripts/check-i18n.mjs
import fs from 'node:fs';
import path from 'node:path';
import de from '../locales/de.json' with { type: 'json' };
import en from '../locales/en.json' with { type: 'json' };

function flatten(value, prefix = '', out = {}) {
  for (const [key, child] of Object.entries(value)) {
    const p = prefix ? `${prefix}.${key}` : key;
    if (child && typeof child === 'object' && !Array.isArray(child)) flatten(child, p, out);
    else out[p] = child;
  }
  return out;
}

const flatDe = flatten(de);
const flatEn = flatten(en);
const fehler = [];

for (const key of Object.keys(flatDe)) if (!(key in flatEn)) fehler.push(`fehlt in en.json: ${key}`);
for (const key of Object.keys(flatEn)) if (!(key in flatDe)) fehler.push(`fehlt in de.json: ${key}`);
for (const [key, value] of [...Object.entries(flatDe), ...Object.entries(flatEn)]) {
  if (typeof value !== 'string' || value.trim() === '') fehler.push(`leer: ${key}`);
}

// 1) Schlüssel, die im Quelltext wörtlich aufgerufen werden: t('…'), tr('…'), L('…').
function dateien(ordner) {
  const ergebnis = [];
  for (const eintrag of fs.readdirSync(ordner, { withFileTypes: true })) {
    const pfad = path.join(ordner, eintrag.name);
    if (eintrag.isDirectory()) ergebnis.push(...dateien(pfad));
    else if (/\.(tsx?|jsx?|mjs)$/.test(eintrag.name)) ergebnis.push(pfad);
  }
  return ergebnis;
}

const quelle = [...dateien('app'), ...dateien('components'), ...dateien('lib'), ...dateien('scripts')];
const benutzt = new Set();
for (const datei of quelle) {
  const text = fs.readFileSync(datei, 'utf8');
  for (const treffer of text.matchAll(/\b(?:t|tr|L)\(\s*'([A-Za-z][\w.-]*)'/g)) benutzt.add(treffer[1]);
}
for (const key of benutzt) {
  if (!(key in flatDe)) fehler.push(`im Quelltext benutzt, fehlt in de.json: ${key}`);
  if (!(key in flatEn)) fehler.push(`im Quelltext benutzt, fehlt in en.json: ${key}`);
}

// 2) Schlüssel, die aus den Daten zusammengesetzt werden (id, Status, Kategorie).
const stacks = JSON.parse(fs.readFileSync('data/stacks.json', 'utf8'));
const dynamisch = new Set([
  'badge.geprueft', 'badge.teilweise', 'badge.risiko', 'badge.nicht-geprueft',
  'status.passed', 'status.warning', 'status.failed', 'status.unavailable',
  'commercial.ja', 'commercial.ja-mit-auflagen', 'commercial.nein', 'commercial.pruefen',
  'result.laeuft', 'result.langsam', 'result.laeuft-nicht',
  'hardware.MacApple', 'hardware.NVIDIA', 'hardware.nurCPU',
  'difficulty.Einsteiger', 'difficulty.Fortgeschritten',
  'bundle.Anleitung', 'bundle.Startskript',
  'category.Chat', 'category.Bild', 'category.Audio', 'category.Agenten', 'category.Code', 'category.Dokumente',
]);
for (const stack of stacks) {
  if (stack.kategorie) dynamisch.add(`category.${stack.kategorie}`);
  if (stack.hardware) {
    for (const geraet of stack.hardware) {
      dynamisch.add(`hardware.${geraet === 'Mac Apple Silicon' ? 'MacApple' : geraet === 'nur CPU' ? 'nurCPU' : 'NVIDIA'}`);
    }
  }
  for (const check of stack.fakten?.verification?.checks || []) {
    dynamisch.add(`checks.${check.id}`);
    dynamisch.add(`checks.${check.id}Desc`);
    dynamisch.add(`checks.result.${check.id}.${check.status}`);
  }
}
for (const key of dynamisch) {
  if (!(key in flatDe)) fehler.push(`aus Daten benutzt, fehlt in de.json: ${key}`);
  if (!(key in flatEn)) fehler.push(`aus Daten benutzt, fehlt in en.json: ${key}`);
}

if (!fehler.length) {
  console.log(`i18n ok: ${Object.keys(flatDe).length} Schlüssel in beiden Sprachen, ${benutzt.size} im Quelltext und ${dynamisch.size} aus Daten geprüft.`);
  process.exit(0);
}

for (const eintrag of fehler) console.log(eintrag);
console.log(`\n${fehler.length} Probleme.`);
process.exit(1);
