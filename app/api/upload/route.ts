import { FEATURE_ACCOUNTS } from '@/config/site';
import { anzahlUploads, bindings, ensureSchema, profilFuerNutzer } from '@/lib/db';
import { istGleicheHerkunft, istMultipart, kontoAusCookie } from '@/lib/konto';
import { dateiEndung, saeubere } from '@/lib/profil';

const MAX_BYTES = 10 * 1024 * 1024;
const MAX_UPLOADS = 50;
const NO_STORE = { 'Cache-Control': 'private, no-store' };

const TYPEN: Record<string, string> = {
  zip: 'application/zip',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  gif: 'image/gif',
  pdf: 'application/pdf',
  md: 'text/markdown',
  txt: 'text/plain',
  json: 'application/json',
  yaml: 'text/yaml',
  yml: 'text/yaml',
};

export const dynamic = 'force-dynamic';

export function GET() {
  return new Response('Not Found', { status: 404 });
}

export async function POST(request: Request) {
  if (!FEATURE_ACCOUNTS) return new Response('Not Found', { status: 404 });

  if (!istGleicheHerkunft(request)) {
    return Response.json({ error: 'forbidden' }, { status: 403, headers: NO_STORE });
  }
  if (!istMultipart(request)) {
    return Response.json({ error: 'unsupported_media_type' }, { status: 415, headers: NO_STORE });
  }

  const konto = await kontoAusCookie();
  if (!konto) return Response.json({ error: 'signin_required' }, { status: 401, headers: NO_STORE });

  const { DB, FILES } = await bindings();
  await ensureSchema(DB);

  const profil = await profilFuerNutzer(DB, konto.id);
  if (!profil) return Response.json({ error: 'profile_required' }, { status: 409, headers: NO_STORE });

  if ((await anzahlUploads(DB, konto.id)) >= MAX_UPLOADS) {
    return Response.json({ error: 'upload_limit' }, { status: 409, headers: NO_STORE });
  }

  const form = await request.formData().catch(() => null);
  const file = form?.get('file');
  if (!form || !(file instanceof File)) {
    return Response.json({ error: 'file_required' }, { status: 400, headers: NO_STORE });
  }
  if (file.size === 0 || file.size > MAX_BYTES) {
    return Response.json({ error: 'file_too_large' }, { status: 413, headers: NO_STORE });
  }

  const endung = dateiEndung(file.name);
  const content_type = TYPEN[endung];
  if (!content_type) {
    return Response.json({ error: 'file_type' }, { status: 415, headers: NO_STORE });
  }

  const title = saeubere(form.get('title'), 120) || file.name.slice(0, 120);
  const description = saeubere(form.get('description'), 600);
  const filename = file.name.slice(0, 160);
  const id = crypto.randomUUID();
  const r2_key = `u/${konto.id}/${id}.${endung}`;

  await FILES.put(r2_key, await file.arrayBuffer(), {
    httpMetadata: { contentType: content_type },
  });

  try {
    await DB.prepare(
      `INSERT INTO uploads (id, user_id, title, description, filename, content_type, size, r2_key, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
      .bind(id, konto.id, title, description, filename, content_type, file.size, r2_key, new Date().toISOString())
      .run();
  } catch (error) {
    await FILES.delete(r2_key);
    throw error;
  }

  return Response.json(
    { upload: { id, title, description, filename, size: file.size, content_type } },
    { status: 201, headers: NO_STORE },
  );
}
