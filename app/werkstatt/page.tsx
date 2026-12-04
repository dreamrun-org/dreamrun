import { Translation as T } from '@/components/Language';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Werkstatt',
  description: 'Das dream.yaml-Format vollständig dokumentiert: Felder, Pflichtangaben, Beispiel, JSON-Schema und Validierung.',
};

const beispiel = `apiVersion: dreamrun.org/v1
kind: Stack

metadata:
  name: "mein-stack"
  displayName:
    de: "Mein Stack"
    en: "My stack"
  version: "0.1.0"
  summary:
    de: "Ein lokaler Assistent für Texte."
    en: "A local assistant for text."
  category: "chat"            # chat | image | audio | agents | code | documents | other
  license: "MIT"              # Lizenz des Codes in diesem Bundle
  maintainer:
    github: "dein-name"
  tags: ["chat", "gguf", "offline"]

spec:
  code:
    provider: "github"
    repo: "beispiel/projekt"
    license: "MIT"

  runtime:
    engine: "llama.cpp"
    modelFormat: "gguf"
    image: "ghcr.io/ggml-org/llama.cpp:server"   # null, wenn kein geprüftes Image existiert
    port: 8080
    healthCheck:
      type: "http"
      path: "/health"
      timeoutSec: 180

  model:
    provider: "huggingface"
    repo: "beispiel/modell-GGUF"
    revision: "7be6f65f1db715fe5dc5a4634c0d459b4eed42ec"   # Commit-Hash, nie "main"
    file: "modell-Q4_K_M.gguf"
    format: "gguf"
    quantization: "Q4_K_M"        # optional
    contextTokens: 8192
    sizeGB: 0.25
    sha256: "2fa3f013dcdd7b99f9b237717fa0b12d75bbb89984cc1274be1471a465bac9c2"
    license: "apache-2.0"
    baseModel: "HuggingFaceTB/SmolLM2-360M-Instruct"   # optional
    licenseUrl: "https://www.apache.org/licenses/LICENSE-2.0"
    commercialUse: "yes"          # yes | yes_with_conditions | no | check

  requirements:
    accelerators: ["apple-metal", "nvidia-cuda", "cpu"]
    minRamGB: 2
    recommendedRamGB: 8
    minVramGB: 1
    diskGB: 3

  verification:
    checkedAt: "2026-12-03"
    checks:
      - id: "format"
        status: "passed"
        detail: "GGUF – not a pickle format"
        evidence: "https://huggingface.co/beispiel/modell-GGUF/blob/7be6f65f1db715fe5dc5a4634c0d459b4eed42ec/modell-Q4_K_M.gguf"
        evidenceNote: null
        checkedAt: "2026-12-03"

  telemetry:
    optInDefault: false
    fields: ["tokensPerSec", "ttftMs", "ramPeakMB", "exitCode"]`;

type Feld = {
  pfad: string;
  typ: string;
  pflicht: boolean;
  de: string;
  en: string;
};

const felder: Feld[] = [
  { pfad: 'apiVersion', typ: 'string', pflicht: true, de: 'Formatversion des Manifests. Aktuell immer dreamrun.org/v1.', en: 'Manifest format version. Currently always dreamrun.org/v1.' },
  { pfad: 'kind', typ: 'string', pflicht: true, de: 'Art des Dokuments. Für Stacks immer Stack.', en: 'Document kind. Always Stack for stacks.' },
  { pfad: 'metadata.name', typ: 'string', pflicht: true, de: 'Eindeutiger Name (Slug) des Stacks, nur Kleinbuchstaben, Ziffern und Bindestriche. Er bestimmt den Ordnernamen und die Adresse /stacks/<name>.', en: 'Unique stack name (slug), lowercase letters, digits and hyphens only. It defines the folder name and the /stacks/<name> address.' },
  { pfad: 'metadata.displayName.de', typ: 'string', pflicht: true, de: 'Anzeigename auf Deutsch.', en: 'Display name in German.' },
  { pfad: 'metadata.displayName.en', typ: 'string', pflicht: true, de: 'Anzeigename auf Englisch.', en: 'Display name in English.' },
  { pfad: 'metadata.version', typ: 'string', pflicht: true, de: 'Version des Manifests, zum Beispiel 0.1.0.', en: 'Manifest version, for example 0.1.0.' },
  { pfad: 'metadata.summary.de', typ: 'string', pflicht: true, de: 'Kurzbeschreibung auf Deutsch, ein bis zwei Sätze.', en: 'Short description in German, one or two sentences.' },
  { pfad: 'metadata.summary.en', typ: 'string', pflicht: true, de: 'Kurzbeschreibung auf Englisch.', en: 'Short description in English.' },
  { pfad: 'metadata.category', typ: 'string', pflicht: true, de: 'Kategorie: chat, image, audio, agents, code, documents oder other.', en: 'Category: chat, image, audio, agents, code, documents or other.' },
  { pfad: 'metadata.license', typ: 'string', pflicht: true, de: 'Lizenz des mitgelieferten Codes und der Skripte, zum Beispiel MIT.', en: 'Licence of the bundled code and scripts, for example MIT.' },
  { pfad: 'metadata.maintainer.github', typ: 'string', pflicht: true, de: 'GitHub-Handle der Person oder Organisation, die den Stack pflegt.', en: 'GitHub handle of the person or organisation maintaining the stack.' },
  { pfad: 'metadata.tags', typ: 'string[]', pflicht: false, de: 'Freie Schlagwörter für Suche und Filter, zum Beispiel chat, gguf, offline.', en: 'Free-form keywords for search and filters, for example chat, gguf, offline.' },
  { pfad: 'spec.code.provider', typ: 'string', pflicht: true, de: 'Wo der Code liegt. Aktuell github.', en: 'Where the code is hosted. Currently github.' },
  { pfad: 'spec.code.repo', typ: 'string', pflicht: true, de: 'Repository im Format organisation/projekt, ohne https://github.com/.', en: 'Repository as organisation/project, without https://github.com/.' },
  { pfad: 'spec.code.license', typ: 'string', pflicht: true, de: 'Lizenz des Codes. Muss zur LICENSE-Datei des Repositories passen.', en: 'Code licence. Must match the repository LICENSE file.' },
  { pfad: 'spec.runtime.engine', typ: 'string', pflicht: true, de: 'Laufzeit, zum Beispiel llama.cpp, whisper.cpp, mlx oder manual, wenn es noch kein geprüftes Image gibt.', en: 'Runtime, for example llama.cpp, whisper.cpp, mlx or manual when no verified image exists yet.' },
  { pfad: 'spec.runtime.modelFormat', typ: 'string', pflicht: true, de: 'Format, das die Laufzeit lädt: gguf, safetensors, onnx oder manual.', en: 'Format loaded by the runtime: gguf, safetensors, onnx or manual.' },
  { pfad: 'spec.runtime.image', typ: 'string | null', pflicht: true, de: 'Container-Image der Laufzeit. null, wenn kein geprüftes Image existiert; dann beschreibt die README den manuellen Start.', en: 'Runtime container image. null when no verified image exists; the README then documents the manual start.' },
  { pfad: 'spec.runtime.port', typ: 'number', pflicht: true, de: 'Port, auf dem der Server im Container lauscht. Dreamrun veröffentlicht ihn nur auf 127.0.0.1.', en: 'Port the server listens on inside the container. Dreamrun publishes it on 127.0.0.1 only.' },
  { pfad: 'spec.runtime.healthCheck.type', typ: 'string', pflicht: true, de: 'Art der Bereitschaftsprüfung. Aktuell http.', en: 'Kind of readiness check. Currently http.' },
  { pfad: 'spec.runtime.healthCheck.path', typ: 'string', pflicht: true, de: 'Pfad, der nach dem Start abgefragt wird, zum Beispiel /health oder /v1/models.', en: 'Path queried after startup, for example /health or /v1/models.' },
  { pfad: 'spec.runtime.healthCheck.timeoutSec', typ: 'number', pflicht: true, de: 'Wie lange auf die Bereitschaft gewartet wird, in Sekunden. Empfohlen: 180.', en: 'How long to wait for readiness, in seconds. Recommended: 180.' },
  { pfad: 'spec.model.provider', typ: 'string', pflicht: true, de: 'Wo die Gewichte liegen. Aktuell huggingface.', en: 'Where the weights are hosted. Currently huggingface.' },
  { pfad: 'spec.model.repo', typ: 'string', pflicht: true, de: 'Modell-Repository auf Hugging Face, organisation/modell.', en: 'Model repository on Hugging Face, organisation/model.' },
  { pfad: 'spec.model.revision', typ: 'string', pflicht: true, de: 'Commit-Hash (40 Zeichen) der Modell-Revision. Nie ein Branch wie main, damit sich die Datei nicht unbemerkt ändert.', en: 'Commit hash (40 characters) of the model revision. Never a branch such as main, so the file cannot change unnoticed.' },
  { pfad: 'spec.model.file', typ: 'string', pflicht: true, de: 'Dateiname der Gewichte innerhalb des Repositories.', en: 'File name of the weights inside the repository.' },
  { pfad: 'spec.model.format', typ: 'string', pflicht: true, de: 'Dateiformat: gguf, safetensors, onnx, ggml und so weiter.', en: 'File format: gguf, safetensors, onnx, ggml and so on.' },
  { pfad: 'spec.model.quantization', typ: 'string', pflicht: false, de: 'Quantisierung, falls bekannt, zum Beispiel Q4_K_M.', en: 'Quantisation when known, for example Q4_K_M.' },
  { pfad: 'spec.model.contextTokens', typ: 'number', pflicht: true, de: 'Kontextfenster in Tokens, das die Startkonfiguration verwendet.', en: 'Context window in tokens used by the start configuration.' },
  { pfad: 'spec.model.sizeGB', typ: 'number', pflicht: true, de: 'Größe der Gewichte in GB. Grundlage für Arbeitsspeicher- und Plattenwerte.', en: 'Weight size in GB. Basis for memory and disk requirements.' },
  { pfad: 'spec.model.sha256', typ: 'string | null', pflicht: true, de: 'SHA256 der Modelldatei aus den LFS-Angaben von Hugging Face. null, wenn der Hub keinen Hash liefert – dann ist der Prüfsummen-Check nicht verfügbar.', en: 'SHA256 of the model file from Hugging Face LFS metadata. null when the Hub provides no hash – the checksum check is then unavailable.' },
  { pfad: 'spec.model.license', typ: 'string', pflicht: true, de: 'Lizenz des Modells. Bei Modellen mit Originalmodell ist es die Lizenz des Originalmodells.', en: 'Model licence. For derived models this is the licence of the base model.' },
  { pfad: 'spec.model.baseModel', typ: 'string | null', pflicht: false, de: 'Originalmodell, wenn der Upload nur eine Variante davon ist.', en: 'Base model when the upload is only a variant of it.' },
  { pfad: 'spec.model.licenseUrl', typ: 'string', pflicht: true, de: 'Link zum Lizenztext. Bevorzugt die LICENSE-Datei des Repositories auf einer festen Revision, sonst die offizielle Lizenzseite.', en: 'Link to the licence text. Prefers the repository LICENSE file at a pinned revision, otherwise the official licence page.' },
  { pfad: 'spec.model.commercialUse', typ: 'string', pflicht: true, de: 'Gewerbliche Nutzung: yes, yes_with_conditions, no oder check. check bedeutet: Lizenz selbst lesen.', en: 'Commercial use: yes, yes_with_conditions, no or check. check means: read the licence yourself.' },
  { pfad: 'spec.requirements.accelerators', typ: 'string[]', pflicht: true, de: 'Mögliche Beschleuniger: apple-metal, nvidia-cuda und cpu. cpu steht immer in der Liste, weil jeder Stack auch ohne Grafikkarte startet.', en: 'Possible accelerators: apple-metal, nvidia-cuda and cpu. cpu is always listed because every stack also starts without a graphics card.' },
  { pfad: 'spec.requirements.minRamGB', typ: 'number', pflicht: true, de: 'Mindestens freier Arbeitsspeicher in GB: Gewichte × 1,35 + 1, aufgerundet.', en: 'Minimum free memory in GB: weights × 1.35 + 1, rounded up.' },
  { pfad: 'spec.requirements.recommendedRamGB', typ: 'number', pflicht: true, de: 'Empfohlenes Gerät: minRamGB + 4, aufgerundet auf 8, 16, 32, 64 und so weiter.', en: 'Recommended device: minRamGB + 4, rounded up to 8, 16, 32, 64 and so on.' },
  { pfad: 'spec.requirements.minVramGB', typ: 'number', pflicht: true, de: 'Mindestens Grafikspeicher in GB: Gewichte × 1,35 + 0,5, aufgerundet. 0, wenn keine NVIDIA-Angabe nötig ist.', en: 'Minimum graphics memory in GB: weights × 1.35 + 0.5, rounded up. 0 when no NVIDIA value is needed.' },
  { pfad: 'spec.requirements.diskGB', typ: 'number', pflicht: true, de: 'Plattenplatz für Download und Zwischenspeicher in GB.', en: 'Disk space for download and cache in GB.' },
  { pfad: 'spec.verification.checkedAt', typ: 'string (YYYY-MM-DD)', pflicht: true, de: 'Datum, an dem die Prüfungen zuletzt berechnet wurden.', en: 'Date the checks were last computed.' },
  { pfad: 'spec.verification.checks[]', typ: 'object[]', pflicht: true, de: 'Liste der Prüfungen. Darf leer sein, dann gilt der Stack als nicht geprüft.', en: 'List of checks. May be empty; the stack then counts as unverified.' },
  { pfad: 'spec.verification.checks[].id', typ: 'string', pflicht: true, de: 'Kennung der Prüfung, zum Beispiel format, hf_security_scan, dreamrun_scan, gguf_metadata, checksum, license oder revision_pinned.', en: 'Check identifier, for example format, hf_security_scan, dreamrun_scan, gguf_metadata, checksum, license or revision_pinned.' },
  { pfad: 'spec.verification.checks[].status', typ: 'passed | warning | failed | unavailable', pflicht: true, de: 'Ergebnis. passed nur mit Beleg; unavailable heißt, dass die Prüfung nicht möglich war, nicht dass sie bestanden ist.', en: 'Result. passed only with evidence; unavailable means the check could not run, not that it passed.' },
  { pfad: 'spec.verification.checks[].detail', typ: 'string', pflicht: true, de: 'Kurze technische Erklärung auf Englisch. Die Website übersetzt die Anzeige anhand von id und status.', en: 'Short technical explanation in English. The website translates the display from id and status.' },
  { pfad: 'spec.verification.checks[].evidence', typ: 'string | null', pflicht: true, de: 'Beleg: eine URL oder ein Rohwert wie der SHA256. Für passed verpflichtend.', en: 'Evidence: a URL or a raw value such as the SHA256. Mandatory for passed.' },
  { pfad: 'spec.verification.checks[].evidenceNote', typ: 'string | null', pflicht: false, de: 'Zusätzlicher Beleg, zum Beispiel die Rohantwort der Hub-API.', en: 'Additional evidence, for example the raw Hub API response.' },
  { pfad: 'spec.verification.checks[].checkedAt', typ: 'string (YYYY-MM-DD)', pflicht: true, de: 'Datum dieser einzelnen Prüfung.', en: 'Date of this individual check.' },
  { pfad: 'spec.telemetry.optInDefault', typ: 'boolean', pflicht: true, de: 'Immer false. Das CLI sendet Messwerte nur nach ausdrücklicher Zustimmung.', en: 'Always false. The CLI sends measurements only after explicit consent.' },
  { pfad: 'spec.telemetry.fields', typ: 'string[]', pflicht: true, de: 'Welche Messwerte das CLI optional erfassen darf: tokensPerSec, ttftMs, ramPeakMB, exitCode.', en: 'Which measurements the CLI may optionally collect: tokensPerSec, ttftMs, ramPeakMB, exitCode.' },
];

function FeldTabelle() {
  return <div className="table-wrap"><table>
    <thead><tr>
      <th><T de="Feld" en="Field"/></th>
      <th><T de="Typ" en="Type"/></th>
      <th><T de="Pflicht" en="Required"/></th>
      <th><T de="Bedeutung" en="Meaning"/></th>
    </tr></thead>
    <tbody>{felder.map((feld) => <tr key={feld.pfad}>
      <td><code>{feld.pfad}</code></td>
      <td><code>{feld.typ}</code></td>
      <td>{feld.pflicht ? <T de="Pflicht" en="Required"/> : <T de="Optional" en="Optional"/>}</td>
      <td><T de={feld.de} en={feld.en}/></td>
    </tr>)}</tbody>
  </table></div>;
}

export default function Page() {
  return <T de={<>
    <div className="container inner-page reading-page">
      <div className="page-heading">
        <div className="eyebrow muted">FÜR ALLE, DIE MITBAUEN / WERKSTATT</div>
        <h1>Ideen werden <span>gemeinsam besser.</span></h1>
        <p>Du entwickelst, testest oder dokumentierst? Hier steht alles, was ein Stack-Manifest braucht – und wie du es prüfen lässt.</p>
      </div>
      <div className="prose">
        <section>
          <span className="section-number">01 / DAS MANIFEST</span>
          <h2>Ein Stack, eine Beschreibung.</h2>
          <p>Jedes Stack-Bundle enthält ein <code>dream.yaml</code>: Code, Modell, Laufzeit, Voraussetzungen und Prüfungen in einer lesbaren Datei. Das Manifest ist die einzige Quelle für die Stack-Seite, die Startskripte und die Suche. Werte werden nicht geschätzt: Modellangaben stammen aus der Hugging-Face-Hub-API, Speicherwerte werden aus der Dateigröße berechnet.</p>
          <p>Das folgende Beispiel enthält alle Felder. Kommentare erklären die Werte; sie sind im echten Manifest erlaubt, aber nicht nötig.</p>
          <pre><code>{beispiel}</code></pre>
        </section>
        <section>
          <span className="section-number">02 / ALLE FELDER</span>
          <h2>Was wohin gehört.</h2>
          <p>Die Tabelle beschreibt jedes Feld, seinen Typ und ob es Pflicht ist. Ein vollständiges JSON-Schema liegt unter <a href="/schema/dream.v1.json"><code>/schema/dream.v1.json</code></a>.</p>
          <FeldTabelle/>
        </section>
        <section>
          <span className="section-number">03 / PRÜFUNGEN UND BELEGE</span>
          <h2>Kein „bestanden“ ohne Beleg.</h2>
          <p>Jede Prüfung hat eine Kennung, einen Status, eine kurze Erklärung und einen Beleg. <code>passed</code> ist nur erlaubt, wenn <code>evidence</code> eine URL oder einen Rohwert enthält – zum Beispiel die Modellseite auf einer festen Revision oder den SHA256 aus den LFS-Angaben. Fehlt der Beleg, wird die Prüfung als <code>unavailable</code> geführt.</p>
          <p>Die Prüfungen im Einzelnen:</p>
          <ul>
            <li><code>format</code> – ist die Datei ein Pickle-Format, das beim Laden Code ausführen kann?</li>
            <li><code>hf_security_scan</code> – Ergebnis des Malware-Scans der Hugging-Face-Hub-API.</li>
            <li><code>dreamrun_scan</code> – eigener Scan: Pickle-Dateien mit picklescan, alle anderen Formate auf ausführbare Anteile geprüft, mit Tool, Version, Datum und Ergebnis.</li>
            <li><code>gguf_metadata</code> – Kopf und Chat-Template einer GGUF-Datei, gelesen per Range-Request, auf verdächtige Jinja-Ausdrücke geprüft.</li>
            <li><code>checksum</code> – SHA256 der Modelldatei aus den LFS-Angaben.</li>
            <li><code>license</code> – erkannte Lizenz und Link zum Lizenztext des Originalmodells.</li>
            <li><code>revision_pinned</code> – ist die Modell-Revision ein Commit-Hash statt eines Branches?</li>
          </ul>
          <p>Die Plakette fasst das zusammen: <b>Geprüft</b> heißt, alle verfügbaren Prüfungen sind bestanden und mindestens einer der beiden Scans ist bestanden. <b>Teilweise</b> heißt, mindestens eine Prüfung ist offen. <b>Risiko</b> heißt, eine Prüfung ist fehlgeschlagen. <b>Nicht geprüft</b> heißt, es liegen keine Prüfungen vor. Die Plaketten werden automatisch aus Hub-Daten und eigenem Scan ermittelt und sind nicht manuell bestätigt.</p>
          <p>Für die gewerbliche Nutzung gilt: <code>yes</code> (Ja), <code>yes_with_conditions</code> (Ja, mit Auflagen – Lizenzbedingungen beachten), <code>no</code> (Nein, nur privat oder Forschung) und <code>check</code> (Bitte Lizenz lesen). Der Wert wird aus der Lizenz des Originalmodells abgeleitet; bei <code>check</code> zeigt die Stack-Seite den Lizenztext verlinkt an.</p>
        </section>
        <section>
          <span className="section-number">04 / PRÜFEN UND EINREICHEN</span>
          <h2>Erst prüfen, dann teilen.</h2>
          <p>Alle Manifeste im Projekt lassen sich in einem Schritt gegen das Schema prüfen:</p>
          <pre><code>node scripts/validate-manifests.mjs</code></pre>
          <p>Das Skript liest jedes <code>public/downloads/&lt;stack&gt;/dream.yaml</code>, prüft Pflichtfelder, Typen und erlaubte Werte und meldet jede Abweichung mit Datei und Feld. Neue oder geänderte Prüfergebnisse erzeugt <code>node scripts/verify-stacks.ts</code>; es schreibt die Manifeste und Bundles neu.</p>
          <p>Wenn dein Manifest gültig ist, reiche den Stack über die <Link href="/einreichen">Einreichungsseite</Link> ein. Beschreibe darin auch, auf welcher Hardware du ihn getestet hast – diese Angaben erscheinen später auf der Stack-Seite.</p>
        </section>
        <section>
          <span className="section-number">05 / DER START</span>
          <h2>Ein Befehl, ein Stack.</h2>
          <p>Die Bundles mit Startskript bringen alles mit, was der erste Start braucht: <code>cd &lt;stack&gt; &amp;&amp; ./start.sh</code> prüft Docker und Arbeitsspeicher, lädt das Modell auf der festen Revision, vergleicht die SHA256-Prüfsumme und startet danach den Server. Unter Windows übernimmt <code>.\start.ps1</code> dieselben Schritte.</p>
          <p>Auf Apple Silicon nutzt Docker kein Metal. Das Skript empfiehlt deshalb die native Laufzeit über Homebrew, wenn sie installiert ist, und wartet anschließend auf den Health-Check, bevor es die Adresse ausgibt. Alle Dateien liegen im <Link href="/downloads">Download-Bereich</Link> und auf jeder Stack-Seite.</p>
        </section>
      </div>
    </div>
  </>} en={<>
    <div className="container inner-page reading-page">
      <div className="page-heading">
        <div className="eyebrow muted">FOR CONTRIBUTORS / WORKSHOP</div>
        <h1>Ideas are <span>better together.</span></h1>
        <p>Do you develop, test or document? Everything a stack manifest needs is here – and how to get it checked.</p>
      </div>
      <div className="prose">
        <section>
          <span className="section-number">01 / THE MANIFEST</span>
          <h2>One stack, one description.</h2>
          <p>Every stack bundle ships a <code>dream.yaml</code>: code, model, runtime, requirements and checks in one readable file. The manifest is the single source for the stack page, the start scripts and search. Values are not estimated: model facts come from the Hugging Face Hub API, memory values are computed from the file size.</p>
          <p>The example below contains every field. The comments explain the values; they are allowed in a real manifest but not required.</p>
          <pre><code>{beispiel}</code></pre>
        </section>
        <section>
          <span className="section-number">02 / ALL FIELDS</span>
          <h2>What goes where.</h2>
          <p>The table describes every field, its type and whether it is required. The full JSON schema is available at <a href="/schema/dream.v1.json"><code>/schema/dream.v1.json</code></a>.</p>
          <FeldTabelle/>
        </section>
        <section>
          <span className="section-number">03 / CHECKS AND EVIDENCE</span>
          <h2>No “passed” without evidence.</h2>
          <p>Every check has an identifier, a status, a short explanation and evidence. <code>passed</code> is only allowed when <code>evidence</code> holds a URL or a raw value – for example the model page at a pinned revision or the SHA256 from the LFS metadata. Without evidence the check is recorded as <code>unavailable</code>.</p>
          <p>The checks in detail:</p>
          <ul>
            <li><code>format</code> – is the file a pickle format that can execute code when loaded?</li>
            <li><code>hf_security_scan</code> – result of the malware scan from the Hugging Face Hub API.</li>
            <li><code>dreamrun_scan</code> – our own scan: pickle files with picklescan, all other formats checked for executable parts, with tool, version, date and result.</li>
            <li><code>gguf_metadata</code> – header and chat template of a GGUF file, read with a range request, checked for suspicious Jinja expressions.</li>
            <li><code>checksum</code> – SHA256 of the model file from the LFS metadata.</li>
            <li><code>license</code> – detected licence and link to the licence text of the base model.</li>
            <li><code>revision_pinned</code> – is the model revision a commit hash instead of a branch?</li>
          </ul>
          <p>The badge summarises this: <b>Verified</b> means all available checks passed and at least one of the two scans passed. <b>Partial</b> means at least one check is open. <b>Risk</b> means a check failed. <b>Unverified</b> means no checks exist. Badges are derived automatically from Hub data and our own scan and are not manually confirmed.</p>
          <p>For commercial use: <code>yes</code>, <code>yes_with_conditions</code> (observe the licence conditions), <code>no</code> (private or research use only) and <code>check</code> (read the licence). The value is derived from the base model licence; for <code>check</code> the stack page links to the licence text.</p>
        </section>
        <section>
          <span className="section-number">04 / VALIDATE AND SUBMIT</span>
          <h2>Check first, share second.</h2>
          <p>All manifests in the project are validated against the schema in one step:</p>
          <pre><code>node scripts/validate-manifests.mjs</code></pre>
          <p>The script reads every <code>public/downloads/&lt;stack&gt;/dream.yaml</code>, checks required fields, types and allowed values, and reports each problem with file and field. <code>node scripts/verify-stacks.ts</code> produces new or updated check results; it rewrites the manifests and bundles.</p>
          <p>Once your manifest is valid, submit the stack through the <Link href="/einreichen">submission page</Link>. Describe the hardware you tested it on – those details later appear on the stack page.</p>
        </section>
        <section>
          <span className="section-number">05 / THE START</span>
          <h2>One command, one stack.</h2>
          <p>Bundles with a start script include everything the first start needs: <code>cd &lt;stack&gt; &amp;&amp; ./start.sh</code> checks Docker and memory, downloads the model at the pinned revision, compares the SHA256 and only then starts the server. On Windows, <code>.\start.ps1</code> performs the same steps.</p>
          <p>On Apple Silicon, Docker does not use Metal. The script therefore recommends the native runtime via Homebrew when it is installed, and waits for the health check before printing the address. All files live in the <Link href="/downloads">download area</Link> and on every stack page.</p>
        </section>
      </div>
    </div>
  </>}/>;
}
