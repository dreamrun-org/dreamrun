'use client';
import { ArrowUpRight, Github, Boxes } from 'lucide-react';
import data from '@/data/verknuepft.json';
import { useLanguage } from './Language';

const arten: Record<string, string> = { Modell: 'Model', Datensatz: 'Dataset' };

export default function Beliebt() {
  const en = useLanguage().language === 'en';
  return <section className="community">
    <div className="community-head">
      <h2>{en ? 'Popular on GitHub & Hugging Face' : 'Beliebt auf GitHub & Hugging Face'} <span className="count-badge">{data.github.length + data.huggingface.length}</span></h2>
      <p>{en
        ? 'Projects and weights that are used most often in local setups. Each entry links straight to the original repository or model page.'
        : 'Projekte und Gewichte, die in lokalen Setups am häufigsten verwendet werden. Jeder Eintrag verlinkt direkt auf das Original-Repository oder die Modellseite.'}</p>
    </div>
    <div className="community-grid">
      <div className="community-col">
        <div className="community-col-head"><Github size={15} /><b>GitHub</b><span>{data.github.length} {en ? 'projects' : 'Projekte'}</span><a href="https://github.com/trending" target="_blank" rel="noreferrer">{en ? 'Trending' : 'Im Trend'} <ArrowUpRight size={12} /></a></div>
        <ul className="community-list">
          {data.github.map((p) => <li key={p.name}>
            <a href={p.url} target="_blank" rel="noreferrer">{p.titel} <ArrowUpRight size={12} /></a>
            <span className="community-herkunft">{p.pfad}</span>
            <p>{en ? p.en : p.beschreibung}</p>
          </li>)}
        </ul>
      </div>
      <div className="community-col">
        <div className="community-col-head"><Boxes size={15} /><b>Hugging Face</b><span>{data.huggingface.length} {en ? 'models & datasets' : 'Modelle & Datensätze'}</span><a href="https://huggingface.co/models" target="_blank" rel="noreferrer">{en ? 'Browse' : 'Durchsuchen'} <ArrowUpRight size={12} /></a></div>
        <ul className="community-list">
          {data.huggingface.map((m) => <li key={m.name}>
            <a href={m.url} target="_blank" rel="noreferrer">{m.titel} <ArrowUpRight size={12} /></a>
            <span className="community-art">{en ? arten[m.art] ?? m.art : m.art}</span>
            <span className="community-herkunft">{m.pfad}</span>
            <p>{en ? m.en : m.beschreibung}</p>
          </li>)}
        </ul>
      </div>
    </div>
  </section>;
}
