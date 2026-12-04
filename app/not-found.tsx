import { Translation as T } from '@/components/Language';
import Link from 'next/link';
import { ArrowUpRight, Cpu, LayoutGrid } from 'lucide-react';
import { GITHUB_URL } from '@/config/site';
import { stacks } from '@/lib/stacks';

export const metadata = { title: 'Seite nicht gefunden' };

const fehlerMelden = `${GITHUB_URL}/issues/new?title=${encodeURIComponent('Toter Link auf dreamrun')}`;

export default function NotFound() {
  return <T de={<>
    <div className="container inner-page reading-page">
      <div className="page-heading">
        <div className="eyebrow muted">FEHLER 404 / NICHT GEFUNDEN</div>
        <h1>Diese Seite <span>gibt es nicht.</span></h1>
        <p>Vielleicht wurde sie verschoben, umbenannt oder der Link hat sich vertippt. Der Rest von Dreamrun ist noch da.</p>
      </div>
      <div className="prose">
        <section>
          <p>Alle {stacks.length} Stacks, die Anleitungen und die Prüfberichte findest du im Katalog. Wenn du einen Speicherwert prüfen willst, hilft der Hardware-Check. Und wenn ein Link von uns hierher geführt hat, melde ihn bitte – dann reparieren wir ihn.</p>
          <div className="button-row">
            <Link className="button button-dark" href="/stacks"><LayoutGrid size={15}/> Alle Stacks</Link>
            <Link className="button" href="/hardware-check"><Cpu size={15}/> Hardware-Check</Link>
            <Link className="button" href="/">Startseite</Link>
          </div>
          <p><a href={fehlerMelden} target="_blank" rel="noreferrer">Toten Link melden <ArrowUpRight size={14}/></a></p>
        </section>
      </div>
    </div>
  </>} en={<>
    <div className="container inner-page reading-page">
      <div className="page-heading">
        <div className="eyebrow muted">ERROR 404 / NOT FOUND</div>
        <h1>This page <span>does not exist.</span></h1>
        <p>It may have moved, been renamed, or the link has a typo. The rest of Dreamrun is still here.</p>
      </div>
      <div className="prose">
        <section>
          <p>All {stacks.length} stacks, the guides and the verification reports are in the catalogue. If you want to check a memory requirement, the hardware check helps. And if a link of ours brought you here, please report it – we will fix it.</p>
          <div className="button-row">
            <Link className="button button-dark" href="/stacks"><LayoutGrid size={15}/> All stacks</Link>
            <Link className="button" href="/hardware-check"><Cpu size={15}/> Hardware check</Link>
            <Link className="button" href="/">Home</Link>
          </div>
          <p><a href={fehlerMelden} target="_blank" rel="noreferrer">Report a dead link <ArrowUpRight size={14}/></a></p>
        </section>
      </div>
    </div>
  </>}/>;
}
