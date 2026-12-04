import { Translation as T } from '@/components/Language';
import Link from 'next/link';
import { Download } from 'lucide-react';
import { bundles } from '@/lib/downloads';
import { tr } from '@/lib/i18n';
import { BRAND_PATH } from '@/config/site';
import { Bytes } from '@/components/Zahlen';

export const metadata = {
  title: 'Downloads',
  description: 'Manifeste, Anleitungen und Startskripte für alle Stacks als einzelne Dateien oder komplettes ZIP-Bundle.',
};

export default function Page() {
  const all = bundles();
  const total = all.reduce((sum, bundle) => sum + bundle.bytes, 0);
  const L = (key: string) => <T {...tr(key)} />;

  return <div className="container repo-page">
    <div className="repo-breadcrumb"><Link href="/">{BRAND_PATH}</Link><span className="sep">/</span><b>downloads</b><span className="badge-public">Public</span></div>
    <div className="repo-header">
      <div><h1 className="repo-title">{L('downloads.title')} <span className="count-badge">{all.length}</span></h1><p className="repo-lead">{L('downloads.leadA')}<Bytes value={total}/>{L('downloads.leadB')}</p></div>
      <div className="repo-actions"><Link href="/stacks" className="button">{L('downloads.toCatalog')}</Link></div>
    </div>
    <div className="flash flash-info"><span><b>{L('downloads.flash')}</b> · {L('downloads.flashRest')}</span></div>
    <div className="table-wrap">
      <table>
        <thead><tr><th>{L('downloads.colStack')}</th><th>{L('downloads.colFiles')}</th><th>{L('downloads.colSize')}</th><th>{L('downloads.colDownload')}</th></tr></thead>
        <tbody>{all.map(({ name, titel, titelEn, files, zip, bytes }) => <tr key={name}>
          <td><Link href={`/stacks/${name}/#downloads`}><b><T de={titel} en={titelEn}/></b></Link><br/><span className="file-row-meta">{files.map(f => f.name).join(' · ')}</span></td>
          <td>{files.length}</td>
          <td><Bytes value={bytes}/></td>
          <td>{zip ? <a className="button" href={`/downloads/${name}/${zip.name}`} download><Download size={14}/> ZIP</a> : '–'}</td>
        </tr>)}</tbody>
      </table>
    </div>
    <p className="dl-note">{L('downloads.note')}</p>
  </div>;
}
