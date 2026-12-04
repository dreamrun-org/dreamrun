'use client';
import { useT } from './Language';

export default function StatusBadge({ status, className = '' }: { status: string; className?: string }) {
  const t = useT();
  return <span className={`badge badge-${status} ${className}`.trim()} title={t(`badge.${status}Hint`)}>{t(`badge.${status}`)}</span>;
}
