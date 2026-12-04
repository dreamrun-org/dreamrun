import { Translation as T } from '@/components/Language';
import Link from 'next/link';
import Catalog from '@/components/Catalog';
import { katalogStacks, stacks } from '@/lib/stacks';
import { tr } from '@/lib/i18n';
import { BRAND_PATH } from '@/config/site';

export const metadata = {
  title: 'Alle Stacks',
  description: 'Alle lokalen KI-Stacks im Katalog: Modell, Hardware-Bedarf, Lizenz, Prüfstatus und Startskript auf einen Blick.',
};

export default function Page() {
  const L = (key: string) => <T {...tr(key)} />;
  const mitStart = stacks.filter((s) => s.pruefstatus === 'Startskript').length;
  const geprueft = stacks.filter((s) => s.verifikation === 'geprueft').length;
  return <div className="container repo-page">
    <div className="repo-breadcrumb"><Link href="/">{BRAND_PATH}</Link><span className="sep">/</span><b>stacks</b><span className="badge-public">Public</span></div>
    <div className="repo-header">
      <div><h1 className="repo-title">{L('catalog.allStacks')} <span className="count-badge">{stacks.length}</span></h1><p className="repo-lead">{L('home.lead')}</p></div>
    </div>
    <div className="marketplace-notice"><span>i</span><p><b>{stacks.length} {L('catalog.resultMany')}</b> · {mitStart} <T de="mit Startskript" en="with a start script" />, {geprueft} <T de="geprüft" en="verified" />.</p></div>
    <Catalog stacks={katalogStacks}/>
  </div>;
}
