'use client';
import { useState } from 'react';
import type { KatalogStack } from '@/lib/stacks';
import StackCard from './StackCard';
import { useT } from './Language';

export default function HardwareCheck({stacks}: {stacks: KatalogStack[]}) {
  const t = useT();
  const [device, setDevice] = useState('Mac Apple Silicon');
  const [ram, setRam] = useState(8);
  const [vram, setVram] = useState(8);
  const [commercial, setCommercial] = useState('Alle');
  // NVIDIA requires both system RAM and dedicated graphics memory.
  const matches = stacks.filter(s => s.hardware.includes(device) && s.empfohlen <= ram && (device !== 'NVIDIA' || s.vram <= vram) && (commercial === 'Alle' || s.gewerblich === commercial));
  return <><div className="filter-panel hardware-panel">
    <label>{t('detail.feedbackDevice')}<select value={device} onChange={e => setDevice(e.target.value)}><option>Mac Apple Silicon</option><option>NVIDIA</option><option value="nur CPU">{t('hardware.nurCPU')}</option></select></label>
    <label>{t('common.ram')}<select value={ram} onChange={e => setRam(Number(e.target.value))}>{[8,16,32,64].map(n => <option key={n} value={n}>{n}{n === 64 ? '+' : ''} GB</option>)}</select></label>
    {device === 'NVIDIA' && <label>{t('common.vram')}<select value={vram} onChange={e => setVram(Number(e.target.value))}>{[4,8,16,32,64].map(n => <option key={n} value={n}>{n}{n === 64 ? '+' : ''} GB</option>)}</select></label>}
    <label>{t('catalog.commercial')}<select value={commercial} onChange={e => setCommercial(e.target.value)}><option value="Alle">{t('catalog.allCommercial')}</option><option value="ja">{t('catalog.commercialJa')}</option><option value="ja-mit-auflagen">{t('catalog.commercialConditions')}</option><option value="nein">{t('catalog.commercialNo')}</option><option value="pruefen">{t('catalog.commercialCheck')}</option></select></label>
  </div>
  <p className="results-line">{matches.length} {matches.length === 1 ? t('catalog.resultOne') : t('catalog.resultMany')} · {t('catalog.ramHint')}</p>
  <div className="card-grid">{matches.map(s => <StackCard key={s.name} stack={s}/>)}</div>
  {matches.length === 0 && <p className="empty">{t('catalog.empty')}</p>}</>;
}
