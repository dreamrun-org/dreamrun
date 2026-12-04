'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { Download, Trash2 } from 'lucide-react';
import { useLanguage } from './Language';
import { datum, formatBytes } from '@/lib/format';

export type NutzerDaten = { email: string; name: string | null } | null;
export type ProfilDaten = { handle: string; name: string; bio: string; link: string } | null;
export type UploadDaten = {
  id: string;
  title: string;
  description: string;
  filename: string;
  size: number;
  content_type: string;
  created_at: string;
};

const fehler: Record<string, { de: string; en: string }> = {
  invalid_handle: { de: 'Handle: 3–24 Zeichen, nur Kleinbuchstaben, Zahlen, - und _.', en: 'Handle: 3–24 characters, lowercase letters, digits, - and _ only.' },
  handle_taken: { de: 'Dieser Handle ist schon vergeben.', en: 'That handle is already taken.' },
  invalid_link: { de: 'Der Link muss mit https:// beginnen.', en: 'The link must start with https://.' },
  profile_required: { de: 'Lege zuerst dein Profil an.', en: 'Create your profile first.' },
  file_type: { de: 'Dieser Dateityp ist nicht erlaubt.', en: 'That file type is not allowed.' },
  file_too_large: { de: 'Die Datei ist größer als 10 MB.', en: 'The file is larger than 10 MB.' },
  upload_limit: { de: 'Du hast das Limit von 50 Uploads erreicht.', en: 'You have reached the limit of 50 uploads.' },
  file_required: { de: 'Bitte wähle eine Datei aus.', en: 'Please choose a file.' },
  signin_required: { de: 'Bitte melde dich erneut an.', en: 'Please sign in again.' },
  invalid_email: { de: 'Bitte gib eine gültige E-Mail-Adresse ein.', en: 'Please enter a valid e-mail address.' },
  weak_password: { de: 'Das Passwort braucht mindestens 10 Zeichen.', en: 'The password needs at least 10 characters.' },
  email_taken: { de: 'Für diese E-Mail-Adresse gibt es schon ein Konto.', en: 'An account already exists for this e-mail address.' },
  login_failed: { de: 'E-Mail oder Passwort stimmt nicht.', en: 'E-mail or password is incorrect.' },
};

export default function ProfilBereich({ user, profil, uploads }: { user: NutzerDaten; profil: ProfilDaten; uploads: UploadDaten[] }) {
  const en = useLanguage().language === 'en';
  const router = useRouter();
  const [meldung, setMeldung] = useState<{ text: string; fehler?: boolean } | null>(null);
  const [busy, setBusy] = useState(false);
  const [modus, setModus] = useState<'anmelden' | 'registrieren'>('anmelden');

  async function antwort(res: Response) {
    const data = (await res.json().catch(() => null)) as { error?: string } | null;
    const key = data?.error ?? '';
    const text = fehler[key]?.[en ? 'en' : 'de'] ?? (en ? 'That did not work. Please try again.' : 'Das hat nicht funktioniert. Bitte versuche es erneut.');
    setMeldung({ text, fehler: true });
  }

  async function kontoAktion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setMeldung(null);
    const res = await fetch(`/api/konto/${modus === 'anmelden' ? 'anmelden' : 'registrieren'}/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: form.get('email'),
        passwort: form.get('passwort'),
        name: form.get('name'),
      }),
    });
    setBusy(false);
    if (!res.ok) return antwort(res);
    router.refresh();
  }

  async function abmelden() {
    setBusy(true);
    await fetch('/api/konto/abmelden/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{}',
    });
    setBusy(false);
    router.refresh();
  }

  async function profilSpeichern(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setMeldung(null);
    const res = await fetch('/api/profil/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        handle: form.get('handle'),
        name: form.get('name'),
        bio: form.get('bio'),
        link: form.get('link'),
      }),
    });
    setBusy(false);
    if (!res.ok) return antwort(res);
    setMeldung({ text: en ? 'Profile saved.' : 'Profil gespeichert.' });
    router.refresh();
  }

  async function dateiHochladen(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setMeldung(null);
    const res = await fetch('/api/upload/', { method: 'POST', body: form });
    setBusy(false);
    if (!res.ok) return antwort(res);
    event.currentTarget.reset();
    setMeldung({ text: en ? 'File uploaded.' : 'Datei hochgeladen.' });
    router.refresh();
  }

  async function uploadLoeschen(id: string) {
    if (!window.confirm(en ? 'Delete this upload?' : 'Diesen Upload löschen?')) return;
    setBusy(true);
    const res = await fetch(`/api/upload/${id}/`, { method: 'DELETE' });
    setBusy(false);
    if (!res.ok) return antwort(res);
    setMeldung({ text: en ? 'Upload deleted.' : 'Upload gelöscht.' });
    router.refresh();
  }

  async function kontoLoeschen() {
    const frage = en
      ? 'Delete your account with profile, sessions and all uploads? This cannot be undone.'
      : 'Konto mit Profil, Sitzungen und allen Uploads löschen? Das lässt sich nicht rückgängig machen.';
    if (!window.confirm(frage)) return;
    setBusy(true);
    const res = await fetch('/api/konto/loeschen/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{}',
    });
    setBusy(false);
    if (!res.ok) return antwort(res);
    router.refresh();
  }

  const kopf = <div className="repo-breadcrumb"><Link href="/">:dreamrun</Link><span className="sep">/</span><b>profil</b><span className="badge-public">Public</span></div>;

  if (!user) {
    return <div className="container repo-page">
      {kopf}
      <div className="repo-header">
        <div><h1 className="repo-title">{en ? 'Your profile' : 'Dein Profil'}</h1><p className="repo-lead">{en ? 'Create a public profile and share files with the community: stack bundles, screenshots, notes.' : 'Lege ein öffentliches Profil an und teile Dateien mit der Community: Stack-Bundles, Screenshots, Notizen.'}</p></div>
      </div>
      <div className="profil-panel">
        <div className="profil-schalter">
          <button type="button" aria-pressed={modus === 'anmelden'} onClick={() => { setModus('anmelden'); setMeldung(null); }}>{en ? 'Sign in' : 'Anmelden'}</button>
          <button type="button" aria-pressed={modus === 'registrieren'} onClick={() => { setModus('registrieren'); setMeldung(null); }}>{en ? 'Create account' : 'Konto erstellen'}</button>
        </div>
        <p className="profil-leer">{modus === 'anmelden'
          ? (en ? 'Sign in with the e-mail address and password of your Dreamrun account.' : 'Melde dich mit E-Mail-Adresse und Passwort deines Dreamrun-Kontos an.')
          : (en ? 'One account for your profile and your uploads. Only the e-mail address is required.' : 'Ein Konto für dein Profil und deine Uploads. Pflicht ist nur die E-Mail-Adresse.')}</p>
        {meldung && <p className={meldung.fehler ? 'profil-meldung fehler' : 'profil-meldung'}>{meldung.text}</p>}
        <form className="profil-form" onSubmit={kontoAktion}>
          <label>{en ? 'E-mail' : 'E-Mail'}
            <input name="email" type="email" required autoComplete="email" maxLength={200} placeholder={en ? 'you@example.com' : 'du@example.com'} />
          </label>
          <label>{en ? 'Password' : 'Passwort'}
            <input name="passwort" type="password" required minLength={10} maxLength={128} autoComplete={modus === 'anmelden' ? 'current-password' : 'new-password'} />
            <span className="hinweis">{en ? 'At least 10 characters.' : 'Mindestens 10 Zeichen.'}</span>
          </label>
          {modus === 'registrieren' && <label>{en ? 'Display name (optional)' : 'Anzeigename (optional)'}
            <input name="name" maxLength={60} autoComplete="nickname" placeholder={en ? 'Your name' : 'Dein Name'} />
          </label>}
          <div className="profil-aktionen">
            <button type="submit" className="button button-dark" disabled={busy}>{busy ? '…' : modus === 'anmelden' ? (en ? 'Sign in' : 'Anmelden') : (en ? 'Create account' : 'Konto erstellen')}</button>
          </div>
        </form>
      </div>
      <p className="profil-leer">{en ? 'Forgot your password? Write to ' : 'Passwort vergessen? Schreib an '}<a className="text-link" href="mailto:kontakt@apollo-technologies.de">kontakt@apollo-technologies.de</a></p>
    </div>;
  }

  const formular = <form className="profil-form" onSubmit={profilSpeichern}>
    <label>{en ? 'Handle' : 'Handle'}
      <input name="handle" defaultValue={profil?.handle ?? ''} placeholder="dein-name" required minLength={3} maxLength={24} pattern="[a-z0-9][a-z0-9_-]{2,23}" />
      <span className="hinweis">{en ? 'Your public URL: /profil/…' : 'Deine öffentliche Adresse: /profil/…'}</span>
    </label>
    <label>{en ? 'Display name' : 'Anzeigename'}
      <input name="name" defaultValue={profil?.name ?? user.name ?? ''} maxLength={60} placeholder={en ? 'Your name' : 'Dein Name'} />
    </label>
    <label>{en ? 'About you' : 'Über dich'}
      <textarea name="bio" defaultValue={profil?.bio ?? ''} maxLength={280} placeholder={en ? 'What you build, what you test, what you are learning.' : 'Was du baust, was du testest, was du lernst.'} />
    </label>
    <label>{en ? 'Link (optional)' : 'Link (optional)'}
      <input name="link" defaultValue={profil?.link ?? ''} maxLength={200} placeholder="https://" inputMode="url" />
    </label>
    <div className="profil-aktionen">
      <button type="submit" className="button button-dark" disabled={busy}>{busy ? '…' : profil ? (en ? 'Save profile' : 'Profil speichern') : (en ? 'Create profile' : 'Profil anlegen')}</button>
      {profil && <Link className="text-link" href={`/profil/${profil.handle}/`}>{en ? 'View public profile' : 'Öffentliches Profil ansehen'}</Link>}
    </div>
  </form>;

  return <div className="container repo-page">
    {kopf}
    <div className="repo-header">
      <div>
        <h1 className="repo-title">{profil ? (en ? 'Your profile' : 'Dein Profil') : (en ? 'Create your profile' : 'Profil anlegen')}</h1>
        <p className="repo-lead">{profil ? (en ? `Public page: /profil/${profil.handle}/` : `Öffentliche Seite: /profil/${profil.handle}/`) : (en ? 'Choose a handle and how you want to appear. Everything here is public.' : 'Wähle einen Handle und wie du erscheinen möchtest. Alles hier ist öffentlich.')}</p>
      </div>
      <div className="repo-actions"><button type="button" className="button" onClick={abmelden} disabled={busy}>{en ? 'Sign out' : 'Abmelden'}{' '}({user.email})</button><button type="button" className="button button-danger" onClick={kontoLoeschen} disabled={busy}>{en ? 'Delete account' : 'Konto löschen'}</button></div>
    </div>

    {meldung && <p className={meldung.fehler ? 'profil-meldung fehler' : 'profil-meldung'}>{meldung.text}</p>}

    {!profil && <div className="profil-panel">
      <h2>{en ? 'Your details' : 'Deine Angaben'}</h2>
      {formular}
    </div>}

    {profil && <>
      <div className="profil-kopf">
        <div className="profil-avatar">{(profil.name[0] ?? '?').toUpperCase()}</div>
        <div>
          <strong>{profil.name}</strong>
          <div className="profil-handle">@{profil.handle}</div>
        </div>
      </div>
      {profil.bio && <p className="profil-bio">{profil.bio}</p>}

      <div className="profil-panel">
        <h2>{en ? 'Upload a file' : 'Datei hochladen'}</h2>
        <p className="profil-leer">{en ? 'ZIP, image, PDF, Markdown or text up to 10 MB. Files are public and linked on your profile.' : 'ZIP, Bild, PDF, Markdown oder Text bis 10 MB. Dateien sind öffentlich und werden auf deinem Profil verlinkt.'}</p>
        <form className="profil-form" onSubmit={dateiHochladen}>
          <label>{en ? 'File' : 'Datei'}
            <input name="file" type="file" accept=".zip,.png,.jpg,.jpeg,.webp,.gif,.pdf,.md,.txt,.json,.yaml,.yml" required />
          </label>
          <label>{en ? 'Title' : 'Titel'}
            <input name="title" maxLength={120} placeholder={en ? 'What is in this file?' : 'Was ist in dieser Datei?'} />
          </label>
          <label>{en ? 'Description (optional)' : 'Beschreibung (optional)'}
            <textarea name="description" maxLength={600} placeholder={en ? 'Short note for other people.' : 'Kurze Notiz für andere.'} />
          </label>
          <div className="profil-aktionen"><button type="submit" className="button button-dark" disabled={busy}>{busy ? '…' : (en ? 'Upload' : 'Hochladen')}</button></div>
        </form>
      </div>

      <div className="profil-panel">
        <h2>{en ? 'Your uploads' : 'Deine Uploads'} <span className="count-badge">{uploads.length}</span></h2>
        {uploads.length === 0 && <p className="profil-leer">{en ? 'Nothing uploaded yet.' : 'Noch nichts hochgeladen.'}</p>}
        {uploads.length > 0 && <ul className="profil-liste">{uploads.map((u) => <li key={u.id}>
          <div>
            <a className="profil-datei" href={`/api/datei/${u.id}/`} target="_blank" rel="noreferrer"><Download size={14} /> {u.title}</a>
            {u.description && <div className="profil-leer">{u.description}</div>}
            <div className="profil-handle">{u.filename} · {formatBytes(u.size)}</div>
          </div>
          <span className="meta">{datum(u.created_at)}</span>
          <button type="button" className="button button-danger" onClick={() => uploadLoeschen(u.id)} disabled={busy}><Trash2 size={13} /> {en ? 'Delete' : 'Löschen'}</button>
        </li>)}</ul>}
      </div>

      <details className="profil-panel">
        <summary><b>{en ? 'Edit profile' : 'Profil bearbeiten'}</b></summary>
        <div style={{ marginTop: 14 }}>{formular}</div>
      </details>
    </>}
  </div>;
}
