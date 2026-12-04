import { cookies } from 'next/headers';
import { datenbank, ensureSchema, kontoPerSitzung, sitzungSpeichern, type D1, type Konto } from './db';

export const SITZUNGS_COOKIE = 'dream_sitzung';
export const SITZUNGSDAUER = 60 * 60 * 24 * 30;
// Cloudflare Web Crypto unterstützt PBKDF2 nur bis 100.000 Iterationen.
// Das ist das langsamste dort verfügbare Verfahren; scrypt steht Workers nicht zur Verfügung.
const ITERATIONEN = 100_000;

// Höchstens fünf Anmelde- oder Registrierversuche je IP und E-Mail in 15 Minuten.
export const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_FENSTER_MS = 15 * 60 * 1000;

const encoder = new TextEncoder();

function zuBase64(bytes: Uint8Array) {
  let text = '';
  for (const byte of bytes) text += String.fromCharCode(byte);
  return btoa(text);
}

function ausBase64(wert: string) {
  const text = atob(wert);
  const bytes = new Uint8Array(text.length);
  for (let i = 0; i < text.length; i += 1) bytes[i] = text.charCodeAt(i);
  return bytes;
}

export function zufall(laenge: number) {
  const bytes = new Uint8Array(laenge);
  crypto.getRandomValues(bytes);
  return zuBase64(bytes).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export async function passwortHashen(passwort: string, salzBase64?: string) {
  const salz = salzBase64 ? ausBase64(salzBase64) : crypto.getRandomValues(new Uint8Array(16));
  const schluessel = await crypto.subtle.importKey('raw', encoder.encode(passwort), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: salz, iterations: ITERATIONEN, hash: 'SHA-256' },
    schluessel,
    256,
  );
  return `pbkdf2$${ITERATIONEN}$${zuBase64(salz)}$${zuBase64(new Uint8Array(bits))}`;
}

function gleich(a: string, b: string) {
  if (a.length !== b.length) return false;
  let unterschied = 0;
  for (let i = 0; i < a.length; i += 1) unterschied |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return unterschied === 0;
}

export async function passwortPruefen(passwort: string, gespeichert: string) {
  const [, , salz] = gespeichert.split('$');
  if (!salz) return false;
  return gleich(await passwortHashen(passwort, salz), gespeichert);
}

export async function tokenHashen(token: string) {
  const bits = await crypto.subtle.digest('SHA-256', encoder.encode(token));
  return Array.from(new Uint8Array(bits))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

export function emailGueltig(email: string) {
  return email.length <= 200 && /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email);
}

export function passwortGueltig(passwort: string) {
  return passwort.length >= 10 && passwort.length <= 128;
}

// Sitzungs-Cookie immer HttpOnly, Secure, SameSite=Lax und für die ganze Seite.
export function sitzungsCookie(token: string) {
  return `${SITZUNGS_COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${SITZUNGSDAUER}`;
}

export function leererSitzungsCookie() {
  return `${SITZUNGS_COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;
}

export function istJson(request: Request) {
  const typ = (request.headers.get('content-type') ?? '').split(';')[0].trim().toLowerCase();
  return typ === 'application/json';
}

export function istMultipart(request: Request) {
  const typ = (request.headers.get('content-type') ?? '').split(';')[0].trim().toLowerCase();
  return typ === 'multipart/form-data';
}

export function clientIp(request: Request) {
  const weitergeleitet = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  return request.headers.get('cf-connecting-ip')?.trim() || weitergeleitet || 'unbekannt';
}

export async function rateLimitPruefen(db: D1, art: string, ip: string, email: string) {
  const grenze = new Date(Date.now() - RATE_LIMIT_FENSTER_MS).toISOString();
  const zeile = await db
    .prepare(
      'SELECT COUNT(*) AS n FROM login_versuche WHERE art = ? AND created_at > ? AND (ip = ? OR email = ?)',
    )
    .bind(art, grenze, ip, email)
    .first<{ n: number }>();
  return (zeile?.n ?? 0) < RATE_LIMIT_MAX;
}

export async function rateLimitErfassen(db: D1, art: string, ip: string, email: string) {
  const grenze = new Date(Date.now() - RATE_LIMIT_FENSTER_MS).toISOString();
  await db.batch([
    db.prepare('DELETE FROM login_versuche WHERE created_at <= ?').bind(grenze),
    db
      .prepare('INSERT INTO login_versuche (art, ip, email, created_at) VALUES (?, ?, ?, ?)')
      .bind(art, ip, email, new Date().toISOString()),
  ]);
}

// Legt eine neue Sitzung an und gibt das Klartext-Token für das Cookie zurück.
export async function sitzungStarten(db: D1, kontoId: string) {
  const token = zufall(32);
  const ablauf = new Date(Date.now() + SITZUNGSDAUER * 1000).toISOString();
  await sitzungSpeichern(db, await tokenHashen(token), kontoId, ablauf);
  return token;
}

export async function kontoAusCookie(): Promise<Konto | null> {
  const speicher = await cookies();
  const token = speicher.get(SITZUNGS_COOKIE)?.value;
  if (!token) return null;
  const DB = await datenbank();
  await ensureSchema(DB);
  return (await kontoPerSitzung(DB, await tokenHashen(token), new Date().toISOString())) ?? null;
}

// Nur Aufrufe von der eigenen Seite dürfen schreibende Aktionen auslösen.
export function istGleicheHerkunft(request: Request) {
  const origin = request.headers.get('origin');
  if (!origin) return (request.headers.get('sec-fetch-site') ?? 'same-origin') === 'same-origin';
  const erlaubt = [new URL(request.url).origin, process.env.APP_ORIGIN].filter(Boolean);
  return erlaubt.includes(origin);
}
