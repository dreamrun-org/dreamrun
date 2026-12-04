import { Translation as T } from '@/components/Language';
import Link from 'next/link';
import { ArrowUpRight, CircleHelp, Github, ShieldCheck } from 'lucide-react';
import { GITHUB_URL } from '@/config/site';
import { stacks } from '@/lib/stacks';

export const metadata = {
  title: 'Community',
  description: 'Wie du Ergebnisse meldest, Stacks einreichst und die Dreamrun-Dokumentation verbesserst.',
};

const meldung = `${GITHUB_URL}/issues/new?template=runs-on-my-device.yml`;
const ideen = `${GITHUB_URL}/issues`;
const verhaltenskodex = `${GITHUB_URL}/blob/main/CODE_OF_CONDUCT.md`;
const mitmachen = `${GITHUB_URL}/blob/main/CONTRIBUTING.md`;

export default function Page() {
  return <T de={<>
    <div className="container inner-page reading-page">
      <div className="page-heading">
        <div className="eyebrow muted">MENSCHEN HINTER DREAMRUN / COMMUNITY</div>
        <h1>Zusammen geht <span>mehr.</span></h1>
        <p>Dreamrun wächst durch Rückmeldungen: ob ein Stack auf deinem Gerät läuft, wo eine Anleitung klemmt und welches Modell fehlt. Alles läuft über GitHub – ohne separaten Chat-Kanal.</p>
      </div>
      <div className="prose">
        <section>
          <span className="section-number">01 / RÜCKMELDUNGEN</span>
          <h2>Sag uns, ob es läuft.</h2>
          <p>Jede Stack-Seite hat einen Knopf <b>Ergebnis melden</b>. Er öffnet ein vorausgefülltes GitHub-Issue mit Gerät, Arbeitsspeicher, Ergebnis und Geschwindigkeit. Nach der Auswertung erscheint deine Meldung in der Tabelle <b>Community</b> auf genau dieser Stack-Seite – mit Gerät, RAM, Ergebnis und Tokens pro Sekunde.</p>
          <p>Die {stacks.length} Stacks im Katalog sind nach diesem Muster aufgebaut. Wenn dir eine Angabe falsch erscheint, ist die Meldung der schnellste Weg zur Korrektur.</p>
          <div className="button-row"><a className="button button-dark" href={meldung} target="_blank" rel="noreferrer">Ergebnis melden <ArrowUpRight size={14}/></a><Link className="button" href="/stacks">Stack auswählen</Link></div>
        </section>
        <section>
          <span className="section-number">02 / FEHLER UND IDEEN</span>
          <h2>Ein Issue ist ein Beitrag.</h2>
          <p>Für Fehler, fehlende Stacks und Verbesserungen gibt es die GitHub-Issues. Hilfreich ist immer: welcher Stack, welches Betriebssystem und Gerät, was du erwartet hast und was passiert ist. Bei Startproblemen bitte die vollständige Ausgabe des Skripts mitschicken – sie enthält die Meldung, an der wir ansetzen können.</p>
          <p>Für offene Fragen und längere Diskussionen nutzen wir dieselben Issues im Repository. Alles ist öffentlich und bleibt nachvollziehbar.</p>
          <div className="button-row"><a className="button" href={ideen} target="_blank" rel="noreferrer"><Github size={15}/> Issues öffnen</a><a className="button" href={GITHUB_URL} target="_blank" rel="noreferrer"><Github size={15}/> Repository</a></div>
        </section>
        <section>
          <span className="section-number">03 / STACK EINREICHEN</span>
          <h2>Teile deine Entdeckung.</h2>
          <p>Du kennst eine Kombination aus Code und Modell, die lokal gut funktioniert? Reiche sie ein – mit Code-Repository, Modell-Repository, Beschreibung und getesteter Hardware. Wir prüfen die Angaben, erzeugen das Manifest und nehmen den Stack in den Katalog auf, sobald die Prüfungen belegt sind.</p>
          <p>Das Format ist vollständig in der <Link href="/werkstatt">Werkstatt</Link> dokumentiert, inklusive Beispiel und JSON-Schema.</p>
          <div className="button-row"><Link className="button button-dark" href="/einreichen">Stack einreichen <ArrowUpRight size={14}/></Link><Link className="button" href="/werkstatt">Manifest-Format</Link></div>
        </section>
        <section>
          <span className="section-number">04 / MITEINANDER</span>
          <h2>Freundlich, konkret, nachvollziehbar.</h2>
          <p>Für alle Beiträge gilt der Contributor Covenant als Verhaltenskodex. Kurz gesagt: respektvoll bleiben, Kritik an der Sache üben, Annahmen offenlegen und keine Angaben erfinden. Wer einen Stack pflegt, nennt sich im Manifest unter <code>metadata.maintainer.github</code>.</p>
          <div className="roles">
            <div><b>01 · Einsteiger</b><p>Entdecke lokale KI, stelle Fragen und probiere aus. Jede Rückmeldung hilft.</p></div>
            <div><b>02 · Tester</b><p>Teste Stacks auf deinem Gerät und teile Ergebnis, RAM und Geschwindigkeit.</p></div>
            <div><b>03 · Kurator</b><p>Prüfe Angaben, Anleitungen und Prüfberichte und melde Abweichungen.</p></div>
            <div><b>04 · Maintainer</b><p>Pflege ein Projekt, beantworte Issues und halte das Manifest aktuell.</p></div>
          </div>
          <div className="notice"><b>Kein stilles Mitlesen:</b> Rückmeldungen und Issues sind öffentlich. Bitte keine persönlichen Daten in Meldungen schreiben; Gerät, Betriebssystem und Speicher reichen für die Auswertung.</div>
          <div className="button-row"><a className="button" href={verhaltenskodex} target="_blank" rel="noreferrer"><ShieldCheck size={15}/> Verhaltenskodex</a><a className="button" href={mitmachen} target="_blank" rel="noreferrer"><CircleHelp size={15}/> Mitmachen</a></div>
        </section>
      </div>
    </div>
  </>} en={<>
    <div className="container inner-page reading-page">
      <div className="page-heading">
        <div className="eyebrow muted">PEOPLE BEHIND DREAMRUN / COMMUNITY</div>
        <h1>We can do <span>more together.</span></h1>
        <p>Dreamrun grows through feedback: whether a stack runs on your machine, where a guide fails and which model is missing. Everything happens on GitHub – no separate chat channel.</p>
      </div>
      <div className="prose">
        <section>
          <span className="section-number">01 / RESULT REPORTS</span>
          <h2>Tell us whether it runs.</h2>
          <p>Every stack page has a <b>Report your result</b> button. It opens a prefilled GitHub issue with device, memory, result and speed. After review, your report appears in the <b>Community</b> table on that same stack page – with device, RAM, result and tokens per second.</p>
          <p>The {stacks.length} stacks in the catalogue follow this pattern. If something looks wrong, a report is the fastest route to a correction.</p>
          <div className="button-row"><a className="button button-dark" href={meldung} target="_blank" rel="noreferrer">Report your result <ArrowUpRight size={14}/></a><Link className="button" href="/stacks">Choose a stack</Link></div>
        </section>
        <section>
          <span className="section-number">02 / BUGS AND IDEAS</span>
          <h2>An issue is a contribution.</h2>
          <p>Bugs, missing stacks and improvements go to GitHub issues. Always helpful: which stack, which operating system and device, what you expected and what happened. For start-up problems, include the full script output – it contains the message we can act on.</p>
          <p>Open questions and longer discussions use the same issues in the repository. Everything is public and stays traceable.</p>
          <div className="button-row"><a className="button" href={ideen} target="_blank" rel="noreferrer"><Github size={15}/> Open issues</a><a className="button" href={GITHUB_URL} target="_blank" rel="noreferrer"><Github size={15}/> Repository</a></div>
        </section>
        <section>
          <span className="section-number">03 / SUBMIT A STACK</span>
          <h2>Share your discovery.</h2>
          <p>Know a combination of code and model that works well locally? Submit it – with code repository, model repository, description and tested hardware. We check the details, generate the manifest and add the stack to the catalogue once its checks have evidence.</p>
          <p>The format is fully documented in the <Link href="/werkstatt">workshop</Link>, including an example and the JSON schema.</p>
          <div className="button-row"><Link className="button button-dark" href="/einreichen">Submit a stack <ArrowUpRight size={14}/></Link><Link className="button" href="/werkstatt">Manifest format</Link></div>
        </section>
        <section>
          <span className="section-number">04 / WORKING TOGETHER</span>
          <h2>Friendly, specific, traceable.</h2>
          <p>All contributions follow the Contributor Covenant as code of conduct. In short: stay respectful, criticise the work, state your assumptions and never invent data. Whoever maintains a stack names themselves in the manifest under <code>metadata.maintainer.github</code>.</p>
          <div className="roles">
            <div><b>01 · Beginner</b><p>Discover local AI, ask questions and try things. Every report helps.</p></div>
            <div><b>02 · Tester</b><p>Test stacks on your machine and share result, RAM and speed.</p></div>
            <div><b>03 · Curator</b><p>Check facts, guides and reports and flag anything that does not match.</p></div>
            <div><b>04 · Maintainer</b><p>Maintain a project, answer issues and keep the manifest current.</p></div>
          </div>
          <div className="notice"><b>Nothing is private here:</b> reports and issues are public. Please keep personal data out of them; device, operating system and memory are enough for the review.</div>
          <div className="button-row"><a className="button" href={verhaltenskodex} target="_blank" rel="noreferrer"><ShieldCheck size={15}/> Code of conduct</a><a className="button" href={mitmachen} target="_blank" rel="noreferrer"><CircleHelp size={15}/> Contributing</a></div>
        </section>
      </div>
    </div>
  </>}/>;
}
