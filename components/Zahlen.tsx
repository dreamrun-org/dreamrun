'use client';
import { useLanguage } from './Language';
import { formatDate, formatGb, formatNumber, ramMinimum, vramMinimum } from '@/lib/format';

export function Gb({ value }: { value: number }) {
  const { language } = useLanguage();
  return <>{formatGb(value, language)}</>;
}

export function Zahl({ value }: { value: number }) {
  const { language } = useLanguage();
  return <>{formatNumber(value, language)}</>;
}

export function Ram({ value }: { value: number }) {
  const { language } = useLanguage();
  return <>{ramMinimum(value, language)}</>;
}

export function Vram({ value }: { value: number }) {
  const { language } = useLanguage();
  return <>{vramMinimum(value, language)}</>;
}

export function Datum({ iso }: { iso: string }) {
  const { language } = useLanguage();
  return <>{formatDate(iso, language)}</>;
}

export function Bytes({ value }: { value: number }) {
  const { language } = useLanguage();
  const size = value < 1024 ? `${value} B` : value < 1048576 ? `${Math.round(value / 1024)} KB` : `${formatNumber(value / 1048576, language, 1)} MB`;
  const label = language === 'de' ? 'Größe' : 'size';
  return <span aria-label={`${label}: ${size}`}>{size}</span>;
}
