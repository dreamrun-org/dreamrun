import { notFound } from 'next/navigation';
import { FEATURE_ACCOUNTS } from '@/config/site';
import { bindings, ensureSchema, profilPerHandle, uploadsFuerNutzer } from '@/lib/db';
import ProfilSeite from '@/components/ProfilSeite';
import { normalisiereHandle } from '@/lib/profil';

export const dynamic = 'force-dynamic';

export default async function Page({ params }: { params: Promise<{ handle: string }> }) {
  if (!FEATURE_ACCOUNTS) notFound();

  const { handle } = await params;
  const { DB } = await bindings();
  await ensureSchema(DB);

  const profil = await profilPerHandle(DB, normalisiereHandle(handle));
  if (!profil) notFound();

  const uploads = (await uploadsFuerNutzer(DB, profil.user_id)).map((u) => ({
    id: u.id,
    title: u.title,
    description: u.description,
    filename: u.filename,
    size: u.size,
    content_type: u.content_type,
    created_at: u.created_at,
  }));

  return <ProfilSeite
    profil={{ handle: profil.handle, name: profil.name, bio: profil.bio, link: profil.link, created_at: profil.created_at }}
    uploads={uploads}
  />;
}
