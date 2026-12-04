import { FEATURE_ACCOUNTS } from '@/config/site';
import { alteSitzungenEntfernen, datenbank, ensureSchema, kontoPerEmail } from '@/lib/db';
import {
  clientIp,
  istGleicheHerkunft,
  istJson,
  passwortPruefen,
  rateLimitErfassen,
  rateLimitPruefen,
  sitzungStarten,
  sitzungsCookie,
} from '@/lib/konto';

const NO_STORE = { 'Cache-Control': 'private, no-store' };

export const dynamic = 'force-dynamic';

export function GET() {
  return new Response('Not Found', { status: 404 });
}

export async function POST(request: Request) {
  if (!FEATURE_ACCOUNTS) return new Response('Not Found', { status: 404 });

  if (!istGleicheHerkunft(request)) {
    return Response.json({ error: 'forbidden' }, { status: 403, headers: NO_STORE });
  }
  if (!istJson(request)) {
    return Response.json({ error: 'unsupported_media_type' }, { status: 415, headers: NO_STORE });
  }

  const body = (await request.json().catch(() => null)) as { email?: unknown; passwort?: unknown } | null;
  if (!body) return Response.json({ error: 'invalid_body' }, { status: 400, headers: NO_STORE });

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const passwort = typeof body.passwort === 'string' ? body.passwort : '';

  const DB = await datenbank();
  await ensureSchema(DB);

  const ip = clientIp(request);
  if (!(await rateLimitPruefen(DB, 'anmelden', ip, email))) {
    return Response.json({ error: 'rate_limited' }, { status: 429, headers: NO_STORE });
  }
  await rateLimitErfassen(DB, 'anmelden', ip, email);

  const konto = await kontoPerEmail(DB, email);
  if (!konto || !(await passwortPruefen(passwort, konto.passwort_hash))) {
    return Response.json({ error: 'login_failed' }, { status: 401, headers: NO_STORE });
  }

  const jetzt = new Date().toISOString();
  await alteSitzungenEntfernen(DB, jetzt);
  const token = await sitzungStarten(DB, konto.id);

  return Response.json(
    { konto: { email: konto.email, name: konto.name } },
    { headers: { ...NO_STORE, 'Set-Cookie': sitzungsCookie(token) } },
  );
}
