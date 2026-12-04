import { cookies } from 'next/headers';
import { FEATURE_ACCOUNTS } from '@/config/site';
import { datenbank, ensureSchema, sitzungEntfernen } from '@/lib/db';
import { SITZUNGS_COOKIE, istGleicheHerkunft, istJson, leererSitzungsCookie, tokenHashen } from '@/lib/konto';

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

  const token = (await cookies()).get(SITZUNGS_COOKIE)?.value;
  if (token) {
    const DB = await datenbank();
    await ensureSchema(DB);
    await sitzungEntfernen(DB, await tokenHashen(token));
  }

  return Response.json(
    { ok: true },
    { headers: { ...NO_STORE, 'Set-Cookie': leererSitzungsCookie() } },
  );
}
