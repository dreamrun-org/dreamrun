import { FEATURE_ACCOUNTS } from '@/config/site';
import { bindings, ensureSchema } from '@/lib/db';

export const dynamic = 'force-dynamic';

export function POST() {
  return new Response('Not Found', { status: 404 });
}

function dateiName(name: string) {
  return name.replace(/["\\\r\n]/g, '_');
}

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!FEATURE_ACCOUNTS) return new Response('Not Found', { status: 404 });

  const { id } = await params;
  const { DB, FILES } = await bindings();
  await ensureSchema(DB);

  const upload = await DB.prepare('SELECT r2_key, content_type, filename FROM uploads WHERE id = ?')
    .bind(id)
    .first<{ r2_key: string; content_type: string; filename: string }>();
  if (!upload) return new Response('Nicht gefunden', { status: 404 });

  const objekt = await FILES.get(upload.r2_key);
  if (!objekt) return new Response('Nicht gefunden', { status: 404 });

  return new Response(objekt.body as ReadableStream, {
    headers: {
      'Content-Type': upload.content_type,
      'Content-Disposition': `attachment; filename="${dateiName(upload.filename)}"`,
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
