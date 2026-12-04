import { FEATURE_ACCOUNTS } from '@/config/site';
import { bindings, ensureSchema } from '@/lib/db';
import { istGleicheHerkunft, kontoAusCookie } from '@/lib/konto';

const NO_STORE = { 'Cache-Control': 'private, no-store' };

export const dynamic = 'force-dynamic';

export function GET() {
  return new Response('Not Found', { status: 404 });
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!FEATURE_ACCOUNTS) return new Response('Not Found', { status: 404 });

  if (!istGleicheHerkunft(request)) {
    return Response.json({ error: 'forbidden' }, { status: 403, headers: NO_STORE });
  }

  const konto = await kontoAusCookie();
  if (!konto) return Response.json({ error: 'signin_required' }, { status: 401, headers: NO_STORE });

  const { id } = await params;
  const { DB, FILES } = await bindings();
  await ensureSchema(DB);

  const upload = await DB.prepare('SELECT r2_key FROM uploads WHERE id = ? AND user_id = ?')
    .bind(id, konto.id)
    .first<{ r2_key: string }>();
  if (!upload) return Response.json({ error: 'not_found' }, { status: 404, headers: NO_STORE });

  await FILES.delete(upload.r2_key);
  await DB.prepare('DELETE FROM uploads WHERE id = ? AND user_id = ?').bind(id, konto.id).run();

  return Response.json({ ok: true }, { headers: NO_STORE });
}
