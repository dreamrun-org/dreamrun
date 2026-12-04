import { FEATURE_ACCOUNTS } from '@/config/site';
import { bindings, ensureSchema } from '@/lib/db';
import {
  istGleicheHerkunft,
  istJson,
  kontoAusCookie,
  leererSitzungsCookie,
} from '@/lib/konto';

const NO_STORE = { 'Cache-Control': 'private, no-store' };

export const dynamic = 'force-dynamic';

export function GET() {
  return new Response('Not Found', { status: 404 });
}

// Löscht Konto, Profil, Sitzungen und alle Uploads. Nur bei FEATURE_ACCOUNTS=true.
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

  const { DB, FILES } = await bindings();
  await ensureSchema(DB);

  const uploads = await DB.prepare('SELECT r2_key FROM uploads WHERE user_id = ?')
    .bind(konto.id)
    .all<{ r2_key: string }>();

  for (const upload of uploads.results) {
    await FILES.delete(upload.r2_key);
  }

  await DB.batch([
    DB.prepare('DELETE FROM uploads WHERE user_id = ?').bind(konto.id),
    DB.prepare('DELETE FROM profiles WHERE user_id = ?').bind(konto.id),
    DB.prepare('DELETE FROM sitzungen WHERE konto_id = ?').bind(konto.id),
    DB.prepare('DELETE FROM konten WHERE id = ?').bind(konto.id),
  ]);

  return Response.json(
    { ok: true },
    { headers: { ...NO_STORE, 'Set-Cookie': leererSitzungsCookie() } },
  );
}
