// Prüft alle Manifeste unter public/downloads/*/dream.yaml gegen
// public/schema/dream.v1.json. Keine zusätzlichen npm-Pakete: der Validator
// deckt die Teilmenge von JSON Schema ab, die dieses Schema verwendet.
//
// Aufruf: node scripts/validate-manifests.mjs
//         node scripts/validate-manifests.mjs --verbose
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';

const ROOT = path.join(process.cwd(), 'public', 'downloads');
const SCHEMA_PATH = path.join(process.cwd(), 'public', 'schema', 'dream.v1.json');
const verbose = process.argv.includes('--verbose');
const schema = JSON.parse(fs.readFileSync(SCHEMA_PATH, 'utf8'));

function typVon(wert) {
  if (wert === null) return 'null';
  if (Array.isArray(wert)) return 'array';
  if (typeof wert === 'number') return Number.isInteger(wert) ? 'integer' : 'number';
  return typeof wert;
}

function passtTyp(wert, typ) {
  const ist = typVon(wert);
  if (typ === 'number') return ist === 'number' || ist === 'integer';
  if (typ === 'integer') return ist === 'integer';
  return ist === typ;
}

function refAufloesen(ref) {
  if (!ref.startsWith('#/')) throw new Error(`Nur lokale $ref werden unterstützt: ${ref}`);
  let knoten = schema;
  for (const teil of ref.slice(2).split('/')) {
    knoten = knoten?.[teil];
    if (!knoten) throw new Error(`Unbekannter $ref: ${ref}`);
  }
  return knoten;
}

function pruefe(wert, regel, pfad, fehler) {
  if (!regel || typeof regel !== 'object') return;
  if (regel.$ref) {
    pruefe(wert, refAufloesen(regel.$ref), pfad, fehler);
    return;
  }
  const wo = pfad || '(root)';

  if (regel.const !== undefined && wert !== regel.const) {
    fehler.push(`${wo}: muss ${JSON.stringify(regel.const)} sein, ist ${JSON.stringify(wert)}`);
  }
  if (regel.enum && !regel.enum.includes(wert)) {
    fehler.push(`${wo}: muss einer von ${regel.enum.map((v) => JSON.stringify(v)).join(', ')} sein, ist ${JSON.stringify(wert)}`);
  }
  if (regel.type) {
    const typen = Array.isArray(regel.type) ? regel.type : [regel.type];
    if (!typen.some((typ) => passtTyp(wert, typ))) {
      fehler.push(`${wo}: muss vom Typ ${typen.join(' | ')} sein, ist ${typVon(wert)}`);
      return;
    }
  }
  if (typeof wert === 'string') {
    if (regel.minLength !== undefined && wert.length < regel.minLength) {
      fehler.push(`${wo}: darf nicht kürzer als ${regel.minLength} sein`);
    }
    if (regel.pattern && !new RegExp(regel.pattern).test(wert)) {
      fehler.push(`${wo}: entspricht nicht dem Muster ${regel.pattern}`);
    }
  }
  if (typeof wert === 'number') {
    if (regel.minimum !== undefined && wert < regel.minimum) fehler.push(`${wo}: muss mindestens ${regel.minimum} sein`);
    if (regel.maximum !== undefined && wert > regel.maximum) fehler.push(`${wo}: darf höchstens ${regel.maximum} sein`);
  }
  if (Array.isArray(wert)) {
    if (regel.minItems !== undefined && wert.length < regel.minItems) {
      fehler.push(`${wo}: braucht mindestens ${regel.minItems} Einträge`);
    }
    if (regel.items) wert.forEach((eintrag, i) => pruefe(eintrag, regel.items, `${pfad}[${i}]`, fehler));
  }
  if (wert && typeof wert === 'object' && !Array.isArray(wert)) {
    for (const pflicht of regel.required || []) {
      if (!(pflicht in wert)) fehler.push(`${wo}: Pflichtfeld "${pflicht}" fehlt`);
    }
    const eigenschaften = regel.properties || {};
    for (const [name, kind] of Object.entries(wert)) {
      const kindPfad = pfad ? `${pfad}.${name}` : name;
      if (eigenschaften[name]) pruefe(kind, eigenschaften[name], kindPfad, fehler);
      else if (regel.additionalProperties === false) fehler.push(`${wo}: unbekanntes Feld "${name}"`);
      else if (regel.additionalProperties && typeof regel.additionalProperties === 'object') {
        pruefe(kind, regel.additionalProperties, kindPfad, fehler);
      }
    }
  }
}

if (!fs.existsSync(ROOT)) {
  console.error(`Ordner fehlt: ${ROOT}`);
  process.exit(1);
}

const ordner = fs.readdirSync(ROOT).filter((name) => fs.statSync(path.join(ROOT, name)).isDirectory()).sort();
let geprueft = 0;
let fehlerhaft = 0;

for (const name of ordner) {
  const datei = path.join(ROOT, name, 'dream.yaml');
  if (!fs.existsSync(datei)) {
    console.error(`${name}: dream.yaml fehlt`);
    fehlerhaft++;
    continue;
  }
  let daten;
  try {
    daten = YAML.parse(fs.readFileSync(datei, 'utf8'), { uniqueKeys: true });
  } catch (problem) {
    console.error(`${name}: YAML-Fehler: ${problem.message}`);
    fehlerhaft++;
    continue;
  }
  const fehler = [];
  pruefe(daten, schema, '', fehler);
  if (daten?.metadata?.name !== name) fehler.push(`metadata.name: "${daten?.metadata?.name}" passt nicht zum Ordner "${name}"`);
  if (fehler.length) {
    fehlerhaft++;
    console.error(`${name}: ${fehler.length} Fehler`);
    for (const eintrag of fehler) console.error(`  - ${eintrag}`);
  } else {
    geprueft++;
    if (verbose) console.log(`${name}: ok`);
  }
}

if (fehlerhaft) {
  console.error(`\n${fehlerhaft} von ${ordner.length} Manifesten ungültig, ${geprueft} gültig.`);
  process.exit(1);
}
console.log(`Manifeste gültig: ${geprueft}/${ordner.length} gegen public/schema/dream.v1.json.`);
