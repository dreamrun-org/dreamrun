// Rechnet alle Prüfungen für alle Stacks neu — aus der Hugging-Face-Hub-API,
// nichts geschätzt. Jeder Check bekommt einen Beleg (URL oder Rohwert); ohne
// Beleg darf ein Check nicht "passed" sein. Die Rohantworten liegen unter
// data/verification-raw/<stack>.json, danach werden die Bundles neu erzeugt.
//
// Aufruf: node scripts/verify-stacks.ts            (alle Stacks)
//         LIMIT=3 node scripts/verify-stacks.ts    (nur die ersten drei)
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import zlib from 'node:zlib';
import { execFileSync, spawnSync } from 'node:child_process';

type Status = 'passed' | 'warning' | 'failed' | 'unavailable';
type Gewerblich = 'ja' | 'ja-mit-auflagen' | 'nein' | 'pruefen';
type Check = {
  id: string;
  status: Status;
  detail: string;
  evidence: string | null;
  evidenceNote?: string | null;
  checkedAt: string;
};

const ROOT = process.cwd();
const DATA = path.join(ROOT, 'data', 'stacks.json');
const RAW = path.join(ROOT, 'data', 'verification-raw');
const HEUTE = new Date().toISOString().slice(0, 10);
const TIMEOUT = 30000;
const CONCURRENCY = 3;
const USER_AGENT = 'dreamrun-verify';

// picklescan wird für den eigenen Pickle-Scan benutzt. Lokal z. B.:
//   PICKLESCAN_BIN=/tmp/dreamrun-scan/bin/picklescan node scripts/verify-stacks.ts
// In CI: pip install picklescan (das Binary liegt dann im PATH).
const PICKLESCAN_BIN = process.env.PICKLESCAN_BIN || 'picklescan';
const PICKLESCAN_DA = spawnSync(PICKLESCAN_BIN, ['--help'], { encoding: 'utf8' }).status === 0;
const PICKLESCAN_VERSION = (() => {
  if (!PICKLESCAN_DA) return null;
  const python = path.join(path.dirname(PICKLESCAN_BIN), 'python');
  const res = spawnSync(python, ['-c', 'import importlib.metadata as m; print(m.version("picklescan"))'], { encoding: 'utf8' });
  return (res.stdout || '').trim() || 'unknown';
})();

const alle = JSON.parse(fs.readFileSync(DATA, 'utf8')) as any[];
const nur = process.env.ONLY ? new Set(process.env.ONLY.split(',').map((n) => n.trim())) : null;
const arbeiten = alle
  .filter((stack) => !nur || nur.has(stack.name))
  .slice(0, process.env.LIMIT ? Number(process.env.LIMIT) : undefined);

const vorher = { verifikation: {} as Record<string, number>, checks: {} as Record<string, number> };
for (const stack of alle) {
  vorher.verifikation[stack.verifikation || 'nicht-geprueft'] = (vorher.verifikation[stack.verifikation || 'nicht-geprueft'] || 0) + 1;
  for (const check of stack.fakten?.verification?.checks || []) {
    vorher.checks[check.status] = (vorher.checks[check.status] || 0) + 1;
  }
}

// --- HTTP ------------------------------------------------------------------
type Antwort = { ok: boolean; status: number; body: any; url: string };

async function hole(url: string): Promise<Antwort> {
  let letzter: Antwort = { ok: false, status: 0, body: null, url };
  for (let versuch = 0; versuch < 5; versuch++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT);
    try {
      const res = await fetch(url, { signal: controller.signal, headers: { 'user-agent': USER_AGENT, accept: 'application/json' } });
      clearTimeout(timer);
      if (res.status === 429 || res.status >= 500) {
        letzter = { ok: false, status: res.status, body: null, url };
        const retry = Number(res.headers.get('retry-after'));
        const warte = Number.isFinite(retry) && retry > 0 ? retry * 1000 : Math.min(30000, 2000 * 2 ** versuch);
        await new Promise((r) => setTimeout(r, warte));
        continue;
      }
      if (!res.ok) return { ok: false, status: res.status, body: null, url };
      const text = await res.text();
      let body: any = null;
      try { body = JSON.parse(text); } catch { body = null; }
      return { ok: true, status: res.status, body, url };
    } catch {
      clearTimeout(timer);
      letzter = { ok: false, status: 0, body: null, url };
      await new Promise((r) => setTimeout(r, 1000 * (versuch + 1)));
    }
  }
  return letzter;
}

// --- Teilbereiche einer Datei per HTTP-Range -------------------------------
// Reicht für Kopfzeilen, GGUF-Metadaten und das Pickle-Verzeichnis in
// Torch-Archiven, ohne die mehrere GB großen Gewichte zu laden.
type Teil = { ok: boolean; status: number; buffer: Buffer | null; total: number | null };

async function holeTeil(url: string, von: number, bis: number | null): Promise<Teil> {
  const bereich = `bytes=${von}-${bis ?? ''}`;
  let letzter: Teil = { ok: false, status: 0, buffer: null, total: null };
  for (let versuch = 0; versuch < 4; versuch++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT * 2);
    try {
      const res = await fetch(url, {
        signal: controller.signal,
        redirect: 'follow',
        headers: { 'user-agent': USER_AGENT, range: bereich },
      });
      clearTimeout(timer);
      if (res.status === 429 || res.status >= 500) {
        const retry = Number(res.headers.get('retry-after'));
        await new Promise((r) => setTimeout(r, Number.isFinite(retry) && retry > 0 ? retry * 1000 : 2000 * 2 ** versuch));
        continue;
      }
      if (!res.ok && res.status !== 206) return { ok: false, status: res.status, buffer: null, total: null };

      const cr = res.headers.get('content-range');
      const gesamt = cr ? Number(cr.split('/')[1]) : Number(res.headers.get('content-length') || 0) || null;
      const max = bis === null ? Number.MAX_SAFE_INTEGER : bis - von + 1;
      const reader = res.body?.getReader();
      const stuecke: Buffer[] = [];
      let laenge = 0;
      if (reader) {
        while (laenge < max) {
          const { done, value } = await reader.read();
          if (done) break;
          const stueck = Buffer.from(value);
          if (laenge + stueck.length > max) {
            stuecke.push(stueck.subarray(0, max - laenge));
            laenge = max;
            await reader.cancel().catch(() => undefined);
            break;
          }
          stuecke.push(stueck);
          laenge += stueck.length;
        }
      }
      return { ok: true, status: res.status, buffer: Buffer.concat(stuecke), total: gesamt };
    } catch {
      clearTimeout(timer);
      letzter = { ok: false, status: 0, buffer: null, total: null };
      await new Promise((r) => setTimeout(r, 1000 * (versuch + 1)));
    }
  }
  return letzter;
}

function dateiUrl(repo: string, rev: string, datei: string) {
  return `https://huggingface.co/${repo}/resolve/${rev}/${datei.split('/').map(encodeURIComponent).join('/')}`;
}

// --- Dateiinhalt erkennen --------------------------------------------------
type Magic = 'gguf' | 'ggml' | 'zip' | 'pickle' | 'safetensors' | 'numpy' | 'json' | 'leer' | 'andere';

function magicAus(buffer: Buffer | null): Magic {
  if (!buffer || buffer.length === 0) return 'leer';
  const kopf = buffer.subarray(0, 16).toString('latin1');
  if (kopf.startsWith('GGUF')) return 'gguf';
  if (/^ggm[fl]|^ggjt|^ggla/.test(kopf)) return 'ggml';
  if (buffer[0] === 0x50 && buffer[1] === 0x4b) return 'zip';
  // Safetensors: 8-Byte-Kopflänge, danach JSON. Vor der Pickle-Prüfung, weil
  // die Länge mit 0x80 beginnen kann.
  if (buffer.length >= 9 && buffer.readUInt32LE(0) < 100_000_000 && buffer[8] === 0x7b) return 'safetensors';
  if (buffer[0] === 0x80) return 'pickle';
  if (kopf.startsWith('\x93NUMPY')) return 'numpy';
  if (kopf.trimStart().startsWith('{')) return 'json';
  return 'andere';
}

// --- GGUF-Kopf und Chat-Template ------------------------------------------
type Gguf = {
  version: number;
  tensors: number;
  paare: number;
  meta: Record<string, string | number | boolean>;
  template: string | null;
  vollstaendig: boolean;
};

function leseGguf(buffer: Buffer): Gguf | null {
  if (buffer.length < 24 || buffer.toString('ascii', 0, 4) !== 'GGUF') return null;
  const version = buffer.readUInt32LE(4);
  if (version < 2) return null;
  const tensors = Number(buffer.readBigUInt64LE(8));
  const paare = Number(buffer.readBigUInt64LE(16));
  const meta: Gguf['meta'] = {};
  let template: string | null = null;
  let offset = 24;
  let vollstaendig = true;

  const brauche = (n: number) => {
    if (offset + n > buffer.length) throw new Error('abgeschnitten');
  };
  const text = (): string => {
    brauche(8);
    const laenge = Number(buffer.readBigUInt64LE(offset));
    offset += 8;
    if (laenge > buffer.length) throw new Error('abgeschnitten');
    brauche(laenge);
    const wert = buffer.toString('utf8', offset, offset + laenge);
    offset += laenge;
    return wert;
  };
  const wert = (typ: number): string | number | boolean => {
    switch (typ) {
      case 0: brauche(1); { const v = buffer.readUInt8(offset); offset += 1; return v; }
      case 1: brauche(1); { const v = buffer.readInt8(offset); offset += 1; return v; }
      case 2: brauche(2); { const v = buffer.readUInt16LE(offset); offset += 2; return v; }
      case 3: brauche(2); { const v = buffer.readInt16LE(offset); offset += 2; return v; }
      case 4: brauche(4); { const v = buffer.readUInt32LE(offset); offset += 4; return v; }
      case 5: brauche(4); { const v = buffer.readInt32LE(offset); offset += 4; return v; }
      case 6: brauche(4); { const v = buffer.readFloatLE(offset); offset += 4; return v; }
      case 7: brauche(1); { const v = buffer.readUInt8(offset) !== 0; offset += 1; return v; }
      case 8: return text();
      case 9: {
        brauche(12);
        const elementTyp = buffer.readUInt32LE(offset);
        const laenge = Number(buffer.readBigUInt64LE(offset + 4));
        offset += 12;
        // Große Tokenlisten nicht in die Rohdatei schreiben; nur die Anzahl.
        for (let i = 0; i < laenge; i++) wert(elementTyp);
        return `[${laenge} Einträge]`;
      }
      case 10: brauche(8); { const v = Number(buffer.readBigUInt64LE(offset)); offset += 8; return v; }
      case 11: brauche(8); { const v = Number(buffer.readBigInt64LE(offset)); offset += 8; return v; }
      case 12: brauche(8); { const v = buffer.readDoubleLE(offset); offset += 8; return v; }
      default: throw new Error(`unbekannter Typ ${typ}`);
    }
  };

  for (let i = 0; i < paare; i++) {
    try {
      const schluessel = text();
      brauche(4);
      const typ = buffer.readUInt32LE(offset);
      offset += 4;
      const inhalt = wert(typ);
      if (typeof inhalt === 'string' && inhalt.length > 2000) meta[schluessel] = `[${inhalt.length} Zeichen]`;
      else meta[schluessel] = inhalt;
      if (schluessel === 'tokenizer.chat_template' && typeof inhalt === 'string') template = inhalt;
    } catch {
      vollstaendig = false;
      break;
    }
  }
  return { version, tensors, paare, meta, template, vollstaendig };
}

const VERDAECHTIG: { name: string; re: RegExp }[] = [
  { name: 'os/sys/subprocess module call', re: /\b(?:os|sys|subprocess|shutil|socket|ctypes|importlib)\s*\./ },
  { name: 'eval/exec/compile', re: /\b(?:eval|exec|compile|__import__)\s*\(/ },
  { name: 'process or file call', re: /\b(?:popen|system|spawn|fork|remove|unlink)\s*\(/ },
  { name: 'dunder access', re: /__(?:class|globals|subclasses|builtins|mro|bases|dict)__/ },
  { name: 'jinja attribute escape', re: /\b(?:attr|namespace)\s*\(|\bself\s*\.\s*__(?:class|init)__/ },
  { name: 'import statement', re: /(?:^|[\s;{])import\s+[a-zA-Z_]/ },
];

function templatePruefen(template: string) {
  return VERDAECHTIG.filter((regel) => regel.re.test(template)).map((regel) => regel.name);
}

// --- Pickle-Archiv (Torch-ZIP) lesen --------------------------------------
// Torch speichert das Pickle als data.pkl im ZIP. Wir holen nur das
// Inhaltsverzeichnis und diesen einen Eintrag, nicht die Gewichte.
async function zipPickle(url: string, groesse: number): Promise<{ ok: boolean; datei: string | null; fehler?: string }> {
  const ende = await holeTeil(url, Math.max(0, groesse - 65536), null);
  if (!ende.ok || !ende.buffer) return { ok: false, datei: null, fehler: 'ZIP-Ende nicht lesbar' };
  let eocd = -1;
  for (let i = ende.buffer.length - 22; i >= 0; i--) {
    if (ende.buffer.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) return { ok: false, datei: null, fehler: 'ZIP-Verzeichnis nicht gefunden' };
  const cdGroesse = ende.buffer.readUInt32LE(eocd + 12);
  const cdOffset = ende.buffer.readUInt32LE(eocd + 16);
  const cd = await holeTeil(url, cdOffset, cdOffset + cdGroesse - 1);
  if (!cd.ok || !cd.buffer) return { ok: false, datei: null, fehler: 'ZIP-Verzeichnis nicht lesbar' };
  let p = 0;
  let eintrag: { name: string; methode: number; groesse: number; lokal: number } | null = null;
  while (p + 46 <= cd.buffer.length && cd.buffer.readUInt32LE(p) === 0x02014b50) {
    const methode = cd.buffer.readUInt16LE(p + 10);
    const groesseEintrag = cd.buffer.readUInt32LE(p + 20);
    const nameLen = cd.buffer.readUInt16LE(p + 28);
    const extraLen = cd.buffer.readUInt16LE(p + 30);
    const kommentarLen = cd.buffer.readUInt16LE(p + 32);
    const lokal = cd.buffer.readUInt32LE(p + 42);
    const name = cd.buffer.toString('utf8', p + 46, p + 46 + nameLen);
    if (/(^|\/)data\.pkl$/.test(name)) eintrag = { name, methode, groesse: groesseEintrag, lokal };
    p += 46 + nameLen + extraLen + kommentarLen;
  }
  if (!eintrag) return { ok: false, datei: null, fehler: 'kein data.pkl im Archiv' };
  const kopf = await holeTeil(url, eintrag.lokal, eintrag.lokal + 29);
  if (!kopf.ok || !kopf.buffer || kopf.buffer.length < 30) return { ok: false, datei: null, fehler: 'ZIP-Eintrag nicht lesbar' };
  const nameLen = kopf.buffer.readUInt16LE(26);
  const extraLen = kopf.buffer.readUInt16LE(28);
  const start = eintrag.lokal + 30 + nameLen + extraLen;
  const roh = await holeTeil(url, start, start + eintrag.groesse - 1);
  if (!roh.ok || !roh.buffer) return { ok: false, datei: null, fehler: 'Pickle-Daten nicht lesbar' };
  let daten = roh.buffer;
  try {
    if (eintrag.methode === 8) daten = zlib.inflateRawSync(daten);
    else if (eintrag.methode !== 0) return { ok: false, datei: null, fehler: `ZIP-Kompression ${eintrag.methode} nicht unterstützt` };
  } catch {
    return { ok: false, datei: null, fehler: 'Pickle-Daten nicht entpackbar' };
  }
  const ziel = path.join(os.tmpdir(), `dreamrun-${Date.now()}-${Math.random().toString(36).slice(2)}.pkl`);
  fs.writeFileSync(ziel, daten);
  return { ok: true, datei: ziel };
}

function picklescan(datei: string) {
  const res = spawnSync(PICKLESCAN_BIN, ['-p', datei], { encoding: 'utf8', timeout: 120000 });
  const ausgabe = `${res.stdout || ''}${res.stderr || ''}`.trim();
  const infiziert = /Infected files:\s*(\d+)/.exec(ausgabe)?.[1];
  const gefaehrlich = /Dangerous globals:\s*(\d+)/.exec(ausgabe)?.[1];
  return {
    code: res.status ?? 1,
    ausgabe,
    infiziert: infiziert ? Number(infiziert) : null,
    gefaehrlich: gefaehrlich ? Number(gefaehrlich) : null,
  };
}

type ScanErgebnis = { check: Check; roh: string };

async function eigenerScan(
  stackName: string,
  repo: string,
  rev: string,
  datei: string,
  magic: Magic,
  groesse: number,
): Promise<ScanErgebnis> {
  const url = dateiUrl(repo, rev, datei);
  const belegDatei = blobUrl(repo, rev, datei);
  const datum = HEUTE;
  const werkzeug = PICKLESCAN_DA ? `picklescan ${PICKLESCAN_VERSION}` : 'picklescan nicht installiert';

  if (magic !== 'pickle' && magic !== 'zip') {
    return {
      check: {
        id: 'dreamrun_scan',
        status: 'passed',
        detail: `Own scan: ${magic === 'gguf' ? 'GGUF' : magic === 'ggml' ? 'GGML' : magic === 'safetensors' ? 'Safetensors' : 'binary'} file, no pickle payload`,
        evidence: `dreamrun-scan v1 · magic=${magic} · pickle=false · ${datum}`,
        evidenceNote: belegDatei,
        checkedAt: datum,
      },
      roh: `magic=${magic}\nfile=${url}\ntool=dreamrun content scan v1\nresult=no pickle payload\ndate=${datum}\n`,
    };
  }

  if (!PICKLESCAN_DA) {
    return {
      check: {
        id: 'dreamrun_scan',
        status: 'unavailable',
        detail: 'Own pickle scan not run: picklescan is not installed on the verifier',
        evidence: null,
        evidenceNote: 'Install with: pip install picklescan',
        checkedAt: datum,
      },
      roh: `magic=${magic}\ntool=picklescan\nstatus=missing\n`,
    };
  }

  let temp: string | null = null;
  try {
    if (magic === 'zip') {
      const archiv = await zipPickle(url, groesse);
      if (!archiv.ok || !archiv.datei) {
        return {
          check: {
            id: 'dreamrun_scan',
            status: 'unavailable',
            detail: `Own scan could not read the pickle payload (${archiv.fehler || 'unknown error'})`,
            evidence: null,
            evidenceNote: belegDatei,
            checkedAt: datum,
          },
          roh: `tool=${werkzeug}\nmagic=zip\nerror=${archiv.fehler || 'unknown'}\nurl=${url}\n`,
        };
      }
      temp = archiv.datei;
    } else {
      const kopf = await holeTeil(url, 0, 16 * 1024 * 1024 - 1);
      if (!kopf.ok || !kopf.buffer) throw new Error('header not readable');
      temp = path.join(os.tmpdir(), `dreamrun-${stackName}-${Date.now()}.pkl`);
      fs.writeFileSync(temp, kopf.buffer);
    }
    const ergebnis = picklescan(temp);
    fs.writeFileSync(path.join(RAW, `${stackName}-picklescan.txt`), `${werkzeug}\nfile=${url}\n\n${ergebnis.ausgabe}\n`);
    const sauber = ergebnis.code === 0 && ergebnis.infiziert === 0;
    return {
      check: {
        id: 'dreamrun_scan',
        status: sauber ? 'passed' : 'failed',
        detail: sauber
          ? `Own picklescan: no dangerous globals in ${magic === 'zip' ? 'data.pkl inside the archive' : 'the pickle header'}`
          : `Own picklescan reports ${ergebnis.infiziert ?? '?'} infected file(s) and ${ergebnis.gefaehrlich ?? '?'} dangerous global(s)`,
        evidence: `${werkzeug} · infected=${ergebnis.infiziert ?? '?'} · dangerous=${ergebnis.gefaehrlich ?? '?'} · ${datum}`,
        evidenceNote: `${belegDatei} · ${magic === 'zip' ? 'data.pkl extracted via HTTP ranges' : 'first 16 MB scanned'}`,
        checkedAt: datum,
      },
      roh: `tool=${werkzeug}\nmagic=${magic}\nfile=${url}\nexit=${ergebnis.code}\n\n${ergebnis.ausgabe}\n`,
    };
  } catch (problem: any) {
    return {
      check: {
        id: 'dreamrun_scan',
        status: 'unavailable',
        detail: `Own pickle scan failed: ${problem?.message || problem}`,
        evidence: null,
        evidenceNote: belegDatei,
        checkedAt: datum,
      },
      roh: `tool=${werkzeug}\nmagic=${magic}\nurl=${url}\nerror=${problem?.message || problem}\n`,
    };
  } finally {
    if (temp) fs.rmSync(temp, { force: true });
  }
}

async function ggufCheck(stackName: string, repo: string, rev: string, datei: string, magic: Magic): Promise<{ check: Check; roh: string | null }> {
  const url = dateiUrl(repo, rev, datei);
  const beleg = blobUrl(repo, rev, datei);
  if (magic !== 'gguf') {
    return {
      check: { id: 'gguf_metadata', status: 'unavailable', detail: 'Not a GGUF file – no embedded chat template to inspect', evidence: null, checkedAt: HEUTE },
      roh: null,
    };
  }
  const kopf = await holeTeil(url, 0, 4 * 1024 * 1024 - 1);
  const gguf = kopf.ok && kopf.buffer ? leseGguf(kopf.buffer) : null;
  if (!gguf) {
    return {
      check: { id: 'gguf_metadata', status: 'unavailable', detail: 'GGUF header could not be read from the repository', evidence: null, checkedAt: HEUTE },
      roh: `url=${url}\nstatus=${kopf.status}\n`,
    };
  }
  const roh = `${JSON.stringify({ url, version: gguf.version, tensors: gguf.tensors, metadataPairs: gguf.paare, complete: gguf.vollstaendig, metadata: gguf.meta, chatTemplate: gguf.template }, null, 1)}\n`;
  if (gguf.template === null) {
    return {
      check: {
        id: 'gguf_metadata',
        status: 'passed',
        detail: `GGUF v${gguf.version}: ${gguf.paare} metadata entries, no embedded chat template`,
        evidence: `GGUF v${gguf.version} · ${gguf.paare} metadata entries · template=none`,
        evidenceNote: beleg,
        checkedAt: HEUTE,
      },
      roh,
    };
  }
  const treffer = templatePruefen(gguf.template);
  return {
    check: {
      id: 'gguf_metadata',
      status: treffer.length ? 'failed' : 'passed',
      detail: treffer.length
        ? `GGUF chat template contains suspicious expressions: ${treffer.join(', ')}`
        : `GGUF v${gguf.version}: ${gguf.paare} metadata entries, chat template checked (${gguf.template.length} characters)`,
      evidence: `GGUF v${gguf.version} · template=${gguf.template.length} chars · suspicious=${treffer.length ? treffer.join('|') : 'none'}`,
      evidenceNote: beleg,
      checkedAt: HEUTE,
    },
    roh,
  };
}

// --- Hilfen ----------------------------------------------------------------
function blobUrl(repo: string, rev: string, datei: string) {
  return `https://huggingface.co/${repo}/blob/${rev}/${datei}`;
}

function commitUrl(repo: string, rev: string) {
  return `https://huggingface.co/${repo}/commit/${rev}`;
}

function istRevision(rev: unknown) {
  return typeof rev === 'string' && /^[0-9a-f]{40}$/.test(rev);
}

// base_model kann String, Liste oder Liste von Objekten sein.
function baseModelAus(card: any): string | null {
  const roh = card?.base_model;
  const kandidaten: any[] = Array.isArray(roh) ? roh : roh ? [roh] : [];
  for (const eintrag of kandidaten) {
    if (typeof eintrag === 'string' && eintrag.includes('/')) return eintrag;
    if (eintrag && typeof eintrag === 'object' && typeof eintrag.repo_id === 'string') return eintrag.repo_id;
  }
  return null;
}

function lizenzNameAus(card: any, tags: string[] | undefined): string | null {
  if (card?.license_name) return String(card.license_name);
  if (card?.license) return String(card.license);
  const tag = (tags || []).find((t) => String(t).startsWith('license:'));
  return tag ? String(tag).replace('license:', '') : null;
}

const LIZENZ_DATEI = /^(license|licence)(\.|-|_|$)/i;

// Offizielle Lizenzseiten für Lizenzen, die im Repository keine Lizenzdatei
// mitliefern.
const OFFIZIELLE_LIZENZ: Record<string, string> = {
  gemma: 'https://ai.google.dev/gemma/terms',
  gemma2: 'https://ai.google.dev/gemma/terms',
  gemma3: 'https://ai.google.dev/gemma/terms',
  'gemma-3': 'https://ai.google.dev/gemma/terms',
  'apache-2.0': 'https://www.apache.org/licenses/LICENSE-2.0',
  'mit': 'https://opensource.org/license/mit',
  'bsd': 'https://opensource.org/license/bsd-3-clause',
  'bsd-3-clause': 'https://opensource.org/license/bsd-3-clause',
  'bsd-2-clause': 'https://opensource.org/license/bsd-2-clause',
  'gpl-3.0': 'https://www.gnu.org/licenses/gpl-3.0.html',
  'agpl-3.0': 'https://www.gnu.org/licenses/agpl-3.0.html',
  'lgpl-3.0': 'https://www.gnu.org/licenses/lgpl-3.0.html',
  'unlicense': 'https://unlicense.org/',
  'cc0-1.0': 'https://creativecommons.org/publicdomain/zero/1.0/',
  'cc-by-4.0': 'https://creativecommons.org/licenses/by/4.0/',
  'cc-by-sa-4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
  'cc-by-nc-4.0': 'https://creativecommons.org/licenses/by-nc/4.0/',
  'cc-by-nc-sa-4.0': 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
  'cc-by-nc-nd-4.0': 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
  'creativeml-openrail-m': 'https://huggingface.co/spaces/CompVis/stable-diffusion-license',
  'openrail': 'https://huggingface.co/spaces/CompVis/stable-diffusion-license',
  'openrail++': 'https://huggingface.co/spaces/CompVis/stable-diffusion-license',
  'bigcode-openrail-m': 'https://huggingface.co/spaces/bigcode/bigcode-model-license-agreement',
  llama2: 'https://ai.meta.com/llama/license/',
  llama3: 'https://llama.meta.com/llama3/license/',
  'llama3.1': 'https://llama.meta.com/llama3_1/license/',
  'llama3.2': 'https://llama.meta.com/llama3_2/license/',
  'llama3.3': 'https://llama.meta.com/llama3_3/license/',
  'nvidia-open-model-license': 'https://www.nvidia.com/en-us/agreements/enterprise-software/nvidia-open-model-license/',
  mnpl: 'https://mistral.ai/licenses/MNPL-0.1.md',
};

// Hugging-Face-Links immer auf den Commit festnageln, nie auf "main".
function pinneHfLink(link: string | null | undefined, sha: string | null | undefined) {
  if (!link) return null;
  if (!sha || !/^https:\/\/huggingface\.co\//.test(link)) return link;
  return link.replace(/\/(blob|resolve)\/(?:main|master)\//, `/$1/${sha}/`);
}

function lizenzDateiAus(siblings: any[] | undefined): string | null {
  if (!Array.isArray(siblings)) return null;
  for (const datei of siblings) {
    const name = String(datei?.rfilename || datei?.path || '');
    if (name.includes('/')) continue;
    if (LIZENZ_DATEI.test(name) || /^copying$/i.test(name)) return name;
  }
  return null;
}

const OHNE_EINSCHRAENKUNG = [
  'apache-2.0', 'apache2', 'mit', 'bsd', 'bsd-3-clause', 'bsd-2-clause', 'cc-by-4.0',
  'cc-by-sa-4.0', 'cc0-1.0', 'unlicense', 'agpl-3.0', 'lgpl-3.0', 'gpl-3.0', 'artistic-2.0',
];
// Nutzung erlaubt, aber mit Auflagen (Attribution, Nutzungsgrenzen, Registrierung).
const MIT_AUFLAGEN = [
  'llama2', 'llama3', 'llama3.1', 'llama3.2', 'llama3.3', 'llama4', 'gemma', 'gemma2',
  'gemma3', 'gemma-3', 'falcon-llm-license', 'mrl', 'nvidia-open-model-license',
  'creativeml-openrail-m', 'openrail', 'openrail++', 'bigcode-openrail-m',
  'tencent-hunyuan-community', 'tongyi-qianwen', 'deepseek-license', 'glm-4',
];
const NICHT_KOMMERZIELL = [
  'cc-by-nc-4.0', 'cc-by-nc-sa-4.0', 'cc-by-nc-nd-4.0', 'cc-by-nc-3.0',
  'exaone', 'qwen-research', 'mnpl',
];

function gewerblichFuer(lizenz: string | null): Gewerblich {
  const l = String(lizenz || '').toLowerCase().trim();
  if (!l || l === 'other' || l === 'unknown' || l === 'unbekannt' || l === 'custom') return 'pruefen';
  // Namen und Schreibweisen, die gewerbliche Nutzung ausschließen. "research"
  // und "non-commercial"/"non-production" sind die üblichen Signale.
  if (NICHT_KOMMERZIELL.includes(l) || /non[-_ ]?(commercial|production)|cc[-_ ]?by[-_ ]?nc|nc[-_]?(sa|nd|\d)/.test(l) || /research/.test(l)) return 'nein';
  if (MIT_AUFLAGEN.some((eintrag) => l === eintrag || l.startsWith(`${eintrag}-`))) return 'ja-mit-auflagen';
  if (OHNE_EINSCHRAENKUNG.some((eintrag) => l === eintrag)) return 'ja';
  return 'pruefen';
}

function formatCheck(datei: string | null, repo: string, rev: string, magic: Magic): Check {
  const endung = path.extname(String(datei || '')).toLowerCase();
  const link = datei ? blobUrl(repo, rev, datei) : null;
  if (!datei) {
    return { id: 'format', status: 'unavailable', detail: 'No file format recorded', evidence: null, checkedAt: HEUTE };
  }
  if (!endung) {
    return { id: 'format', status: 'unavailable', detail: 'No file format recorded', evidence: link, evidenceNote: `magic=${magic}`, checkedAt: HEUTE };
  }
  if (magic === 'zip' || magic === 'pickle') {
    return {
      id: 'format',
      status: 'failed',
      detail: `Pickle container (${magic === 'zip' ? 'Torch ZIP' : 'pickle protocol'}) in a ${endung} file – loading it can execute code`,
      evidence: link,
      evidenceNote: `magic=${magic}`,
      checkedAt: HEUTE,
    };
  }
  if (magic === 'leer') {
    return { id: 'format', status: 'unavailable', detail: 'File header could not be read', evidence: link, checkedAt: HEUTE };
  }
  const sicher: Record<string, string> = {
    gguf: 'GGUF',
    ggml: 'GGML',
    safetensors: 'Safetensors',
    numpy: 'NumPy array',
    json: 'JSON',
  };
  if (sicher[magic]) {
    return {
      id: 'format',
      status: 'passed',
      detail: `${sicher[magic]} container – not a pickle format`,
      evidence: link,
      evidenceNote: `magic=${magic}`,
      checkedAt: HEUTE,
    };
  }
  return {
    id: 'format',
    status: 'passed',
    detail: `Binary ${endung} file without a pickle or ZIP signature`,
    evidence: link,
    evidenceNote: `magic=${magic}`,
    checkedAt: HEUTE,
  };
}

// --- Lizenz des Originalmodells -------------------------------------------
type BasisInfo = { repo: string; lizenz: string | null; link: string | null; sha: string | null; gelesen: boolean };
const basisCache = new Map<string, BasisInfo>();

async function basisModell(repo: string): Promise<BasisInfo> {
  if (basisCache.has(repo)) return basisCache.get(repo)!;
  const info = await hole(`https://huggingface.co/api/models/${repo}`);
  let ergebnis: BasisInfo = { repo, lizenz: null, link: null, sha: null, gelesen: info.ok };
  if (info.ok && info.body) {
    const karte = info.body.cardData || {};
    const name = lizenzNameAus(karte, info.body.tags);
    const datei = lizenzDateiAus(info.body.siblings);
    const sha = typeof info.body.sha === 'string' ? info.body.sha : null;
    // Die LICENSE-Datei im Repo, festgehalten am Commit, ist der beste Beleg;
    // sonst die offizielle Lizenzseite des Anbieters.
    const link = datei
      ? pinneHfLink(`https://huggingface.co/${repo}/blob/main/${datei}`, sha)
      : pinneHfLink(karte.license_link ? String(karte.license_link) : null, sha) ||
        (name ? OFFIZIELLE_LIZENZ[String(name).toLowerCase()] || null : null);
    ergebnis = { repo, lizenz: name, link, sha, gelesen: true };
  }
  basisCache.set(repo, ergebnis);
  return ergebnis;
}

// --- ein Stack -------------------------------------------------------------
async function pruefeStack(stack: any) {
  const fakten = stack.fakten;
  if (!fakten || !fakten.repo) {
    stack.verifikation = 'nicht-geprueft';
    return { name: stack.name, checks: [] as Check[] };
  }
  const repo = String(fakten.repo);
  const rev = istRevision(fakten.revision) ? String(fakten.revision) : 'main';
  const treeUrl = `https://huggingface.co/api/models/${repo}/tree/${rev}?recursive=true`;
  const modelUrl = `https://huggingface.co/api/models/${repo}?securityStatus=true`;

  const [tree, model] = await Promise.all([hole(treeUrl), hole(modelUrl)]);

  // --- Dateien und Prüfsumme ---------------------------------------------
  const dateien: { datei: string; sha256: string; bytes: number }[] = [];
  if (tree.ok && Array.isArray(tree.body)) {
    for (const eintrag of tree.body) {
      if (eintrag.type !== 'file' || !eintrag.lfs || !eintrag.lfs.oid) continue;
      const endung = path.extname(String(eintrag.path)).toLowerCase();
      if (!['.gguf', '.safetensors', '.ggml', '.bin', '.pt', '.pth', '.pkl', '.onnx'].includes(endung)) continue;
      dateien.push({ datei: eintrag.path, sha256: eintrag.lfs.oid, bytes: eintrag.size });
    }
  }
  const haupt = dateien.find((d) => d.datei === fakten.datei) || (dateien.length === 1 ? dateien[0] : null);

  // --- Dateiinhalt, eigener Scan und GGUF-Metadaten -----------------------
  const scanDateiName = haupt?.datei || String(fakten.datei || '');
  const scanGroesse = haupt?.bytes || Math.round(Number(fakten.groesseGb || 0) * 1073741824);
  const kopf = scanDateiName ? await holeTeil(dateiUrl(repo, rev, scanDateiName), 0, 63) : null;
  const magic = magicAus(kopf?.buffer ?? null);
  const [eigener, gguf] = scanDateiName && rev !== 'main'
    ? await Promise.all([
        eigenerScan(stack.name, repo, rev, scanDateiName, magic, scanGroesse),
        ggufCheck(stack.name, repo, rev, scanDateiName, magic),
      ])
    : [
        {
          check: { id: 'dreamrun_scan', status: 'unavailable', detail: 'No pinned model file to scan', evidence: null, checkedAt: HEUTE } as Check,
          roh: '',
        },
        {
          check: { id: 'gguf_metadata', status: 'unavailable', detail: 'No pinned model file to inspect', evidence: null, checkedAt: HEUTE } as Check,
          roh: null,
        },
      ];
  if (gguf.roh) fs.writeFileSync(path.join(RAW, `${stack.name}-gguf.json`), gguf.roh);

  // --- Karte, Scan, Originalmodell ---------------------------------------
  const karte = (model.ok && model.body?.cardData) || {};
  const tags = (model.ok && model.body?.tags) || [];
  const gated = typeof model.body?.gated === 'boolean' ? model.body.gated : Boolean(fakten.gated);
  const basisName = baseModelAus(karte);
  const basis = basisName && basisName.toLowerCase() !== repo.toLowerCase() ? await basisModell(basisName) : null;

  const uploaderLizenz = lizenzNameAus(karte, tags) || fakten.lizenz || null;
  const lizenz = basis?.lizenz || uploaderLizenz;
  const modelSha = typeof model.body?.sha === 'string' ? model.body.sha : istRevision(fakten.revision) ? String(fakten.revision) : null;
  const lizenzDatei = lizenzDateiAus(tree.ok && Array.isArray(tree.body) ? tree.body : undefined);
  const roheLizenzUrl = karte.license_link ? String(karte.license_link) : null;
  // Offizielle Lizenzseiten bleiben wie sie sind; Hugging-Face-Dateien werden
  // auf den Commit festgelegt, damit der Link nicht auf "main" zeigt.
  const uploaderLink = roheLizenzUrl && !/^https:\/\/huggingface\.co\//.test(roheLizenzUrl)
    ? roheLizenzUrl
    : lizenzDatei
      ? pinneHfLink(`https://huggingface.co/${repo}/blob/main/${lizenzDatei}`, modelSha)
      : pinneHfLink(roheLizenzUrl, modelSha);
  const lizenzLink =
    (basis && basis.link) ||
    uploaderLink ||
    (lizenz ? OFFIZIELLE_LIZENZ[String(lizenz).toLowerCase()] : null) ||
    null;

  // --- Sicherheitsscan ----------------------------------------------------
  const status = (model.ok && model.body?.securityRepoStatus) || null;
  const scanDatei = haupt?.datei || fakten.datei || '';
  let scanCheck: Check;
  if (status && status.scansDone === true) {
    const probleme: any[] = Array.isArray(status.filesWithIssues) ? status.filesWithIssues : [];
    if (probleme.length) {
      const erste = probleme[0];
      const datei = typeof erste === 'string' ? erste : erste?.path || erste?.file || scanDatei;
      scanCheck = {
        id: 'hf_security_scan',
        status: 'failed',
        detail: `Hugging Face scan reports issues in ${probleme.map((p) => (typeof p === 'string' ? p : p?.path || p?.file)).join(', ')}`,
        evidence: datei ? blobUrl(repo, rev, datei) : treeUrl,
        evidenceNote: `securityRepoStatus: ${JSON.stringify({ scansDone: true, filesWithIssues: probleme.length })}`,
        checkedAt: HEUTE,
      };
    } else {
      scanCheck = {
        id: 'hf_security_scan',
        status: 'passed',
        detail: 'Hugging Face security scan completed – no issues found',
        evidence: scanDatei ? blobUrl(repo, rev, scanDatei) : treeUrl,
        evidenceNote: 'securityRepoStatus: {"scansDone":true,"filesWithIssues":[]}',
        checkedAt: HEUTE,
      };
    }
  } else {
    scanCheck = {
      id: 'hf_security_scan',
      status: 'unavailable',
      detail: status
        ? 'Hugging Face has not finished a scan for this repository yet'
        : 'No securityRepoStatus in the Hub API response',
      evidence: null,
      evidenceNote: status ? `securityRepoStatus: ${JSON.stringify(status)}` : null,
      checkedAt: HEUTE,
    };
  }

  // --- Lizenz-Check -------------------------------------------------------
  const gewerblich = gewerblichFuer(lizenz);
  let lizenzCheck: Check;
  if (!lizenz || gewerblich === 'pruefen') {
    lizenzCheck = {
      id: 'license',
      status: 'warning',
      detail: `Licence needs checking (${lizenz || 'unknown'}) – read the licence text before use`,
      evidence: lizenzLink,
      evidenceNote: basis ? `base model: ${basis.repo}` : null,
      checkedAt: HEUTE,
    };
  } else if (!lizenzLink) {
    lizenzCheck = {
      id: 'license',
      status: 'warning',
      detail: `Licence ${lizenz} detected but no original licence link available`,
      evidence: null,
      checkedAt: HEUTE,
    };
  } else {
    lizenzCheck = {
      id: 'license',
      status: 'passed',
      detail: `${lizenz} – licence of the ${basis?.lizenz ? `base model ${basis.repo}` : 'uploaded model'}`,
      evidence: lizenzLink,
      evidenceNote: basis ? `base model: ${basis.repo}` : null,
      checkedAt: HEUTE,
    };
  }

  const checks: Check[] = [
    formatCheck(scanDateiName || null, repo, rev, magic),
    scanCheck,
    eigener.check,
    gguf.check,
    haupt
      ? { id: 'checksum', status: 'passed', detail: `SHA256 of ${haupt.datei} from the LFS metadata`, evidence: haupt.sha256, checkedAt: HEUTE }
      : { id: 'checksum', status: 'unavailable', detail: 'No LFS checksum available from the Hub API', evidence: null, checkedAt: HEUTE },
    lizenzCheck,
    istRevision(fakten.revision)
      ? {
          id: 'revision_pinned',
          status: 'passed',
          detail: `Revision ${String(fakten.revision).slice(0, 12)} pinned`,
          evidence: commitUrl(repo, String(fakten.revision)),
          checkedAt: HEUTE,
        }
      : {
          id: 'revision_pinned',
          status: 'failed',
          detail: 'Revision not pinned – the branch can move',
          evidence: null,
          checkedAt: HEUTE,
        },
  ];

  // Ohne Beleg kein "passed".
  for (const check of checks) {
    if (check.status === 'passed' && !check.evidence) {
      check.status = 'unavailable';
      check.detail = `${check.detail} – no evidence recorded`;
    }
  }

  const accelerators = abgeleiteteAccelerators(stack);
  const gewicht = Number(fakten.groesseGb || 0);
  const minSpeicherGb = Math.max(1, Math.ceil(gewicht * 1.35 + 1));
  const minVramGb = Math.max(0, Math.ceil(gewicht * 1.35 + 0.5));
  const empfohlenGb = empfohleneGroesse(minSpeicherGb);

  // Regel: alle verfügbaren Checks bestanden und mindestens einer der beiden
  // Scans (Hugging Face oder eigener Scan) bestanden. Nicht verfügbare Checks
  // blockieren nicht, ein fehlgeschlagener oder offener Check schon.
  const verfuegbar = checks.filter((c) => c.status !== 'unavailable');
  const scanBestanden = checks.some(
    (c) => (c.id === 'hf_security_scan' || c.id === 'dreamrun_scan') && c.status === 'passed',
  );
  let verifikation: string;
  if (checks.some((c) => c.status === 'failed')) verifikation = 'risiko';
  else if (verfuegbar.length > 0 && verfuegbar.every((c) => c.status === 'passed') && scanBestanden) verifikation = 'geprueft';
  else if (verfuegbar.length > 0) verifikation = 'teilweise';
  else verifikation = 'nicht-geprueft';

  stack.fakten = {
    ...fakten,
    lizenz,
    lizenzLink,
    lizenzHinweis: gewerblich === 'pruefen' || gewerblich === 'ja-mit-auflagen',
    baseModel: basis?.repo || null,
    baseModelLizenz: basis?.lizenz || null,
    gewerblich,
    gated,
    sha256: haupt ? haupt.sha256 : null,
    sha256Dateien: dateien,
    accelerators,
    minSpeicherGb,
    minVramGb,
    empfohlenGb,
    geprueftAm: HEUTE,
    verification: { checkedAt: HEUTE, checks },
  };
  stack.hardware = geraeteAusAccelerators(accelerators);
  stack.ram = minSpeicherGb;
  stack.vram = minVramGb;
  stack.verifikation = verifikation;

  // --- Rohantworten für die Nachvollziehbarkeit ---------------------------
  fs.writeFileSync(
    path.join(RAW, `${stack.name}.json`),
    `${JSON.stringify(
      {
        stack: stack.name,
        repo,
        revision: rev,
        fetchedAt: new Date().toISOString(),
        requests: {
          tree: { url: treeUrl, status: tree.status, ok: tree.ok, response: tree.body },
          model: { url: modelUrl, status: model.status, ok: model.ok, response: model.body },
          content: { url: scanDateiName ? dateiUrl(repo, rev, scanDateiName) : null, magic, headerStatus: kopf?.status ?? null },
          ownScan: { tool: PICKLESCAN_DA ? `picklescan ${PICKLESCAN_VERSION}` : null, result: eigener.check, raw: eigener.roh },
          gguf: gguf.check,
          baseModel: basisName
            ? { url: `https://huggingface.co/api/models/${basisName}`, cached: basisCache.has(basisName), resolved: basis }
            : null,
        },
      },
      null,
      1,
    )}\n`,
  );

  return { name: stack.name, checks };
}

const GROESSEN = [8, 16, 32, 64, 128, 256];
function empfohleneGroesse(minRam: number) {
  const ziel = minRam + 4;
  return GROESSEN.find((g) => g >= ziel) ?? GROESSEN[GROESSEN.length - 1];
}

function abgeleiteteAccelerators(stack: any): string[] {
  const vorhanden: string[] = Array.isArray(stack.fakten?.accelerators) ? [...stack.fakten.accelerators] : [];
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

function geraeteAusAccelerators(accelerators: string[]) {
  const namen: string[] = [];
  if (accelerators.includes('apple-metal')) namen.push('Mac Apple Silicon');
  if (accelerators.includes('nvidia-cuda')) namen.push('NVIDIA');
  if (accelerators.includes('cpu')) namen.push('nur CPU');
  return namen;
}

// --- Durchlauf -------------------------------------------------------------
fs.mkdirSync(RAW, { recursive: true });
const ergebnisse: { name: string; checks: Check[] }[] = [];
let index = 0;
let fehler = 0;

async function arbeiter() {
  while (index < arbeiten.length) {
    const aktuell = arbeiten[index++];
    try {
      ergebnisse.push(await pruefeStack(aktuell));
      process.stdout.write(`\r${ergebnisse.length}/${arbeiten.length} geprüft`);
    } catch (problem: any) {
      fehler++;
      console.error(`\n${aktuell.name}: ${problem?.message || problem}`);
    }
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, arbeiter));
process.stdout.write('\n');

fs.writeFileSync(DATA, `${JSON.stringify(alle, null, 2)}\n`);

// dream.yaml, README, Startskripte und ZIPs neu erzeugen, dann bundles.json.
execFileSync('node', ['scripts/generate-bundles.mjs'], { cwd: ROOT, stdio: 'inherit' });
execFileSync('node', ['scripts/bundles.mjs'], { cwd: ROOT, stdio: 'inherit' });

const nachher = { verifikation: {} as Record<string, number>, checks: {} as Record<string, number> };
for (const stack of alle) {
  nachher.verifikation[stack.verifikation || 'nicht-geprueft'] = (nachher.verifikation[stack.verifikation || 'nicht-geprueft'] || 0) + 1;
  for (const check of stack.fakten?.verification?.checks || []) {
    nachher.checks[check.status] = (nachher.checks[check.status] || 0) + 1;
  }
}

console.log('\nPrüfstatus vorher: ', JSON.stringify(vorher.verifikation));
console.log('Prüfstatus nachher:', JSON.stringify(nachher.verifikation));
console.log('Checks vorher:     ', JSON.stringify(vorher.checks));
console.log('Checks nachher:    ', JSON.stringify(nachher.checks));
if (fehler) console.log(`Stacks mit Fehler: ${fehler}`);

const ohneScan = alle.filter((s) => (s.fakten?.verification?.checks || []).some((c: any) => c.id === 'hf_security_scan' && c.status === 'unavailable'));
console.log(`Scan ohne Ergebnis: ${ohneScan.length}`);
const mitScan = alle.filter((s) => (s.fakten?.verification?.checks || []).some((c: any) => c.id === 'hf_security_scan' && c.status !== 'unavailable'));
console.log(`Scan mit Ergebnis:  ${mitScan.length}`);
const pruefen = alle.filter((s) => s.fakten?.gewerblich === 'pruefen').map((s) => s.name);
const nein = alle.filter((s) => s.fakten?.gewerblich === 'nein').map((s) => s.name);
console.log(`Gewerbliche Nutzung prüfen (${pruefen.length}): ${pruefen.join(', ')}`);
console.log(`Gewerbliche Nutzung nein (${nein.length}): ${nein.join(', ')}`);
