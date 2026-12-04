'use client';
import { useState } from 'react';
import CopyCommand from './CopyCommand';
import { useT } from './Language';

// Zwei Befehle mit Reitern: ein Befehl pro System.
export default function QuickStart({ stack }: { stack: string }) {
  const t = useT();
  const [system, setSystem] = useState<'mac' | 'windows'>('mac');
  const befehl = system === 'mac' ? `cd ${stack} && ./start.sh` : `cd ${stack}; .\\start.ps1`;
  return <div className="quickstart">
    <div className="quickstart-tabs" role="tablist" aria-label={t('detail.quickStart')}>
      <button type="button" role="tab" aria-selected={system === 'mac'} onClick={() => setSystem('mac')}>{t('detail.tabMac')}</button>
      <button type="button" role="tab" aria-selected={system === 'windows'} onClick={() => setSystem('windows')}>{t('detail.tabWindows')}</button>
    </div>
    <CopyCommand command={befehl}/>
  </div>;
}
