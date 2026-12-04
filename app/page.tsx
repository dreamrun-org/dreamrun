import { Translation as T } from '@/components/Language';
import Link from 'next/link';
import Catalog from '@/components/Catalog';
import { katalogStacks, stacks } from '@/lib/stacks';
import { tr } from '@/lib/i18n';
import { BRAND_PATH } from '@/config/site';

export default function Home() {
  const L = (key: string) => <T {...tr(key)} />;
  return <div className="container repo-page">
    <div className="repo-breadcrumb"><span>{BRAND_PATH}</span><span className="sep">/</span><b>stacks</b><span className="badge-public">Public</span></div>
    <div className="repo-header">
      <div><h1 className="repo-title">{L('home.title')} <span className="count-badge">{stacks.length}</span></h1><p className="repo-lead">{L('home.lead')}</p></div>
    </div>
    <nav className="repo-tabs" aria-label="Stacks"><Link href="/stacks" className="active">Stacks <span className="count">{stacks.length}</span></Link><Link href="/hardware-check">{L('home.hardwareCheck')}</Link><Link href="/community">Community</Link></nav>
    <div className="flash flash-info"><span><b>{stacks.length} {L('home.flash')}</b> · {L('home.flashRest')}</span></div>
    <Catalog stacks={katalogStacks}/>
  </div>;
}
