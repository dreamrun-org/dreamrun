import { Translation as T } from '@/components/Language';
import { FEATURE_ACCOUNTS } from '@/config/site';

export const metadata = {
  title: 'Datenschutz',
  description: 'Wie Dreamrun Daten verarbeitet: Hosting, Cookies, Downloads und externe Links – ohne Tracking und ohne Werbung.',
};

export default function Page() {
  return <T de={<> <div className="container inner-page reading-page">
    <div className="page-heading"><div className="eyebrow muted">RECHTLICHES</div><h1>Datenschutz<span>.</span></h1><p>Stand: Dezember 2026. Diese Erklärung beschreibt ausschließlich Dreamrun, nicht die Firmenwebsite von Apollo Technologies.</p></div>
    <div className="prose">
      <section>
        <h2>1. Verantwortlicher</h2>
        <p>Apollo Technologies (Einzelunternehmen)<br/>Inhaber: Arian Parsa<br/>Gersterstraße 03<br/>04279 Leipzig<br/>Deutschland</p>
        <p>Telefon: <a href="tel:+4915568244153">+49 155 68244153</a><br/>E-Mail: <a href="mailto:kontakt@apollo-technologies.de">kontakt@apollo-technologies.de</a></p>
        <p>Dreamrun ist ein Community-Angebot von Apollo Technologies. Für <a href="https://apollo-technologies.de/" target="_blank" rel="noreferrer">apollo-technologies.de</a> und die dort beschriebenen Produkte gilt die Datenschutzerklärung jener Website.</p>
      </section>
      <section>
        <h2>2. Hosting</h2>
        <p>Dreamrun läuft als Anwendung auf Cloudflare Workers und wird über das Netz von Cloudflare ausgeliefert. Anbieter ist Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA. Cloudflare stellt die technischen Server bereit, verarbeitet die in Abschnitt 3 genannten Zugriffsdaten, um die Website auszuliefern, gegen Angriffe zu schützen und den Betrieb sicherzustellen, und speichert die Datenbank sowie hochgeladene Dateien in seinem Speicherdienst.</p>
        <p>Die Verarbeitung erfolgt auf Grundlage unseres berechtigten Interesses an einem sicheren und effizienten Betrieb (Art. 6 Abs. 1 lit. f DSGVO) sowie auf Grundlage eines Vertrags zur Auftragsverarbeitung nach Art. 28 DSGVO. Soweit Daten in die USA übermittelt werden, stützt sich Cloudflare auf die hierfür vorgesehenen Garantien (EU-US Data Privacy Framework bzw. Standardvertragsklauseln).</p>
      </section>
      <section>
        <h2>3. Server-Logfiles</h2>
        <p>Beim Aufruf einer Seite werden typischerweise technische Zugriffsdaten verarbeitet: IP-Adresse (soweit vom Anbieter unterstützt gekürzt oder anonymisiert), Datum und Uhrzeit, aufgerufene Seite, zuvor besuchte Seite (Referrer), Browser und Betriebssystem sowie die übertragene Datenmenge.</p>
        <p>Diese Daten dienen dem technischen Betrieb, der Fehleranalyse und der Sicherheit der Website. Sie werden nicht mit anderen Datenquellen zusammengeführt und nicht für Werbung genutzt. Die Speicherdauer richtet sich nach den Vorgaben des Hosting-Anbieters.</p>
      </section>
      <section>
        <h2>4. Cookies und lokale Speicherung</h2>
        <p>Dreamrun setzt keine Tracking-Cookies und keine Cookie-Banner. Es werden keine Cookies zu Analyse- oder Marketingzwecken gesetzt.</p>
        {FEATURE_ACCOUNTS && <p>Wenn du ein Konto anlegst oder dich anmeldest, setzen wir ein technisch notwendiges Sitzungs-Cookie <code>dream_sitzung</code>. Es enthält eine zufällige Kennung, ist für Skripte nicht lesbar (HttpOnly), wird nur an unsere eigene Domain gesendet (SameSite=Lax) und läuft nach 30 Tagen ab. Beim Abmelden wird es gelöscht. Rechtsgrundlage ist die Erfüllung des von dir gewünschten Kontos (Art. 6 Abs. 1 lit. b DSGVO, § 25 Abs. 2 TDDDG).</p>}
        <p>Lokal in deinem Browser gespeichert wird zusätzlich die von dir gewählte Sprache unter dem Schlüssel <code>dream-language</code> (Werte: <code>de</code> oder <code>en</code>). Damit bleibt deine Sprachwahl beim nächsten Besuch erhalten. Diese Speicherung ist für die von dir ausdrücklich gewünschte Funktion unbedingt erforderlich (§ 25 Abs. 2 TDDDG); es werden dabei keine personenbezogenen Daten an uns übertragen. Du kannst den Eintrag jederzeit über die Einstellungen deines Browsers löschen.</p>
      </section>
      <section>
        <h2>5. Downloads, Modelle und externe Links</h2>
        <p>Die Manifeste, Anleitungen und Startskripte auf dieser Website kannst du ohne Anmeldung herunterladen. Wir zählen diese Downloads nicht und verknüpfen sie nicht mit Personen.</p>
        <p>Die Startskripte laden Modellgewichte direkt von <a href="https://huggingface.co/" target="_blank" rel="noreferrer">huggingface.co</a>. Dabei baut dein Rechner selbst eine Verbindung zu Hugging Face auf; Dreamrun wird an diesem Vorgang nicht beteiligt und erhält keine Kenntnis davon. Für die Verarbeitung durch Hugging Face gelten deren Datenschutzhinweise. Gleiches gilt für Links zu GitHub und zu anderen externen Seiten.</p>
      </section>
      {FEATURE_ACCOUNTS && <section>
        <h2>6. Konto, Profil und Uploads</h2>
        <p>Für ein öffentliches Profil und eigene Uploads brauchst du ein Konto. Dabei speichern wir deine E-Mail-Adresse, optional den von dir angegebenen Anzeigenamen, einen mit PBKDF2 (SHA-256, 100.000 Iterationen, individuellem Salz) berechneten Passwort-Hash – niemals das Passwort im Klartext – sowie Zeitpunkt der Anlage. Zur Anmeldung wird eine Sitzung mit Ablaufdatum gespeichert.</p>
        <p>Profilangaben (Handle, Anzeigename, Beschreibung, optionaler Link) und hochgeladene Dateien sind öffentlich: Sie erscheinen auf <code>/profil/…</code> und sind über einen direkten Dateilink abrufbar. Lade nur hoch, was du veröffentlichen möchtest. Rechtsgrundlage für Konto, Profil und Uploads ist die Erfüllung des Nutzungsverhältnisses (Art. 6 Abs. 1 lit. b DSGVO).</p>
        <p>Du kannst einzelne Uploads jederzeit selbst löschen. Wenn du dein Konto samt Profil und allen Uploads löschen möchtest, genügt eine Nachricht an <a href="mailto:kontakt@apollo-technologies.de">kontakt@apollo-technologies.de</a>; wir löschen die zugehörigen Datensätze und Dateien.</p>
      </section>}
      <section>
        <h2>7. Keine Analyse, keine Werbung</h2>
        <p>Dreamrun verwendet keine Analyse- oder Statistikwerkzeuge, keine Werbenetzwerke, keine Social-Media-Plugins und keinen Newsletter. Such- und Filterfunktionen laufen vollständig in deinem Browser.</p>
        <p>Wenn du uns per E-Mail schreibst, verarbeiten wir deine Angaben zur Beantwortung der Anfrage (Art. 6 Abs. 1 lit. b und f DSGVO) und löschen sie, sobald die Anfrage erledigt ist und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.</p>
        <p>Die Startskripte und das geplante CLI senden keine Telemetrie an uns. Eine optionale Erfassung von Laufzeitwerten wie Tokens pro Sekunde oder Arbeitsspeicher wäre ausschließlich nach ausdrücklichem Opt-in möglich; voreingestellt ist sie aus. Ohne dein Opt-in verlassen keine Messwerte deinen Rechner.</p>
      </section>
      <section>
        <h2>8. Schriften</h2>
        <p>Die verwendete Schrift wird zusammen mit der Website ausgeliefert. Es werden keine Schriftarten von Google Fonts oder anderen externen Anbietern nachgeladen.</p>
      </section>
      <section>
        <h2>9. Deine Rechte</h2>
        <p>Du hast jederzeit das Recht auf unentgeltliche Auskunft über die zu deiner Person gespeicherten Daten (Art. 15 DSGVO), auf Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) sowie auf Widerspruch gegen eine Verarbeitung auf Grundlage berechtigter Interessen (Art. 21 DSGVO). Eine erteilte Einwilligung kannst du jederzeit mit Wirkung für die Zukunft widerrufen.</p>
        <p>Zur Ausübung deiner Rechte genügt eine Nachricht an <a href="mailto:kontakt@apollo-technologies.de">kontakt@apollo-technologies.de</a>.</p>
      </section>
      <section>
        <h2>10. Beschwerderecht</h2>
        <p>Wenn du der Auffassung bist, dass die Verarbeitung deiner Daten gegen Datenschutzrecht verstößt, kannst du dich bei der zuständigen Aufsichtsbehörde beschweren:</p>
        <p>Die Sächsische Datenschutz- und Transparenzbeauftragte<br/>Devrientstraße 5<br/>01067 Dresden<br/><a href="https://www.datenschutz.sachsen.de" target="_blank" rel="noreferrer">www.datenschutz.sachsen.de</a></p>
      </section>
      <section>
        <h2>11. Änderungen</h2>
        <p>Diese Erklärung wird angepasst, wenn Funktionen hinzukommen oder sich die Verarbeitung ändert. Es gilt jeweils die hier veröffentlichte Fassung.</p>
      </section>
    </div>
  </div> </>} en={<> <div className="container inner-page reading-page">
    <div className="page-heading"><div className="eyebrow muted">LEGAL</div><h1>Privacy<span>.</span></h1><p>Last updated: December 2026. This policy covers Dreamrun only, not the Apollo Technologies company website.</p></div>
    <div className="prose">
      <section>
        <h2>1. Data controller</h2>
        <p>Apollo Technologies (sole proprietorship)<br/>Owner: Arian Parsa<br/>Gersterstraße 03<br/>04279 Leipzig<br/>Germany</p>
        <p>Phone: <a href="tel:+4915568244153">+49 155 68244153</a><br/>E-mail: <a href="mailto:kontakt@apollo-technologies.de">kontakt@apollo-technologies.de</a></p>
        <p>Dreamrun is a community project by Apollo Technologies. For <a href="https://apollo-technologies.de/" target="_blank" rel="noreferrer">apollo-technologies.de</a> and the products described there, that website’s privacy policy applies.</p>
      </section>
      <section>
        <h2>2. Hosting</h2>
        <p>Dreamrun runs as an application on Cloudflare Workers and is delivered through Cloudflare’s network. The provider is Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA. Cloudflare provides the technical servers, processes the access data described in section 3 to deliver the site, protect it against attacks and keep it running, and stores the database and uploaded files in its storage service.</p>
        <p>Processing is based on our legitimate interest in secure and efficient operation (Art. 6(1)(f) GDPR) and on a data processing agreement pursuant to Art. 28 GDPR. Where data is transferred to the USA, Cloudflare relies on the applicable safeguards (EU-US Data Privacy Framework or standard contractual clauses).</p>
      </section>
      <section>
        <h2>3. Server log files</h2>
        <p>When a page is accessed, technical access data is typically processed: IP address (truncated or anonymised where the provider supports it), date and time, page requested, referrer, browser and operating system, and the amount of data transferred.</p>
        <p>This data serves technical operation, error analysis and the security of the website. It is not merged with other data sources and not used for advertising. Retention follows the hosting provider’s policies.</p>
      </section>
      <section>
        <h2>4. Cookies and local storage</h2>
        <p>Dreamrun uses no tracking cookies and no cookie banner. No cookies are set for analytics or marketing.</p>
        {FEATURE_ACCOUNTS && <p>When you create an account or sign in, we set the technically necessary session cookie <code>dream_sitzung</code>. It contains a random identifier, cannot be read by scripts (HttpOnly), is only sent to our own domain (SameSite=Lax) and expires after 30 days. It is deleted when you sign out. The legal basis is performance of the account you requested (Art. 6(1)(b) GDPR, § 25(2) TDDDG).</p>}
        <p>The only other value stored locally in your browser is your chosen language under the key <code>dream-language</code> (values: <code>de</code> or <code>en</code>), so your choice survives the next visit. This storage is strictly necessary for the function you requested (§ 25(2) TDDDG); no personal data is transmitted to us in the process. You can delete the entry at any time via your browser settings.</p>
      </section>
      <section>
        <h2>5. Downloads, models and external links</h2>
        <p>You can download the manifests, instructions and start scripts on this site without signing in. We do not count these downloads and do not link them to individuals.</p>
        <p>The start scripts download model weights directly from <a href="https://huggingface.co/" target="_blank" rel="noreferrer">huggingface.co</a>. Your machine connects to Hugging Face itself; Dreamrun is not involved in that request and receives no knowledge of it. Hugging Face’s privacy policy applies. The same holds for links to GitHub and other external sites.</p>
      </section>
      {FEATURE_ACCOUNTS && <section>
        <h2>6. Account, profile and uploads</h2>
        <p>A public profile and your own uploads require an account. We store your e-mail address, optionally the display name you enter, a password hash computed with PBKDF2 (SHA-256, 100,000 iterations, individual salt) – never the password itself – and the creation time. A session with an expiry date is stored for signing in.</p>
        <p>Profile details (handle, display name, description, optional link) and uploaded files are public: they appear on <code>/profil/…</code> and can be reached through a direct file link. Only upload what you want to publish. The legal basis for account, profile and uploads is performance of the usage relationship (Art. 6(1)(b) GDPR).</p>
        <p>You can delete individual uploads yourself at any time. To delete your account including profile and all uploads, a message to <a href="mailto:kontakt@apollo-technologies.de">kontakt@apollo-technologies.de</a> is enough; we delete the related records and files.</p>
      </section>}
      <section>
        <h2>7. No analytics, no advertising</h2>
        <p>Dreamrun uses no analytics or statistics tools, no advertising networks, no social media plugins and no newsletter. Search and filtering run entirely in your browser.</p>
        <p>If you write to us by e-mail, we process your details to answer the request (Art. 6(1)(b) and (f) GDPR) and delete them once the request is handled and no statutory retention obligations apply.</p>
        <p>The start scripts and the planned CLI send no telemetry to us. Any optional collection of runtime values such as tokens per second or memory would require an explicit opt-in; it is off by default. Without your opt-in, no measurements leave your machine.</p>
      </section>
      <section>
        <h2>8. Fonts</h2>
        <p>The font is served together with the website. No fonts are loaded from Google Fonts or other external providers.</p>
      </section>
      <section>
        <h2>9. Your rights</h2>
        <p>You have the right at any time to free information about your stored personal data (Art. 15 GDPR), to rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18), data portability (Art. 20) and to object to processing based on legitimate interests (Art. 21 GDPR). You may revoke any consent at any time with effect for the future.</p>
        <p>To exercise your rights, write to <a href="mailto:kontakt@apollo-technologies.de">kontakt@apollo-technologies.de</a>.</p>
      </section>
      <section>
        <h2>10. Right to complain</h2>
        <p>If you believe that the processing of your data violates data protection law, you may complain to the competent supervisory authority:</p>
        <p>The Saxon Data Protection and Transparency Commissioner<br/>Devrientstraße 5<br/>01067 Dresden<br/><a href="https://www.datenschutz.sachsen.de" target="_blank" rel="noreferrer">www.datenschutz.sachsen.de</a></p>
      </section>
      <section>
        <h2>11. Changes</h2>
        <p>This policy is updated when features are added or processing changes. The version published here applies.</p>
      </section>
    </div>
  </div> </>}/>;
}
