'use client';
import Link from 'next/link';
import { ArrowUpRight, AudioLines, Bot, Code2, FileText, Image, MessageCircle, Cpu } from 'lucide-react';
import type { KatalogStack } from '@/lib/stacks';
import { useLanguage, useT } from './Language';
import { formatGb } from '@/lib/format';

const icons: Record<string, typeof MessageCircle> = { Chat: MessageCircle, Bild: Image, Audio: AudioLines, Agenten: Bot, Code: Code2, Dokumente: FileText };

export default function StackCard({ stack }: { stack: KatalogStack }) {
  const { language } = useLanguage();
  const t = useT();
  const en = language === 'en';
  const Icon = icons[stack.kategorie] || Cpu;
  return <Link href={`/stacks/${stack.name}/`} className="stack-row">
    <span className="stack-row-icon"><Icon size={16} strokeWidth={1.8}/></span>
    <span className="stack-row-name">{en ? stack.en.titel : stack.titel}</span>
    <span className="stack-row-side">
      <span className={`badge badge-${stack.verifikation}`} title={t(`badge.${stack.verifikation}Hint`)}>{t(`badge.${stack.verifikation}`)}</span>
      <ArrowUpRight size={15} className="stack-row-arrow"/>
    </span>
    <span className="stack-row-desc">{en ? stack.en.kurzbeschreibung : stack.kurzbeschreibung}</span>
    <span className="stack-row-meta">
      {stack.fakten && <code className="stack-row-cmd">{formatGb(stack.fakten.groesseGb, language)} {t('common.model')}</code>}
      <span className="tag">{t('common.from')} {stack.empfohlen} GB RAM</span>
      {stack.vram > 0 && <span className="tag">{stack.vram} GB VRAM</span>}
      {stack.fakten && <span className="tag">{stack.fakten.lizenz.replace('(Basis-Modell)', t('license.baseModel'))}</span>}
      <span className={`tag tag-commercial commercial-${stack.gewerblich}`}>{t(`commercial.short.${stack.gewerblich}`)}</span>
      {stack.hardware.slice(0, 2).map(h => <span className="tag" key={h}>{t(`hardware.${h === 'Mac Apple Silicon' ? 'MacApple' : h === 'nur CPU' ? 'nurCPU' : 'NVIDIA'}`)}</span>)}
    </span>
  </Link>;
}
