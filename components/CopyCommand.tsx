'use client';
import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { useLanguage } from './Language';
export default function CopyCommand({command}: {command: string}) {
  const en = useLanguage().language === 'en';
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  async function copy() { try { await navigator.clipboard.writeText(command); setState('copied'); } catch { setState('failed'); } }
  const label = state === 'copied' ? (en ? 'Copied' : 'Kopiert') : state === 'failed' ? (en ? 'Please copy manually' : 'Bitte manuell kopieren') : (en ? 'Copy' : 'Kopieren');
  return <div className="command"><code>{command}</code><button type="button" onClick={copy}>{state === 'copied' ? <Check size={16}/> : <Copy size={16}/>} {label}</button></div>;
}
