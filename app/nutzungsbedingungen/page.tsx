import { Translation as T } from '@/components/Language';
import { FEATURE_ACCOUNTS } from '@/config/site';

export const metadata = {
  title: 'Nutzungsbedingungen',
  description: 'Nutzungsbedingungen für Dreamrun: Katalog, Downloads, Konten und Uploads.',
};

export default function Page() {
  return <T de={<> <div className="container inner-page reading-page">
    <div className="page-heading"><div className="eyebrow muted">RECHTLICHES</div><h1>Nutzungsbedingungen<span>.</span></h1><p>Was du mit Dreamrun tun kannst – und was wir von dir erwarten.</p></div>
    <div className="prose">
      <section>
        <h2>1. Geltungsbereich</h2>
        <p>Diese Bedingungen gelten für die Nutzung von Dreamrun, einem Community-Angebot von Apollo Technologies. Mit dem Aufruf der Website und dem Herunterladen von Dateien akzeptierst du sie. Für externe Seiten, Repositories und Modelle gelten die Bedingungen der jeweiligen Anbieter.</p>
      </section>
      <section>
        <h2>2. Katalog und Downloads</h2>
        <p>Die Stacks, Manifeste, Anleitungen und Startskripte sind kostenlos und ohne Anmeldung verfügbar. Angaben zu Modellen stammen von Hugging Face, Speicherwerte werden berechnet. Ob ein Stack auf einem bestimmten Gerät läuft, hängt von Hardware, Treibern und Einrichtung ab und wird nicht zugesagt. Die Nutzung erfolgt auf eigene Verantwortung.</p>
        <p>Die Lizenz eines Stacks ergibt sich aus den Angaben im Manifest und den Lizenzen der verlinkten Projekte. Dreamrun hostet weder Modellgewichte noch fremden Quellcode.</p>
      </section>
      {FEATURE_ACCOUNTS && <section>
        <h2>3. Konto</h2>
        <p>Für ein öffentliches Profil und eigene Uploads ist ein Konto nötig. Du bist für die Richtigkeit deiner Angaben und für die Sicherheit deines Passworts verantwortlich. Ein Konto ist nicht übertragbar. Wir können Konten sperren oder löschen, wenn diese Bedingungen oder geltendes Recht verletzt werden.</p>
      </section>}
      {FEATURE_ACCOUNTS && <section>
        <h2>4. Uploads</h2>
        <p>Erlaubt sind ZIP, PNG, JPG, WEBP, GIF, PDF, Markdown, Text, JSON und YAML bis 10 MB je Datei. Nicht erlaubt sind Schadsoftware, illegale Inhalte, personenbezogene Daten Dritter ohne Einwilligung, urheberrechtlich geschützte Inhalte ohne Berechtigung sowie Inhalte, die andere belästigen oder täuschen. Hochgeladene Dateien sind öffentlich und über einen direkten Link abrufbar; lade nur hoch, was du veröffentlichen möchtest.</p>
        <p>Du behältst die Rechte an deinen Uploads und räumst Dreamrun das einfache Recht ein, sie auf der Website zu speichern, anzuzeigen und zum Download anzubieten. Jede Datei hat eine Meldefunktion; wir prüfen Meldungen und entfernen rechtswidrige Inhalte.</p>
        <p>Du kannst einzelne Uploads und dein gesamtes Konto jederzeit selbst löschen. Mit der Kontolöschung werden Profil, Sitzungen und alle Uploads entfernt.</p>
      </section>}
      <section>
        <h2>{FEATURE_ACCOUNTS ? '5' : '3'}. Verbotene Nutzung</h2>
        <p>Untersagt sind Angriffe auf die Website, das Auslesen oder Umgehen von Sicherheitsmaßnahmen, automatisiertes Überlasten der Dienste sowie die Nutzung für rechtswidrige Zwecke.</p>
      </section>
      <section>
        <h2>{FEATURE_ACCOUNTS ? '6' : '4'}. Haftung</h2>
        <p>Dreamrun wird als Community-Angebot ohne Zusicherung einer bestimmten Verfügbarkeit oder Eignung bereitgestellt. Wir haften unbeschränkt für Vorsatz und grobe Fahrlässigkeit sowie nach den zwingenden gesetzlichen Vorschriften; im Übrigen ist die Haftung ausgeschlossen. Für Inhalte externer Seiten und für Schäden aus der Nutzung von Modellen oder Startskripten übernehmen wir keine Haftung.</p>
      </section>
      <section>
        <h2>{FEATURE_ACCOUNTS ? '7' : '5'}. Änderungen</h2>
        <p>Wir können diese Bedingungen anpassen, wenn Funktionen hinzukommen oder sich die Rechtslage ändert. Es gilt jeweils die hier veröffentlichte Fassung. Fragen gehen an <a href="mailto:kontakt@apollo-technologies.de">kontakt@apollo-technologies.de</a>.</p>
      </section>
    </div>
  </div> </>} en={<> <div className="container inner-page reading-page">
    <div className="page-heading"><div className="eyebrow muted">LEGAL</div><h1>Terms of use<span>.</span></h1><p>What you can do with Dreamrun – and what we expect from you.</p></div>
    <div className="prose">
      <section>
        <h2>1. Scope</h2>
        <p>These terms apply to the use of Dreamrun, a community project by Apollo Technologies. By visiting the website and downloading files you accept them. External sites, repositories and models are governed by their own providers’ terms.</p>
      </section>
      <section>
        <h2>2. Catalogue and downloads</h2>
        <p>The stacks, manifests, instructions and start scripts are free and available without signing in. Model facts come from Hugging Face; memory values are computed. Whether a stack runs on a particular device depends on hardware, drivers and setup, and is not guaranteed. Use is at your own risk.</p>
        <p>A stack’s licence follows the manifest and the licences of the linked projects. Dreamrun hosts neither model weights nor third-party source code.</p>
      </section>
      {FEATURE_ACCOUNTS && <section>
        <h2>3. Account</h2>
        <p>A public profile and your own uploads require an account. You are responsible for the accuracy of your details and for the security of your password. Accounts are not transferable. We may suspend or delete accounts that violate these terms or applicable law.</p>
      </section>}
      {FEATURE_ACCOUNTS && <section>
        <h2>4. Uploads</h2>
        <p>Allowed are ZIP, PNG, JPG, WEBP, GIF, PDF, Markdown, text, JSON and YAML up to 10 MB per file. Not allowed are malware, illegal content, third-party personal data without consent, copyrighted content without permission, and content that harasses or deceives others. Uploaded files are public and reachable through a direct link; only upload what you want to publish.</p>
        <p>You retain the rights to your uploads and grant Dreamrun the simple right to store, display and offer them for download on the website. Every file has a reporting function; we review reports and remove unlawful content.</p>
        <p>You can delete individual uploads and your entire account at any time. Deleting your account removes your profile, sessions and all uploads.</p>
      </section>}
      <section>
        <h2>{FEATURE_ACCOUNTS ? '5' : '3'}. Prohibited use</h2>
        <p>Attacks on the website, extracting or bypassing security measures, automated overloading of the services and use for unlawful purposes are prohibited.</p>
      </section>
      <section>
        <h2>{FEATURE_ACCOUNTS ? '6' : '4'}. Liability</h2>
        <p>Dreamrun is provided as a community project without any warranty of availability or fitness for a particular purpose. We are liable without limitation for intent and gross negligence and under mandatory statutory provisions; otherwise liability is excluded. We assume no liability for external content or for damage arising from the use of models or start scripts.</p>
      </section>
      <section>
        <h2>{FEATURE_ACCOUNTS ? '7' : '5'}. Changes</h2>
        <p>We may update these terms when features are added or the legal situation changes. The version published here applies. Questions: <a href="mailto:kontakt@apollo-technologies.de">kontakt@apollo-technologies.de</a>.</p>
      </section>
    </div>
  </div> </>}/>;
}
