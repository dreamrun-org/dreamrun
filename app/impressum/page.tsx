import { Translation as T } from '@/components/Language';

export const metadata = {
  title: 'Impressum',
  description: 'Impressum und Anbieterkennzeichnung von Dreamrun gemäß § 5 DDG.',
};

export default function Page() {
  return <T de={<> <div className="container inner-page reading-page">
    <div className="page-heading"><div className="eyebrow muted">RECHTLICHES</div><h1>Impressum</h1><p>Dreamrun ist ein Angebot von Apollo Technologies.</p></div>
    <div className="prose">
      <section>
        <h2>Angaben gemäß § 5 DDG</h2>
        <p>Apollo Technologies (Einzelunternehmen)<br/>Inhaber: Arian Parsa<br/>Gersterstraße 03<br/>04279 Leipzig<br/>Deutschland</p>
        <h2>Kontakt</h2>
        <p>Telefon: <a href="tel:+4915568244153">+49 155 68244153</a><br/>E-Mail: <a href="mailto:kontakt@apollo-technologies.de">kontakt@apollo-technologies.de</a></p>
        <h2>Vertretung und Verantwortlichkeit</h2>
        <p>Vertretungsberechtigt: Arian Parsa (Inhaber)<br/>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV: Arian Parsa, Gersterstraße 03, 04279 Leipzig</p>
      </section>
      <section>
        <h2>Dreamrun und Apollo Technologies</h2>
        <p>Dreamrun ist ein eigenständiges, kostenloses Community-Angebot von Apollo Technologies. Es ist kein Produkt, keine Marke und kein Bestandteil von SPECULA, NEXUS oder VOLATUS. Die kommerziellen Softwareprodukte von Apollo Technologies werden auf <a href="https://apollo-technologies.de/" target="_blank" rel="noreferrer">apollo-technologies.de</a> beschrieben; dort gelten die Angaben und Datenschutzhinweise jener Website.</p>
        <p>Dreamrun hostet selbst weder Modellgewichte noch fremden Quellcode. Die verlinkten Repositories liegen bei GitHub, die Modelle bei Hugging Face. Für deren Inhalte sind die jeweiligen Betreiber verantwortlich; die Lizenzhinweise der Projekte sind auf den Stack-Seiten angegeben, soweit bekannt.</p>
        <p>Dreamrun ist ein junges Projekt. Die Stacks sind Startvorlagen: Angaben zu Modellen stammen direkt von Hugging Face, Speicherwerte sind berechnet. Ob ein Stack auf einem bestimmten Gerät läuft, hängt von Hardware, Treibern und Einrichtung ab und wird nicht zugesagt.</p>
      </section>
      <section>
        <h2>Haftung für Inhalte und Links</h2>
        <p>Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Wir sind jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Für Inhalte externer Seiten ist ausschließlich der jeweilige Anbieter verantwortlich. Bei Bekanntwerden von Rechtsverletzungen entfernen wir derartige Links.</p>
        <h2>Urheberrecht</h2>
        <p>Die auf dieser Website erstellten Inhalte und Werke unterliegen dem deutschen Urheberrecht. Für herunterladbare Dateien, Quellcode und Modelle Dritter gelten die Lizenzen der jeweiligen Projekte. Eine Weitergabe oder kommerzielle Nutzung fremder Inhalte richtet sich nach diesen Lizenzen.</p>
      </section>
    </div>
  </div> </>} en={<> <div className="container inner-page reading-page">
    <div className="page-heading"><div className="eyebrow muted">LEGAL</div><h1>Legal notice<span>.</span></h1><p>Dreamrun is a project by Apollo Technologies.</p></div>
    <div className="prose">
      <section>
        <h2>Information pursuant to § 5 DDG</h2>
        <p>Apollo Technologies (sole proprietorship)<br/>Owner: Arian Parsa<br/>Gersterstraße 03<br/>04279 Leipzig<br/>Germany</p>
        <h2>Contact</h2>
        <p>Phone: <a href="tel:+4915568244153">+49 155 68244153</a><br/>E-mail: <a href="mailto:kontakt@apollo-technologies.de">kontakt@apollo-technologies.de</a></p>
        <h2>Representation and responsibility</h2>
        <p>Authorised representative: Arian Parsa (owner)<br/>Responsible for content pursuant to § 18(2) MStV: Arian Parsa, Gersterstraße 03, 04279 Leipzig</p>
      </section>
      <section>
        <h2>Dreamrun and Apollo Technologies</h2>
        <p>Dreamrun is a separate, free community project by Apollo Technologies. It is not a product, brand or part of SPECULA, NEXUS or VOLATUS. The company’s commercial software products are described on <a href="https://apollo-technologies.de/" target="_blank" rel="noreferrer">apollo-technologies.de</a>, where that website’s own legal and privacy information applies.</p>
        <p>Dreamrun hosts neither model weights nor third-party source code. Linked repositories live on GitHub, models on Hugging Face. Their operators are responsible for that content; project licences are stated on the stack pages where known.</p>
        <p>Dreamrun is a young project. The stacks are starting points: model facts come straight from Hugging Face, memory values are computed. Whether a stack runs on a particular device depends on hardware, drivers and setup, and is not guaranteed.</p>
      </section>
      <section>
        <h2>Liability for content and links</h2>
        <p>As a service provider we are responsible for our own content under general law. We are not obliged to monitor transmitted or stored third-party information or to investigate circumstances indicating unlawful activity. The respective provider is solely responsible for external pages. We remove such links once a legal infringement becomes known.</p>
        <h2>Copyright</h2>
        <p>The content created on this website is subject to German copyright law. For downloadable files, third-party source code and models, the licences of the respective projects apply. Redistribution or commercial use of third-party content is governed by those licences.</p>
      </section>
    </div>
  </div> </>}/>;
}
