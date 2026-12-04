'use client';
import { useState } from 'react';
import { Search } from 'lucide-react';
import StackCard from './StackCard';
import { categories, type KatalogStack } from '@/lib/stacks';
import { useLanguage, useT } from './Language';

export default function Catalog({ stacks }: { stacks: KatalogStack[] }) {
  const { language } = useLanguage();
  const t = useT();
  const label = (kategorie: string) => t(`category.${kategorie}`);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Alle');
  const [hardware, setHardware] = useState('Alle');
  const [memory, setMemory] = useState('Alle');
  const [difficulty, setDifficulty] = useState('Alle');
  const [status, setStatus] = useState('Alle');
  const [verification, setVerification] = useState('Alle');
  const [commercial, setCommercial] = useState('Alle');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const filtered = stacks.filter(s => `${s.titel} ${s.kurzbeschreibung} ${s.kategorie} ${s.en.titel} ${s.en.kurzbeschreibung} ${label(s.kategorie)}`.toLowerCase().includes(search.toLowerCase()) && (category === 'Alle' || s.kategorie === category) && (hardware === 'Alle' || s.hardware.includes(hardware)) && (memory === 'Alle' || s.empfohlen <= Number(memory)) && (difficulty === 'Alle' || s.schwierigkeit === difficulty) && (status === 'Alle' || s.pruefstatus === status) && (verification === 'Alle' || s.verifikation === verification) && (commercial === 'Alle' || s.gewerblich === commercial));
  return <div className="catalog-layout">
    <aside className="catalog-sidebar" aria-label={t('catalog.categories')}>
      <div className="sidebar-heading">{t('catalog.categories')} <span>{stacks.length}</span></div>
      <div className="category-list">{['Alle', ...categories].map(c => <button key={c} type="button" className={category === c ? 'category active' : 'category'} onClick={() => setCategory(c)} aria-pressed={category === c}><span>{c === 'Alle' ? t('catalog.allStacks') : label(c)}</span><span>{c === 'Alle' ? stacks.length : stacks.filter(s => s.kategorie === c).length}</span></button>)}</div>
      <div className="sidebar-help"><b>{t('catalog.sidebarTitle')}</b><p>{t('catalog.sidebarText')}</p><a href="/hardware-check/">{t('catalog.sidebarLink')}</a></div>
    </aside>
    <div className="catalog-content">
      <div className="catalog-toolbar"><label className="search"><Search size={17}/><span className="sr-only">{t('catalog.search')}</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder={t('catalog.searchPlaceholder')}/></label>
        <button type="button" className="filter-toggle" aria-expanded={filtersOpen} aria-controls="catalog-filters" onClick={() => setFiltersOpen(open => !open)}>{filtersOpen ? t('catalog.filtersHide') : t('catalog.filters')}</button>
        <div id="catalog-filters" className={`filter-grid${filtersOpen ? ' open' : ''}`}>
        <label><span>{t('common.hardware')}</span><select value={hardware} onChange={e => setHardware(e.target.value)}><option value="Alle">{t('catalog.allDevices')}</option><option value="Mac Apple Silicon">{t('hardware.MacApple')}</option><option value="NVIDIA">NVIDIA</option><option value="nur CPU">{t('hardware.nurCPU')}</option></select></label>
        <label><span>{t('catalog.ramLabel')}</span><select value={memory} onChange={e => setMemory(e.target.value)}><option value="Alle">{t('catalog.ramAny')}</option>{[8,16,32,64].map(n => <option value={n} key={n}>{t('catalog.upTo')} {n}{n === 64 ? '+' : ''} GB RAM</option>)}</select></label>
        <label><span>{t('catalog.difficulty')}</span><select value={difficulty} onChange={e => setDifficulty(e.target.value)}><option value="Alle">{t('catalog.allLevels')}</option><option value="Einsteiger">{t('difficulty.Einsteiger')}</option><option value="Fortgeschritten">{t('difficulty.Fortgeschritten')}</option></select></label>
        <label><span>{t('catalog.verification')}</span><select value={verification} onChange={e => setVerification(e.target.value)}><option value="Alle">{t('catalog.allStatus')}</option><option value="geprueft">{t('badge.geprueft')}</option><option value="teilweise">{t('badge.teilweise')}</option><option value="risiko">{t('badge.risiko')}</option><option value="nicht-geprueft">{t('badge.nicht-geprueft')}</option></select></label>
        <label><span>{t('catalog.commercial')}</span><select value={commercial} onChange={e => setCommercial(e.target.value)}><option value="Alle">{t('catalog.allCommercial')}</option><option value="ja">{t('catalog.commercialJa')}</option><option value="ja-mit-auflagen">{t('catalog.commercialConditions')}</option><option value="nein">{t('catalog.commercialNo')}</option><option value="pruefen">{t('catalog.commercialCheck')}</option></select></label>
        <label><span>{t('catalog.bundle')}</span><select value={status} onChange={e => setStatus(e.target.value)}><option value="Alle">{t('catalog.anyType')}</option><option value="Startskript">{t('bundle.Startskript')}</option><option value="Anleitung">{t('bundle.Anleitung')}</option></select></label>
      </div></div>
      <div className="results-line"><span><b>{filtered.length}</b> {filtered.length === 1 ? t('catalog.resultOne') : t('catalog.resultMany')} {category !== 'Alle' && `${t('catalog.inCategory')} ${label(category)}`}</span><span>{t('catalog.ramHint')}</span></div>
      <div className="card-grid">{filtered.map(s => <StackCard key={s.name} stack={s}/>)}</div>
      {filtered.length === 0 && <p className="empty">{t('catalog.empty')}</p>}
    </div>
  </div>;
}
