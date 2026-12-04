import { getCloudflareContext } from '@opennextjs/cloudflare';

export type Konto = {
  id: string;
  email: string;
  name: string;
  created_at: string;
};

export type Profil = {
  user_id: string;
  handle: string;
  name: string;
  bio: string;
  link: string;
  created_at: string;
  updated_at: string;
};

export type Upload = {
  id: string;
  user_id: string;
  title: string;
  description: string;
  filename: string;
  content_type: string;
  size: number;
  r2_key: string;
  created_at: string;
};

type D1Statement = {
  bind(...values: unknown[]): D1Statement;
  first<T>(): Promise<T | null>;
  all<T>(): Promise<{ results: T[] }>;
  run(): Promise<unknown>;
};

export type D1 = {
  prepare(sql: string): D1Statement;
  batch(statements: D1Statement[]): Promise<unknown>;
};

export type R2 = {
  put(
    key: string,
    value: ArrayBuffer,
    options?: { httpMetadata?: { contentType?: string } },
  ): Promise<unknown>;
  get(key: string): Promise<{ body: unknown } | null>;
  delete(key: string): Promise<void>;
};

export async function datenbank() {
  const { env } = await getCloudflareContext({ async: true });
  const { DB } = env as unknown as { DB?: D1 };
  if (!DB) throw new Error('Cloudflare-Binding DB fehlt');
  return DB;
}

export async function bindings() {
  const { env } = await getCloudflareContext({ async: true });
  const { DB, FILES } = env as unknown as { DB?: D1; FILES?: R2 };
  if (!DB || !FILES) throw new Error('Cloudflare-Bindings DB/FILES fehlen');
  return { DB, FILES };
}

const schema = [
  `CREATE TABLE IF NOT EXISTS konten (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL DEFAULT '',
    passwort_hash TEXT NOT NULL,
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS sitzungen (
    token_hash TEXT PRIMARY KEY,
    konto_id TEXT NOT NULL,
    expires_at TEXT NOT NULL,
    created_at TEXT NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS sitzungen_konto ON sitzungen (konto_id)`,
  `CREATE TABLE IF NOT EXISTS profiles (
    user_id TEXT PRIMARY KEY,
    handle TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    bio TEXT NOT NULL DEFAULT '',
    link TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS uploads (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    filename TEXT NOT NULL,
    content_type TEXT NOT NULL,
    size INTEGER NOT NULL,
    r2_key TEXT NOT NULL,
    created_at TEXT NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS uploads_user_created ON uploads (user_id, created_at DESC)`,
  `CREATE TABLE IF NOT EXISTS login_versuche (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    art TEXT NOT NULL,
    ip TEXT NOT NULL,
    email TEXT NOT NULL,
    created_at TEXT NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS login_versuche_zeit ON login_versuche (created_at)`,
];

let schemaPromise: Promise<void> | null = null;

export function ensureSchema(db: D1) {
  if (!schemaPromise) {
    schemaPromise = db
      .batch(schema.map((sql) => db.prepare(sql)))
      .then(() => undefined)
      .catch((error: unknown) => {
        schemaPromise = null;
        throw error;
      });
  }
  return schemaPromise;
}

export async function kontoPerEmail(db: D1, email: string) {
  return db
    .prepare('SELECT id, email, name, created_at, passwort_hash FROM konten WHERE email = ?')
    .bind(email)
    .first<Konto & { passwort_hash: string }>();
}

export async function kontoAnlegen(
  db: D1,
  konto: { id: string; email: string; name: string; passwort_hash: string; created_at: string },
) {
  await db
    .prepare('INSERT INTO konten (id, email, name, passwort_hash, created_at) VALUES (?, ?, ?, ?, ?)')
    .bind(konto.id, konto.email, konto.name, konto.passwort_hash, konto.created_at)
    .run();
}

export async function sitzungSpeichern(db: D1, tokenHash: string, kontoId: string, expiresAt: string) {
  await db
    .prepare('INSERT INTO sitzungen (token_hash, konto_id, expires_at, created_at) VALUES (?, ?, ?, ?)')
    .bind(tokenHash, kontoId, expiresAt, new Date().toISOString())
    .run();
}

export async function kontoPerSitzung(db: D1, tokenHash: string, jetzt: string) {
  return db
    .prepare(
      `SELECT k.id, k.email, k.name, k.created_at
       FROM sitzungen s JOIN konten k ON k.id = s.konto_id
       WHERE s.token_hash = ? AND s.expires_at > ?`,
    )
    .bind(tokenHash, jetzt)
    .first<Konto>();
}

export async function sitzungEntfernen(db: D1, tokenHash: string) {
  await db.prepare('DELETE FROM sitzungen WHERE token_hash = ?').bind(tokenHash).run();
}

export async function alteSitzungenEntfernen(db: D1, jetzt: string) {
  await db.prepare('DELETE FROM sitzungen WHERE expires_at <= ?').bind(jetzt).run();
}

export async function profilFuerNutzer(db: D1, userId: string) {
  return db.prepare('SELECT * FROM profiles WHERE user_id = ?').bind(userId).first<Profil>();
}

export async function profilPerHandle(db: D1, handle: string) {
  return db.prepare('SELECT * FROM profiles WHERE handle = ?').bind(handle).first<Profil>();
}

export async function uploadsFuerNutzer(db: D1, userId: string) {
  const result = await db
    .prepare('SELECT * FROM uploads WHERE user_id = ? ORDER BY created_at DESC')
    .bind(userId)
    .all<Upload>();
  return result.results;
}

export async function anzahlUploads(db: D1, userId: string) {
  const row = await db.prepare('SELECT COUNT(*) AS n FROM uploads WHERE user_id = ?').bind(userId).first<{ n: number }>();
  return row?.n ?? 0;
}
