import { Translation as T } from '@/components/Language';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight, Download, FileCode2, FileDown, Link2, ShieldCheck } from 'lucide-react';
import { bundleFiles, bundleSources, bundleZip, fileLabel } from '@/lib/downloads';
import { stacks, type VerificationCheck } from '@/lib/stacks';
import { tr } from '@/lib/i18n';
import { licenseLabel, shortHash } from '@/lib/format';
import { feedbackFor, issueUrl } from '@/lib/feedback';
import { BRAND_PATH } from '@/config/site';
import CodeView from '@/components/CodeView';
import QuickStart from '@/components/QuickStart';
import StatusBadge from '@/components/StatusBadge';
import { Bytes, Datum, Gb } from '@/components/Zahlen';

// Stack-Seiten werden zur Laufzeit gerendert; die Bundle-Angaben liegen in
// data/bundles.json und brauchen kein Dateisystem.
export const dynamic = 'force-dynamic';

export async function generateMetadata({params}:{params:Promise<{name:string}>}): Promise<Metadata> {
  const {name} = await params;
  const stack = stacks.find(x => x.name === name);
  if (!stack) return { title: 'Stack nicht gefunden' };
  return {
    title: stack.titel,
    description: stack.kurzbeschreibung,
    openGraph: {
      title: stack.titel,
      description: stack.kurzbeschreibung,
      url: `/stacks/${stack.name}/`,
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: ':Dreamrun – Community für lokale KI-Stacks' }],
    },
  };
}

export default async function Page({params}:{params:Promise<{name:string}>}) {
  const {name} = await params;
  const s = stacks.find(x => x.name === name);
  if (!s) notFound();
  const files = bundleFiles(s.name);
  const zip = bundleZip(s.name);
  const sources = bundleSources(s.name);
  const hasStart = files.some(f => f.name === 'start.sh');
  const checks: VerificationCheck[] = s.fakten?.verification?.checks ?? [];
  const rueckmeldungen = feedbackFor(s.name);
  const L = (key: string, vars?: Record<string, string|number>) => <T {...tr(key, vars)} />;
  const istLink = (beleg?: string | null) => Boolean(beleg && /^https?:\/\//.test(beleg));
  const anleitung = <ol className="instruction-list"><T de={<>{s.anleitung.map((step,i) => <li key={i}><span>{String(i+1).padStart(2,'0')}</span>{step}</li>)}</>} en={<>{s.en.anleitung.map((step,i) => <li key={i}><span>{String(i+1).padStart(2,'0')}</span>{step}</li>)}</>}/></ol>;

  return <div className="container repo-page">
    <div className="repo-breadcrumb"><Link href="/">{BRAND_PATH}</Link><span className="sep">/</span><Link href="/stacks">stacks</Link><span className="sep">/</span><b>{s.name}</b><StatusBadge status={s.verifikation}/></div>
    <div className="repo-header">
      <div><h1 className="repo-title"><T de={s.titel} en={s.en.titel}/></h1><p className="repo-lead"><T de={s.beschreibung} en={s.en.beschreibung}/></p></div>
      <div className="repo-actions"><a href={s.github} target="_blank" rel="noreferrer" className="button">{L('detail.github')} <ArrowUpRight size={14}/></a>{s.huggingface && <a href={s.huggingface} target="_blank" rel="noreferrer" className="button">{L('detail.modelCard')} <ArrowUpRight size={14}/></a>}</div>
    </div>
    <nav className="repo-tabs" aria-label="Stack">
      <a href="#dateien" className="active"><FileCode2 size={14}/> {L('detail.tabFiles')} <span className="count">{sources.length}</span></a>
      <a href="#downloads"><FileDown size={14}/> {L('detail.tabDownloads')} <span className="count">{files.length}</span></a>
      <a href="#start">{L('detail.tabStart')}</a>
      <a href="#modell">{L('detail.tabModel')}</a>
      <a href="#hardware">{L('detail.tabHardware')}</a>
      <a href="#pruefbericht"><ShieldCheck size={14}/> {L('detail.tabReport')} <span className="count">{checks.length}</span></a>
      <a href="#community">{L('detail.tabCommunity')}</a>
    </nav>
    <div className="notice"><b>{L('detail.notice')}</b> {L('detail.noticeRest')}</div>
    <div className="detail-grid">
      <div>
        <section className="detail-section" id="dateien">
          <h2>{L('detail.tabFiles')} <span className="section-count">{sources.length}</span></h2>
          <p>{L('detail.filesIntro')}</p>
          <div className="file-list">{sources.map(f => <div className="file-row" key={f.pfad}><FileCode2 size={15}/><span>{f.pfad}</span><span className="file-row-meta">{f.code.replace(/\n$/,'').split('\n').length} {L('common.lines')} · {f.sprache}</span></div>)}</div>
          {sources.filter(f => f.pfad === 'dream.yaml').map(f => <CodeView datei={f} key={f.pfad}/>)}
        </section>
        <section className="detail-section" id="downloads">
          <h2>{L('detail.tabDownloads')} <span className="section-count">{files.length}</span></h2>
          <p>{L('detail.downloadsIntro')}</p>
          <div className="file-list">{files.map(f => <a className="file-row" key={f.name} href={`/downloads/${s.name}/${f.name}`} download><FileDown size={15}/><span className="dl-file">{f.name}</span><span className="file-row-meta"><T de={fileLabel[f.name]?.de ?? 'Datei'} en={fileLabel[f.name]?.en ?? 'File'}/> · <Bytes value={f.bytes}/></span><span className="file-row-action">{L('detail.get')}</span></a>)}</div>
          {zip && <div className="bundle-bar"><p>{L('detail.zipAll')} {zip.name}, <Bytes value={zip.bytes}/>.</p><a className="button button-primary" href={`/downloads/${s.name}/${zip.name}`} download><Download size={14}/> {L('detail.downloadZip')}</a></div>}
          <p className="dl-note">{L('detail.dlNote')}</p>
        </section>
        <section className="detail-section" id="start">
          <h2>{L('detail.quickStart')}</h2>
          <p>{hasStart ? L('detail.quickStartBundle') : L('detail.quickStartGuide')}</p>
          {hasStart ? <>
            <QuickStart stack={s.name}/>
            <details className="manual-steps">
              <summary>{L('detail.manual')}</summary>
              <p className="dl-note">{L('detail.manualHint')}</p>
              {anleitung}
            </details>
          </> : anleitung}
        </section>
        {s.fakten && <section className="detail-section" id="modell">
          <h2>{L('detail.tabModel')} <span className="section-count"><Gb value={s.fakten.groesseGb}/></span></h2>
          <p>{L('detail.modelIntro')}</p>
          <div className="table-wrap"><table><tbody>
            <tr><th>{L('detail.repo')}</th><td><a href={s.huggingface} target="_blank" rel="noreferrer">{s.fakten.repo}</a></td></tr>
            {s.fakten.baseModel ? <tr><th>{L('detail.baseModel')}</th><td><a href={`https://huggingface.co/${s.fakten.baseModel}`} target="_blank" rel="noreferrer">{s.fakten.baseModel}</a></td></tr> : null}
            <tr><th>{L('detail.file')}</th><td><code className="dl-file">{s.fakten.datei}</code></td></tr>
            <tr><th>{L('detail.revision')}</th><td><code className="dl-file">{shortHash(s.fakten.revision)}</code></td></tr>
            <tr><th>{L('detail.weights')}</th><td><Gb value={s.fakten.groesseGb}/></td></tr>
            {s.fakten.parameterB ? <tr><th>{L('detail.parameters')}</th><td>{s.fakten.parameterB} B</td></tr> : null}
            {s.fakten.quantisierung ? <tr><th>{L('detail.quantization')}</th><td>{s.fakten.quantisierung}</td></tr> : null}
            <tr><th>{L('common.modelLicense')}</th><td>{s.fakten.lizenzLink ? <a href={s.fakten.lizenzLink} target="_blank" rel="noreferrer"><T {...licenseLabel(s.fakten.lizenz)}/></a> : <T {...licenseLabel(s.fakten.lizenz)}/>}</td></tr>
            <tr><th>{L('common.codeLicense')}</th><td>{s.fakten.codeLizenz ?? '–'}</td></tr>
            <tr><th>{L('common.commercialUse')}</th><td>{L(`commercial.${s.fakten.gewerblich}`)}{s.fakten.gewerblich === 'ja-mit-auflagen' && s.fakten.lizenzLink ? <span className="conditions"> · <a href={s.fakten.lizenzLink} target="_blank" rel="noreferrer">{L('detail.licenseConditions')}</a></span> : null}{s.fakten.gewerblich === 'nein' ? <span className="conditions"> · {L('commercial.onlyPrivate')}</span> : null}{s.fakten.gewerblich === 'pruefen' ? <span className="conditions"> · {L('commercial.checkLicense')}</span> : null}</td></tr>
            <tr><th>{L('detail.queriedOn')}</th><td><Datum iso={s.fakten.geprueftAm}/></td></tr>
          </tbody></table></div>
          {s.fakten.gewerblich === 'pruefen' && <p className="license-warning"><ShieldCheck size={14}/> {L('commercial.checkLicense')}{s.fakten.lizenzLink ? <> – <a href={s.fakten.lizenzLink} target="_blank" rel="noreferrer">{s.fakten.lizenzLink}</a></> : null}</p>}
          {s.fakten.gewerblich === 'nein' && <p className="license-warning"><ShieldCheck size={14}/> {L('commercial.onlyPrivate')}{s.fakten.lizenzLink ? <> – <a href={s.fakten.lizenzLink} target="_blank" rel="noreferrer">{L('detail.licenseConditions')}</a></> : null}</p>}
        </section>}
        <section className="detail-section" id="hardware">
          <h2>{L('detail.hardwareTitle')}</h2>
          <div className="table-wrap"><table><tbody>
            <tr><th>{L('common.devices')}</th><td>{s.hardware.map(h => <span key={h}><T de={h} en={h === 'Mac Apple Silicon' ? 'Apple Silicon' : h === 'nur CPU' ? 'CPU only' : h}/>{' '}</span>)}</td></tr>
            <tr><th>{L('common.ram')}</th><td>
              <div>{L('detail.ramMinLabel', {gb: s.fakten?.minSpeicherGb ?? s.ram})}</div>
              <div className="hardware-sub">{L('detail.ramRecommended', {gb: s.fakten?.empfohlenGb ?? s.ram})}</div>
            </td></tr>
            {(s.fakten?.minVramGb ?? s.vram) > 0 && <tr><th>{L('common.vram')}</th><td>{L('detail.vramMinLabel', {gb: s.fakten?.minVramGb ?? s.vram})}</td></tr>}
          </tbody></table></div>
          <p className="dl-note">{L('detail.hardwareFormula')}</p>
        </section>
        <section className="detail-section" id="pruefbericht">
          <h2>{L('detail.reportTitle')} <StatusBadge status={s.verifikation}/></h2>
          <p>{L('detail.reportIntro')}</p>
          <p className="dl-note">{L('detail.reportBadge')} {L('detail.reportRule')}</p>
          {checks.length === 0 ? <p className="empty">{L('detail.reportEmpty')}</p> : <div className="check-list">{checks.map(check => <div className="check-row" key={check.id}>
            <div className="check-body"><b>{L(`checks.${check.id}`)}</b><small>{L(`checks.result.${check.id}.${check.status}`)}</small></div>
            <span className={`check-status check-${check.status}`}>{L(`status.${check.status}`)}</span>
            <div className="check-evidence">
              <span className="check-evidence-label">{L('checks.evidence')}</span>
              {check.evidence
                ? istLink(check.evidence)
                  ? <a className="check-evidence-link" href={check.evidence} target="_blank" rel="noreferrer"><Link2 size={12}/> {check.evidence}</a>
                  : <code className="check-evidence-value">{check.evidence}</code>
                : <span className="check-evidence-none">{L('checks.noEvidence')}</span>}
              {check.evidenceNote && <span className="check-evidence-note">{check.evidenceNote}</span>}
            </div>
          </div>)}</div>}
          <p className="dl-note">{checks.length} <T de="Prüfungen, Stand" en="checks, as of" /> <Datum iso={s.fakten?.verification?.checkedAt ?? s.fakten?.geprueftAm ?? '2026-12-03'}/>. <a href={`/downloads/${s.name}/dream.yaml`} download>{L('detail.reportManifest')}</a></p>
        </section>
        <section className="detail-section" id="community">
          <h2>{L('detail.communityTitle')} <span className="section-count">{rueckmeldungen.length}</span></h2>
          <p>{L('detail.communityIntro')}</p>
          <div className="table-wrap"><table><thead><tr><th>{L('detail.feedbackDevice')}</th><th>{L('detail.feedbackRam')}</th><th>{L('detail.feedbackResult')}</th><th>{L('detail.feedbackSpeed')}</th></tr></thead><tbody>
            {rueckmeldungen.length ? rueckmeldungen.map((r, i) => <tr key={i}><td>{r.geraet}</td><td>{r.ram}</td><td>{L(`result.${r.ergebnis}`)}</td><td>{r.tokensProSekunde}</td></tr>) : <tr><td colSpan={4}>{L('detail.communityEmpty')} {L('detail.communityCta')}</td></tr>}
          </tbody></table></div>
          <div className="button-row"><a className="button button-primary" href={issueUrl(s.name, s.titel)} target="_blank" rel="noreferrer">{L('detail.report')} <ArrowUpRight size={14}/></a></div>
        </section>
      </div>
      <aside className="report">
        <div className="eyebrow muted">{L('detail.glance')}</div>
        <h2>{L('detail.brief')}</h2>
        <p>{L('detail.briefIntro')}</p>
        <dl>
          <div><dt>{L('detail.tabModel')}</dt><dd>{s.fakten ? s.fakten.repo : L('detail.noModel')}</dd></div>
          <div><dt>{L('common.modelLicense')}</dt><dd><T {...licenseLabel(s.fakten?.lizenz ?? s.lizenz)}/></dd></div>
          <div><dt>{L('detail.weights')}</dt><dd>{s.fakten ? <Gb value={s.fakten.groesseGb}/> : '–'}</dd></div>
          <div><dt>{L('detail.ramFree')}</dt><dd>{s.fakten?.minSpeicherGb ?? s.ram} GB</dd></div>
          <div><dt>{L('detail.ramDevice')}</dt><dd>{s.fakten?.empfohlenGb ?? s.ram} GB RAM</dd></div>
          <div><dt>{L('common.commercialUse')}</dt><dd>{L(`commercial.${s.fakten?.gewerblich ?? 'pruefen'}`)}</dd></div>
          <div><dt>{L('badge.legendTitle')}</dt><dd>{L(`badge.${s.verifikation}`)}</dd></div>
          <div><dt>{L('detail.queriedOn')}</dt><dd><Datum iso={s.fakten?.geprueftAm ?? '2026-12-03'}/></dd></div>
          <div><dt>{L('common.files')}</dt><dd>{sources.length}</dd></div>
        </dl>
        <small>{L('detail.briefSmall')}</small>
      </aside>
    </div>
  </div>;
}
