// Liest die Bundle-Ordner unter public/downloads und schreibt die Angaben nach
// data/bundles.json. So brauchen die Stack-Seiten zur Laufzeit kein Dateisystem.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(process.cwd(), 'public', 'downloads');
const ZIEL = path.join(process.cwd(), 'data', 'bundles.json');

function sprache(name) {
  if (name.endsWith('.yaml') || name.endsWith('.yml')) return 'YAML';
  if (name.endsWith('.sh')) return 'Shell';
  if (name.endsWith('.ps1')) return 'PowerShell';
  if (name.endsWith('.py')) return 'Python';
  if (name.endsWith('.md')) return 'Markdown';
  return 'Text';
}

const ergebnis = {};
if (fs.existsSync(ROOT)) {
  for (const slug of fs.readdirSync(ROOT).sort()) {
    const dir = path.join(ROOT, slug);
    if (!fs.statSync(dir).isDirectory()) continue;
    const dateien = fs.readdirSync(dir).filter((name) => !name.endsWith('.zip') && fs.statSync(path.join(dir, name)).isFile());
    const zipDatei = path.join(dir, `${slug}.zip`);
    ergebnis[slug] = {
      files: dateien
        .map((name) => ({ name, bytes: fs.statSync(path.join(dir, name)).size }))
        .sort((a, b) => a.name.localeCompare(b.name)),
      zip: fs.existsSync(zipDatei) ? { name: `${slug}.zip`, bytes: fs.statSync(zipDatei).size } : null,
      sources: dateien.map((name) => ({
        pfad: name,
        sprache: sprache(name),
        code: fs.readFileSync(path.join(dir, name), 'utf8'),
      })),
    };
  }
}

fs.writeFileSync(ZIEL, `${JSON.stringify(ergebnis, null, 1)}\n`);
console.log(`bundles.json: ${Object.keys(ergebnis).length} Bundles`);
