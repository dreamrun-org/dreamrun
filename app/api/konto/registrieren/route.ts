import { FEATURE_ACCOUNTS } from '@/config/site';
import { kontoAnlegen, datenbank, ensureSchema, kontoPerEmail } from '@/lib/db';
import {
  clientIp,
  emailGueltig,
  istGleicheHerkunft,
  istJson,
  passwortGueltig,
  passwortHashen,
  rateLimitErfassen,
  rateLimitPruefen,
  sitzungStarten,
  sitzungsCookie,
} from '@/lib/konto';
import { saeubere } from '@/lib/profil';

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

  const body = (await request.json().catch(() => null)) as
    | { email?: unknown; passwort?: unknown; name?: unknown }
    | null;
  if (!body) return Response.json({ error: 'invalid_body' }, { status: 400, headers: NO_STORE });

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const passwort = typeof body.passwort === 'string' ? body.passwort : '';
  const name = saeubere(body.name, 60);

  if (!emailGueltig(email)) {
    return Response.json({ error: 'invalid_email' }, { status: 400, headers: NO_STORE });
  }
  if (!passwortGueltig(passwort)) {
    return Response.json({ error: 'weak_password' }, { status: 400, headers: NO_STORE });
  }

  const DB = await datenbank();
  await ensureSchema(DB);

  const ip = clientIp(request);
  if (!(await rateLimitPruefen(DB, 'registrieren', ip, email))) {
    return Response.json({ error: 'rate_limited' }, { status: 429, headers: NO_STORE });
  }
  await rateLimitErfassen(DB, 'registrieren', ip, email);

  if (await kontoPerEmail(DB, email)) {
    return Response.json({ error: 'email_taken' }, { status: 409, headers: NO_STORE });
  }

  const id = crypto.randomUUID();
  try {
    await kontoAnlegen(DB, {
      id,
      email,
      name,
      passwort_hash: await passwortHashen(passwort),
      created_at: new Date().toISOString(),
    });
  } catch {
    return Response.json({ error: 'email_taken' }, { status: 409, headers: NO_STORE });
  }

  const token = await sitzungStarten(DB, id);
  return Response.json(
    { konto: { email, name } },
    {
      status: 201,
      headers: { ...NO_STORE, 'Set-Cookie': sitzungsCookie(token) },
    },
  );
}
