'use client';
import { useState } from 'react';
import { Search, Download, BookOpen, ArrowUpRight } from 'lucide-react';
import { bibliotheken, bibliothekKategorien } from '@/lib/bibliotheken';
import { useLanguage } from './Language';

const english: Record<string, string> = { Laufzeit: 'Runtime', Training: 'Training', Anwendungen: 'Applications', Medien: 'Media' };

export default function Bibliothek() {
  const en = useLanguage().language === 'en';
  const [search, setSearch] = useState('');
  const [kategorie, setKategorie] = useState('Alle');
  const label = (value: string) => (en ? english[value] ?? value : value);
  const query = search.toLowerCase();
  const list = bibliotheken.filter((b) => {
    const text = `${b.titel} ${b.kurzbeschreibung} ${b.en.titel} ${b.en.kurzbeschreibung} ${b.sprache} ${b.lizenz} ${label(b.kategorie)}`.toLowerCase();
    return text.includes(query) && (kategorie === 'Alle' || b.kategorie === kategorie);
  });

  return <>
    <div className="catalog-toolbar"><label className="search"><Search size={17} /><span className="sr-only">{en ? 'Search libraries' : 'Bibliotheken durchsuchen'}</span><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={en ? 'Search frameworks and libraries...' : 'Frameworks und Libraries durchsuchen...'} /></label></div>
    <div className="lib-filters">
      {['Alle', ...bibliothekKategorien].map((c) => <button key={c} type="button" aria-pressed={kategorie === c} onClick={() => setKategorie(c)}><span>{c === 'Alle' ? (en ? 'All' : 'Alle') : label(c)}</span> <span>{c === 'Alle' ? bibliotheken.length : bibliotheken.filter((b) => b.kategorie === c).length}</span></button>)}
    </div>
    <div className="results-line"><span><b>{list.length}</b> {list.length === 1 ? (en ? 'entry' : 'Eintrag') : (en ? 'entries' : 'Einträge')}</span><span>{en ? 'Downloads and installs come from the official source.' : 'Download und Installation kommen direkt von der offiziellen Quelle.'}</span></div>
    <div className="table-wrap">
      <table>
        <thead><tr><th>{en ? 'Framework / library' : 'Framework / Library'}</th><th>{en ? 'Category' : 'Kategorie'}</th><th>{en ? 'Language' : 'Sprache'}</th><th>{en ? 'Licence' : 'Lizenz'}</th><th>{en ? 'Install' : 'Installation'}</th><th>{en ? 'Links' : 'Links'}</th></tr></thead>
        <tbody>{list.map((b) => <tr key={b.name}>
          <td><a href={b.repo} target="_blank" rel="noreferrer"><b>{en ? b.en.titel : b.titel}</b></a><br /><span className="file-row-meta">{en ? b.en.kurzbeschreibung : b.kurzbeschreibung}</span></td>
          <td><span className="tag">{label(b.kategorie)}</span></td>
          <td>{b.sprache}</td>
          <td>{b.lizenz}</td>
          <td><code className="lib-install">{b.install}</code></td>
          <td><span className="lib-links"><a className="button" href={b.download} target="_blank" rel="noreferrer"><Download size={13} /> {en ? 'Download' : 'Herunterladen'}</a><a className="text-link" href={b.docs} target="_blank" rel="noreferrer"><BookOpen size={13} /> {en ? 'Docs' : 'Doku'}</a><a className="text-link" href={b.repo} target="_blank" rel="noreferrer">{en ? 'Source' : 'Quellcode'} <ArrowUpRight size={12} /></a></span></td>
        </tr>)}</tbody>
      </table>
    </div>
    {list.length === 0 && <p className="empty">{en ? 'No entries found. Try a different search.' : 'Keine Einträge gefunden. Versuche eine andere Suche.'}</p>}
  </>;
}
