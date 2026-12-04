import { FEATURE_ACCOUNTS } from '@/config/site';
import { bindings, ensureSchema, profilFuerNutzer } from '@/lib/db';
import { istGleicheHerkunft, istJson, kontoAusCookie } from '@/lib/konto';
import { HANDLE_MUSTER, RESERVIERT, istWebAdresse, normalisiereHandle, saeubere } from '@/lib/profil';

const NO_STORE = { 'Cache-Control': 'private, no-store' };

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!FEATURE_ACCOUNTS) return new Response('Not Found', { status: 404 });

  const konto = await kontoAusCookie();
  if (!konto) return Response.json({ error: 'signin_required' }, { status: 401, headers: NO_STORE });

  const { DB } = await bindings();
  await ensureSchema(DB);
  const profil = (await profilFuerNutzer(DB, konto.id)) ?? null;
  return Response.json({ profil }, { headers: NO_STORE });
}

export async function POST(request: Request) {
  if (!FEATURE_ACCOUNTS) return new Response('Not Found', { status: 404 });

  if (!istGleicheHerkunft(request)) {
    return Response.json({ error: 'forbidden' }, { status: 403, headers: NO_STORE });
  }
  if (!istJson(request)) {
    return Response.json({ error: 'unsupported_media_type' }, { status: 415, headers: NO_STORE });
  }

  const konto = await kontoAusCookie();
  if (!konto) return Response.json({ error: 'signin_required' }, { status: 401, headers: NO_STORE });

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ error: 'invalid_body' }, { status: 400, headers: NO_STORE });

  const handle = normalisiereHandle(body.handle);
  if (!HANDLE_MUSTER.test(handle) || RESERVIERT.has(handle)) {
    return Response.json({ error: 'invalid_handle' }, { status: 400, headers: NO_STORE });
  }

  const name = saeubere(body.name, 60) || konto.name.slice(0, 60) || handle;
  const bio = saeubere(body.bio, 280);
  const link = saeubere(body.link, 200);
  if (link && !istWebAdresse(link)) {
    return Response.json({ error: 'invalid_link' }, { status: 400, headers: NO_STORE });
  }

  const { DB } = await bindings();
  await ensureSchema(DB);

  const belegt = await DB.prepare('SELECT user_id FROM profiles WHERE handle = ?')
    .bind(handle)
    .first<{ user_id: string }>();
  if (belegt && belegt.user_id !== konto.id) {
    return Response.json({ error: 'handle_taken' }, { status: 409, headers: NO_STORE });
  }

  const now = new Date().toISOString();
  await DB.prepare(
    `INSERT INTO profiles (user_id, handle, name, bio, link, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(user_id) DO UPDATE SET
       handle = excluded.handle,
       name = excluded.name,
       bio = excluded.bio,
       link = excluded.link,
       updated_at = excluded.updated_at`,
  )
    .bind(konto.id, handle, name, bio, link, now, now)
    .run();

  return Response.json({ profil: { handle, name, bio, link } }, { headers: NO_STORE });
}
