// Holt für jeden Stack echte Angaben von der Hugging-Face-Hub-API und schreibt
// Prüfungen, Prüfsummen und abgeleitete Felder nach data/stacks.json.
//
// Nichts wird geschätzt: fehlt eine Antwort, bleibt der Check "unavailable".
import fs from 'node:fs';
import path from 'node:path';

const DATA = path.join(process.cwd(), 'data', 'stacks.json');
const HEUTE = new Date().toISOString().slice(0, 10);
const TIMEOUT = 20000;
const CONCURRENCY = 3;

const alle = JSON.parse(fs.readFileSync(DATA, 'utf8'));
const stacks = process.env.LIMIT ? alle.slice(0, Number(process.env.LIMIT)) : alle;

async function hole(url) {
  for (let versuch = 0; versuch < 2; versuch++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT);
    try {
      const res = await fetch(url, { signal: controller.signal, headers: { 'user-agent': 'dreamrun-verify' } });
      clearTimeout(timer);
      if (!res.ok) return { ok: false, status: res.status };
      return { ok: true, status: res.status, body: await res.json() };
    } catch {
      clearTimeout(timer);
      if (versuch === 1) return { ok: false, status: 0 };
    }
  }
  return { ok: false, status: 0 };
}

const SPEICHER_FORMATE = ['gguf', 'safetensors'];
const PICKLE_ENDUNGEN = ['.bin', '.pt', '.pth', '.pkl'];

const KOMMERZIELL_JA = [
  'apache-2.0', 'mit', 'bsd', 'bsd-3-clause', 'bsd-2-clause', 'cc-by-4.0', 'cc-by-sa-4.0',
  'cc0-1.0', 'unlicense', 'agpl-3.0', 'lgpl-3.0', 'gpl-3.0', 'llama2', 'llama3', 'llama3.1',
  'llama3.2', 'nvidia-open-model-license', 'bigcode-openrail-m',
];
const KOMMERZIELL_NEIN = ['cc-by-nc-4.0', 'cc-by-nc-sa-4.0', 'cc-by-nc-nd-4.0', 'cc-by-nc-3.0', 'exaone'];

function kommerziell(lizenz) {
  const l = String(lizenz || '').toLowerCase();
  if (KOMMERZIELL_NEIN.includes(l)) return 'nein';
  if (KOMMERZIELL_JA.includes(l)) return 'ja';
  return 'pruefen';
}

function lizenzUnklar(lizenz) {
  const l = String(lizenz || '').toLowerCase();
  return !l || l === 'other' || l === 'unbekannt' || l === 'unknown';
}

function formatCheck(datei) {
  const endung = path.extname(String(datei || '')).toLowerCase();
  if (!endung) {
    return { id: 'format', status: 'unavailable', detail: 'Kein Dateiformat angegeben', checkedAt: HEUTE };
  }
  if (PICKLE_ENDUNGEN.includes(endung)) {
    return {
      id: 'format',
      status: 'failed',
      detail: `Pickle-Format (${endung}), Risiko beim Laden fremder Objekte`,
      checkedAt: HEUTE,
    };
  }
  if (endung === '.gguf' || endung === '.safetensors' || endung === '.ggml') {
    return {
      id: 'format',
      status: 'passed',
      detail: `${endung.slice(1).toUpperCase()} – kein Pickle-Format`,
      checkedAt: HEUTE,
    };
  }
  return {
    id: 'format',
    status: 'warning',
    detail: `Unbekanntes Format (${endung}), vor dem Laden prüfen`,
    checkedAt: HEUTE,
  };
}

function abgeleiteteAccelerators(stack) {
  const vorhanden = Array.isArray(stack.fakten?.accelerators) ? [...stack.fakten.accelerators] : [];
  if (!vorhanden.length) {
    for (const geraet of stack.hardware || []) {
      if (geraet === 'Mac Apple Silicon') vorhanden.push('apple-metal');
      if (geraet === 'NVIDIA') vorhanden.push('nvidia-cuda');
      if (geraet === 'nur CPU') vorhanden.push('cpu');
    }
  }
  const engine = String(stack.fakten?.engine || '');
  const format = String(stack.fakten?.format || '');
  const metalFaehig = ['llama.cpp', 'mlx', 'whisper.cpp', 'stable-diffusion.cpp'].includes(engine) || format === 'gguf';
  if (metalFaehig && !vorhanden.includes('apple-metal')) vorhanden.push('apple-metal');
  if (!vorhanden.includes('cpu')) vorhanden.push('cpu');
  return [...new Set(vorhanden)];
}

function geraeteAusAccelerators(accelerators) {
  const namen = [];
  if (accelerators.includes('apple-metal')) namen.push('Mac Apple Silicon');
  if (accelerators.includes('nvidia-cuda')) namen.push('NVIDIA');
  if (accelerators.includes('cpu')) namen.push('nur CPU');
  return namen;
}

async function pruefeStack(stack) {
  const fakten = stack.fakten;
  if (!fakten || !fakten.repo) {
    stack.verifikation = 'nicht-geprueft';
    stack.hardware = stack.hardware || [];
    stack.ram = stack.ram || 0;
    return { name: stack.name, checks: [] };
  }

  const rev = /^[0-9a-f]{40}$/.test(fakten.revision || '') ? fakten.revision : 'main';
  const [tree, info, scan] = await Promise.all([
    hole(`https://huggingface.co/api/models/${fakten.repo}/tree/${rev}?recursive=true`),
    hole(`https://huggingface.co/api/models/${fakten.repo}?blobs=true`),
    hole(`https://huggingface.co/api/models/${fakten.repo}/scan`),
  ]);

  // --- Prüfsummen aus dem Repository-Baum -------------------------------
  const dateien = [];
  if (tree.ok && Array.isArray(tree.body)) {
    for (const eintrag of tree.body) {
      if (eintrag.type !== 'file' || !eintrag.lfs || !eintrag.lfs.oid) continue;
      const endung = path.extname(eintrag.path).toLowerCase();
      if (!['.gguf', '.safetensors', '.ggml', '.bin', '.pt', '.pth', '.pkl', '.onnx'].includes(endung)) continue;
      dateien.push({ datei: eintrag.path, sha256: eintrag.lfs.oid, bytes: eintrag.size });
    }
  }
  const haupt = dateien.find((d) => d.datei === fakten.datei) || (dateien.length === 1 ? dateien[0] : null);

  // --- Lizenz ------------------------------------------------------------
  let lizenzAusApi = null;
  let lizenzLink = null;
  let gated = fakten.gated;
  if (info.ok && info.body) {
    const card = info.body.cardData || {};
    const tags = Array.isArray(info.body.tags) ? info.body.tags : [];
    lizenzAusApi = card.license || (tags.find((t) => String(t).startsWith('license:')) || '').replace('license:', '') || null;
    lizenzLink = card.license_link || null;
    if (typeof info.body.gated === 'boolean') gated = info.body.gated;
  }
  const lizenz = lizenzAusApi || fakten.lizenz || null;
  const hinweis = lizenzUnklar(lizenz);
  if (!lizenzLink) {
    lizenzLink = `https://huggingface.co/${fakten.repo}/blob/${rev}/README.md`;
  }

  // --- Sicherheitsscan ---------------------------------------------------
  let scanCheck;
  if (scan.ok && scan.body && scan.body.scansDone) {
    const auffaellig = Array.isArray(scan.body.filesWithIssues) ? scan.body.filesWithIssues : [];
    scanCheck = auffaellig.length
      ? {
          id: 'hf_security_scan',
          status: 'failed',
          detail: `Hugging-Face-Scan meldet Auffälligkeiten: ${auffaellig.map((a) => (typeof a === 'string' ? a : a.path || a.file)).join(', ')}`,
          checkedAt: HEUTE,
        }
      : {
          id: 'hf_security_scan',
          status: 'passed',
          detail: 'Hugging-Face-Scan: keine Auffälligkeiten',
          checkedAt: HEUTE,
        };
  } else {
    scanCheck = {
      id: 'hf_security_scan',
      status: 'unavailable',
      detail: 'Kein Scan-Ergebnis über die Hub-API verfügbar',
      checkedAt: HEUTE,
    };
  }

  const checks = [
    formatCheck(fakten.datei),
    scanCheck,
    haupt
      ? { id: 'checksum', status: 'passed', detail: `SHA256 ${haupt.sha256}`, checkedAt: HEUTE }
      : { id: 'checksum', status: 'unavailable', detail: 'Keine LFS-Prüfsumme abrufbar', checkedAt: HEUTE },
    hinweis
      ? {
          id: 'license',
          status: 'warning',
          detail: `Lizenz unklar (${lizenz || 'unbekannt'}), bitte Lizenzdatei lesen: ${lizenzLink}`,
          checkedAt: HEUTE,
        }
      : {
          id: 'license',
          status: 'passed',
          detail: `${lizenz} – ${lizenzLink}`,
          checkedAt: HEUTE,
        },
    /^[0-9a-f]{40}$/.test(fakten.revision || '')
      ? { id: 'revision_pinned', status: 'passed', detail: `Revision ${fakten.revision.slice(0, 12)} festgelegt`, checkedAt: HEUTE }
      : { id: 'revision_pinned', status: 'failed', detail: 'Revision nicht festgelegt', checkedAt: HEUTE },
  ];

  const accelerators = abgeleiteteAccelerators(stack);
  const minSpeicherGb = Math.ceil(Number(fakten.groesseGb || 0) * 1.35 + 1);
  const gesamt = checks.length;
  const passed = checks.filter((c) => c.status === 'passed').length;
  let verifikation = 'teilweise';
  if (checks.some((c) => c.status === 'failed')) verifikation = 'risiko';
  else if (passed === gesamt) verifikation = 'geprueft';
  else if (checks.some((c) => c.status === 'warning' || c.status === 'unavailable')) verifikation = 'teilweise';
  else verifikation = 'nicht-geprueft';

  stack.fakten = {
    ...fakten,
    lizenz,
    lizenzLink,
    lizenzHinweis: hinweis,
    gewerblich: kommerziell(lizenz),
    gated,
    sha256: haupt ? haupt.sha256 : null,
    sha256Dateien: dateien,
    accelerators,
    minSpeicherGb,
    geprueftAm: HEUTE,
    verification: { checkedAt: HEUTE, checks },
  };
  stack.hardware = geraeteAusAccelerators(accelerators);
  stack.ram = minSpeicherGb;
  stack.verifikation = verifikation;
  return { name: stack.name, checks };
}

const ergebnisse = [];
let index = 0;
async function arbeiter() {
  while (index < stacks.length) {
    const aktuell = stacks[index++];
    try {
      ergebnisse.push(await pruefeStack(aktuell));
      process.stdout.write(`\r${ergebnisse.length}/${stacks.length} geprüft`);
    } catch (fehler) {
      console.error(`\n${aktuell.name}: ${fehler.message}`);
      ergebnisse.push({ name: aktuell.name, checks: [] });
    }
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, arbeiter));
process.stdout.write('\n');

fs.writeFileSync(DATA, `${JSON.stringify(alle, null, 2)}\n`);

const zaehlung = {};
const checkZaehlung = { passed: 0, warning: 0, failed: 0, unavailable: 0 };
for (const stack of alle) {
  zaehlung[stack.verifikation || 'nicht-geprueft'] = (zaehlung[stack.verifikation || 'nicht-geprueft'] || 0) + 1;
  for (const check of stack.fakten?.verification?.checks || []) checkZaehlung[check.status] = (checkZaehlung[check.status] || 0) + 1;
}
console.log('verifikation:', zaehlung);
console.log('checks:', checkZaehlung);
