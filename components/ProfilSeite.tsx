'use client';
import Link from 'next/link';
import { Download, ExternalLink, Flag } from 'lucide-react';
import { useLanguage } from './Language';
import { datum, formatBytes } from '@/lib/format';

export type OeffentlichesProfil = { handle: string; name: string; bio: string; link: string; created_at: string };
export type OeffentlicherUpload = {
  id: string;
  title: string;
  description: string;
  filename: string;
  size: number;
  content_type: string;
  created_at: string;
};

export default function ProfilSeite({ profil, uploads }: { profil: OeffentlichesProfil; uploads: OeffentlicherUpload[] }) {
  const en = useLanguage().language === 'en';

  return <div className="container repo-page">
    <div className="repo-breadcrumb"><Link href="/">:dreamrun</Link><span className="sep">/</span><Link href="/profil/">profil</Link><span className="sep">/</span><b>{profil.handle}</b><span className="badge-public">Public</span></div>

    <div className="profil-kopf">
      <div className="profil-avatar">{(profil.name[0] ?? '?').toUpperCase()}</div>
      <div>
        <h1>{profil.name}</h1>
        <div className="profil-handle">@{profil.handle}</div>
      </div>
    </div>

    {profil.bio && <p className="profil-bio">{profil.bio}</p>}
    <div className="profil-aktionen">
      {profil.link && <a className="text-link" href={profil.link} target="_blank" rel="noreferrer noopener"><ExternalLink size={13} /> {profil.link.replace(/^https:\/\//, '')}</a>}
      <span className="profil-handle">{en ? 'Member since' : 'Dabei seit'} {datum(profil.created_at)}</span>
    </div>

    <div className="profil-panel">
      <h2>{en ? 'Uploads' : 'Uploads'} <span className="count-badge">{uploads.length}</span></h2>
      {uploads.length === 0 && <p className="profil-leer">{en ? 'No uploads yet.' : 'Noch keine Uploads.'}</p>}
      {uploads.length > 0 && <ul className="profil-liste">{uploads.map((u) => <li key={u.id}>
        <div>
          <a className="profil-datei" href={`/api/datei/${u.id}/`} target="_blank" rel="noreferrer"><Download size={14} /> {u.title}</a>
          {u.description && <div className="profil-leer">{u.description}</div>}
          <div className="profil-handle">{u.filename} · {formatBytes(u.size)}</div>
        </div>
        <span className="meta">{datum(u.created_at)}</span>
        <a className="text-link" href={`mailto:kontakt@apollo-technologies.de?subject=${encodeURIComponent(`${en ? 'Report file' : 'Datei melden'}: ${u.title}`)}&body=${encodeURIComponent(`/api/datei/${u.id}/`)}`}><Flag size={13} /> {en ? 'Report file' : 'Datei melden'}</a>
      </li>)}</ul>}
    </div>
  </div>;
}
