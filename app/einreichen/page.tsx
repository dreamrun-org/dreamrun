import { Translation as T } from '@/components/Language';
import { ArrowUpRight } from 'lucide-react';
import CodeView from '@/components/CodeView';
import { SUBMIT_REPO } from '@/lib/site';
import type { StackFile } from '@/lib/stacks';

export const metadata = {
  title: 'Stack einreichen',
  description: 'Reiche einen lokalen KI-Stack mit Code, Modell, Lizenz und getesteter Hardware für den Dreamrun-Katalog ein.',
};

const vorlageText = `### Stack-Name (Slug)

z. B. chat-mein-modell

### Anzeigename

### Kurzbeschreibung (DE / EN)

### Kategorie

chat | image | audio | agents | code | documents | other

### Code-Repository

https://github.com/organisation/projekt

### Modell-Repository (Hugging Face)

https://huggingface.co/organisation/modell

### Laufzeit und Datei

Engine, Dateiname, Revision (Commit-Hash), Format, Quantisierung

### Getestete Hardware

Gerät, Chip, RAM, VRAM, Betriebssystem

### Lizenzen

Code-Lizenz, Modell-Lizenz, Link zum Lizenztext

### Gewerbliche Nutzung

yes | yes_with_conditions | no | check

### Schon getestet?

Startskript, Health-Check, eine Beispielanfrage – was hat funktioniert?
`;

const vorlage: StackFile = { pfad: 'stack-vorschlag.md', sprache: 'Markdown', code: vorlageText };

const issueUrl = `${SUBMIT_REPO}/issues/new?template=submit-stack.yml&title=${encodeURIComponent('Stack-Vorschlag: ')}`;

function SubmitButton({ label }: { label: string }) {
  if (!SUBMIT_REPO) return null;
  return <a href={issueUrl} target="_blank" rel="noreferrer" className="button button-dark">{label} <ArrowUpRight size={16}/></a>;
}

export default function Page() {
  return <T de={<>
    <div className="container inner-page reading-page">
      <div className="page-heading">
        <div className="eyebrow muted">GEMEINSAM WACHSEN / EINREICHEN</div>
        <h1>Teile deine <span>Entdeckung.</span></h1>
        <p>Du kennst eine spannende Kombination aus Code und Modell? Hilf uns, sie für andere auffindbar zu machen.</p>
      </div>
      <div className="prose">
        <section>
          <h2>So reichst du einen Stack ein</h2>
          <p>Halte den Link zum Code, den Link zum Modell, eine kurze Beschreibung und deine getestete Hardware bereit. Diese Angaben werden später zu einem <code>dream.yaml</code>-Manifest – die Vorlage unten zeigt, welche Felder die Einreichung abfragt.</p>
          <div className="notice"><b>Öffentlicher Vorschlag:</b> Das Issue ist öffentlich und lässt sich gemeinsam besprechen. Bitte keine persönlichen Daten eintragen; Gerät, Betriebssystem und Speicher reichen.</div>
          <SubmitButton label="GitHub-Issue vorbereiten" />
          <CodeView datei={vorlage} />
          <p>Zum Erstellen des Issues benötigst du ein GitHub-Konto. Die Angaben werden erst nach deinem Absenden öffentlich. Der Button öffnet die Vorlage <code>submit-stack.yml</code> im Repository <code>{SUBMIT_REPO.replace('https://github.com/', '')}</code>.</p>
        </section>
        <section>
          <span className="section-number">01 / WAS DANACH PASSIERT</span>
          <h2>Vom Issue zum Katalog.</h2>
          <ol>
            <li>Wir prüfen die Links, die Lizenzen und die getestete Hardware.</li>
            <li>Aus den Angaben entsteht ein Manifest nach dem Format aus der <a href="/werkstatt">Werkstatt</a>.</li>
            <li>Das Manifest wird gegen das JSON-Schema geprüft und die Prüfungen werden berechnet.</li>
            <li>Sobald die Prüfungen belegt sind, erscheint der Stack im Katalog – mit Plakette, gewerblicher Nutzung und Startskript.</li>
          </ol>
          <p>Du musst kein Manifest schreiben: Die Einreichung sammelt die Angaben, das Manifest entsteht daraus. Wenn du es selbst vorbereiten möchtest, findest du Beispiel und Felder in der <a href="/werkstatt">Werkstatt</a>.</p>
        </section>
        <section>
          <span className="section-number">02 / GUT ZU WISSEN</span>
          <h2>Was eine Einreichung stark macht.</h2>
          <ul>
            <li>Eine feste Modell-Revision (Commit-Hash) statt eines Branches.</li>
            <li>Die SHA256-Prüfsumme der Modelldatei, wenn Hugging Face sie liefert.</li>
            <li>Eine Lizenz mit Link zum Originaltext und eine klare Angabe zur gewerblichen Nutzung.</li>
            <li>Ein echter Test: Startskript, Health-Check und eine Beispielanfrage.</li>
          </ul>
          <p>Für Rückmeldungen zu bestehenden Stacks gibt es auf jeder Stack-Seite den Knopf <b>Ergebnis melden</b>. Allgemeine Fragen und Ideen sammeln wir in der <a href="/community">Community</a>.</p>
        </section>
      </div>
    </div>
  </>} en={<>
    <div className="container inner-page reading-page">
      <div className="page-heading">
        <div className="eyebrow muted">GROW TOGETHER / SUBMIT</div>
        <h1>Share your <span>discovery.</span></h1>
        <p>Know an interesting combination of code and model? Help others discover it.</p>
      </div>
      <div className="prose">
        <section>
          <h2>How to submit a stack</h2>
          <p>Have the code link, the model link, a short description and your tested hardware ready. These details later become a <code>dream.yaml</code> manifest – the template below shows which fields the submission asks for.</p>
          <div className="notice"><b>Public proposal:</b> The issue is public and can be discussed together. Please keep personal data out; device, operating system and memory are enough.</div>
          <SubmitButton label="Prepare GitHub issue" />
          <CodeView datei={vorlage} />
          <p>Creating an issue requires a GitHub account. The details become public only after you submit them. The button opens the <code>submit-stack.yml</code> template in <code>{SUBMIT_REPO.replace('https://github.com/', '')}</code>.</p>
        </section>
        <section>
          <span className="section-number">01 / WHAT HAPPENS NEXT</span>
          <h2>From issue to catalogue.</h2>
          <ol>
            <li>We check the links, the licences and the tested hardware.</li>
            <li>The details become a manifest in the format described in the <a href="/werkstatt">workshop</a>.</li>
            <li>The manifest is validated against the JSON schema and the checks are computed.</li>
            <li>Once the checks have evidence, the stack appears in the catalogue – with badge, commercial use and start script.</li>
          </ol>
          <p>You do not need to write a manifest: the submission collects the details and the manifest is created from them. If you want to prepare it yourself, the example and fields are in the <a href="/werkstatt">workshop</a>.</p>
        </section>
        <section>
          <span className="section-number">02 / GOOD TO KNOW</span>
          <h2>What makes a submission strong.</h2>
          <ul>
            <li>A pinned model revision (commit hash) instead of a branch.</li>
            <li>The SHA256 of the model file when Hugging Face provides it.</li>
            <li>A licence with a link to the original text and a clear commercial-use value.</li>
            <li>A real test: start script, health check and one sample request.</li>
          </ul>
          <p>For feedback on existing stacks, every stack page has a <b>Report your result</b> button. General questions and ideas are collected in the <a href="/community">community</a>.</p>
        </section>
      </div>
    </div>
  </>}/>;
}
