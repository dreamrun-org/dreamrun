import { notFound } from 'next/navigation';
import { FEATURE_ACCOUNTS } from '@/config/site';
import { datenbank, ensureSchema, profilFuerNutzer, uploadsFuerNutzer } from '@/lib/db';
import { kontoAusCookie } from '@/lib/konto';
import ProfilBereich, { type UploadDaten } from '@/components/ProfilBereich';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Profil',
  description: 'Eigenes Dreamrun-Profil mit Uploads verwalten.',
};

export default async function Page() {
  if (!FEATURE_ACCOUNTS) notFound();

  const konto = await kontoAusCookie();
  if (!konto) return <ProfilBereich user={null} profil={null} uploads={[]} />;

  const DB = await datenbank();
  await ensureSchema(DB);
  const profil = (await profilFuerNutzer(DB, konto.id)) ?? null;
  const uploads: UploadDaten[] = profil
    ? (await uploadsFuerNutzer(DB, konto.id)).map((u) => ({
        id: u.id,
        title: u.title,
        description: u.description,
        filename: u.filename,
        size: u.size,
        content_type: u.content_type,
        created_at: u.created_at,
      }))
    : [];

  return <ProfilBereich
    user={{ email: konto.email, name: konto.name || null }}
    profil={profil ? { handle: profil.handle, name: profil.name, bio: profil.bio, link: profil.link } : null}
    uploads={uploads}
  />;
}
