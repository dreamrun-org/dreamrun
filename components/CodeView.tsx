'use client';
import { useState } from 'react';
import { Check, Copy, FileCode2 } from 'lucide-react';
import { useT } from './Language';
import type { StackFile } from '@/lib/stacks';

const TOKEN = /(^\s*[\w.-]+)(?=:)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|(#[^\n]*|\/\/[^\n]*)|(\b(?:import|from|def|return|for|in|if|elif|else|while|with|as|True|False|None|class|await|async|const|let|export|print|pipe)\b)|\b(\d+(?:\.\d+)?)\b/g;

function Line({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  TOKEN.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = TOKEN.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const cls = match[1] ? 'tok-prop' : match[2] ? 'tok-str' : match[3] ? 'tok-com' : match[4] ? 'tok-key' : 'tok-num';
    parts.push(<span key={`${match.index}-${match[0]}`} className={cls}>{match[0]}</span>);
    last = match.index + match[0].length;
    if (match[0].length === 0) TOKEN.lastIndex += 1;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

export default function CodeView({ datei }: { datei: StackFile }) {
  const t = useT();
  const [copied, setCopied] = useState(false);
  const lines = datei.code.replace(/\n$/, '').split('\n');

  async function copy() {
    try {
      await navigator.clipboard.writeText(datei.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return <div className="code-panel">
    <div className="code-panel-head">
      <span className="code-file"><FileCode2 size={14}/>{datei.pfad}</span>
      <span className="code-lines">{lines.length} {t('common.lines')} · {datei.sprache}</span>
      <button type="button" className="code-copy" onClick={copy}>
        {copied ? <Check size={13}/> : <Copy size={13}/>}
        {copied ? t('code.copied') : t('code.copy')}
      </button>
    </div>
    <div className="code-scroll">
      <table className="code-table"><tbody>
        {lines.map((line, i) => <tr key={i}><td className="code-ln">{i + 1}</td><td className="code-src">{line ? <Line text={line}/> : '\u00a0'}</td></tr>)}
      </tbody></table>
    </div>
  </div>;
}
