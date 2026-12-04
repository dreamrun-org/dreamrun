import { Translation as T } from '@/components/Language';
import Link from 'next/link';
import Bibliothek from '@/components/Bibliothek';
import Beliebt from '@/components/Beliebt';
import { bibliotheken } from '@/lib/bibliotheken';

export const metadata = {
  title: 'Bibliotheken',
  description: 'Laufzeiten, Trainings-Frameworks und Werkzeuge hinter den Stacks – mit Lizenz, Installationsbefehl und offizieller Quelle.',
};

export default function Page() {
  return <T de={<> <div className="container repo-page">
    <div className="repo-breadcrumb"><Link href="/">:dreamrun</Link><span className="sep">/</span><b>bibliotheken</b><span className="badge-public">Public</span></div>
    <div className="repo-header">
      <div><h1 className="repo-title">Frameworks &amp; Libraries <span className="count-badge">{bibliotheken.length}</span></h1><p className="repo-lead">Die Bausteine hinter den Stacks: Laufzeiten, Trainings-Frameworks und Werkzeuge für eigene Projekte – mit Lizenz, Installationsbefehl und offizieller Download-Quelle.</p></div>
      <div className="repo-actions"><Link href="/stacks" className="button">Zu den Stacks</Link></div>
    </div>
    <div className="flash flash-info"><span><b>Direkt vom Hersteller</b> · Jeder Download führt zur offiziellen Release-, PyPI- oder Projektseite. Die Installationsbefehle sind die dokumentierten Standardbefehle der Projekte.</span></div>
    <Bibliothek/>
    <Beliebt/>
  </div> </>} en={<> <div className="container repo-page">
    <div className="repo-breadcrumb"><Link href="/">:dreamrun</Link><span className="sep">/</span><b>libraries</b><span className="badge-public">Public</span></div>
    <div className="repo-header">
      <div><h1 className="repo-title">Frameworks &amp; libraries <span className="count-badge">{bibliotheken.length}</span></h1><p className="repo-lead">The building blocks behind the stacks: runtimes, training frameworks and tools for your own projects – with licence, install command and the official download source.</p></div>
      <div className="repo-actions"><Link href="/stacks" className="button">Browse stacks</Link></div>
    </div>
    <div className="flash flash-info"><span><b>Straight from the source</b> · Every download leads to the official release, PyPI or project page. The install commands are the documented defaults of each project.</span></div>
    <Bibliothek/>
    <Beliebt/>
  </div> </>}/>;
}
