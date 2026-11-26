import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../services/language.service';

/**
 * Impressum – Informationspflicht laut § 5 ECG, § 14 UGB, § 63 GewO
 * und Offenlegungspflicht laut § 25 Mediengesetz.
 * Der rechtliche Text bleibt bewusst auf Deutsch (österreichisches Recht).
 */
@Component({
  selector: 'app-impressum-page',
  standalone: true,
  imports: [RouterLink],
  styleUrl: './legal.scss',
  template: `
    <section class="legal">
      <div class="container legal-inner">
        <a [routerLink]="lang.link('/')" class="back">← {{ lang.t()['legal.back'] }}</a>
        <span class="tag">{{ lang.t()['footer.legal'] }}</span>
        <h1>Impressum</h1>
        <p class="intro">
          Informationspflicht laut § 5 E-Commerce-Gesetz, § 14 Unternehmensgesetzbuch,
          § 63 Gewerbeordnung und Offenlegungspflicht laut § 25 Mediengesetz.
        </p>

        @if (lang.lang() !== 'de') {
          <p class="note">{{ lang.t()['legal.germanOnly'] }}</p>
        }

        <div class="block">
          <h2>Medieninhaber & Diensteanbieter</h2>
          <dl>
            <dt>Name</dt>                 <dd>Miloš Dimitrijević</dd>
            <dt>Marke</dt>                <dd>Dimit</dd>
            <dt>Anschrift</dt>            <dd>Feldgasse 70/2, 6330 Kufstein, Österreich</dd>
            <dt>E-Mail</dt>               <dd><a href="mailto:dm@dimit.at">dm&#64;dimit.at</a></dd>
            <dt>Telefon</dt>              <dd><a href="tel:+436642178313">+43 664 2178313</a></dd>
            <dt>UID-Nummer</dt>           <dd>ATU79325758</dd>
          </dl>
        </div>

        <div class="block">
          <h2>Gewerbe</h2>
          <dl>
            <dt>Unternehmensgegenstand</dt>
            <dd>Dienstleistungen in der automatischen Datenverarbeitung und Informationstechnik (freies Gewerbe)</dd>
            <dt>Berufsbezeichnung</dt>     <dd>Web Developer / IT-Dienstleister, verliehen in Österreich</dd>
            <dt>Gewerbebehörde</dt>        <dd>Bezirkshauptmannschaft Kufstein</dd>
            <dt>GISA-Zahl</dt>             <dd>35918103</dd>
            <dt>Kammer</dt>                <dd>Wirtschaftskammer Tirol, Fachgruppe Unternehmensberatung, Buchhaltung und Informationstechnologie (UBIT)</dd>
            <dt>Rechtsvorschriften</dt>
            <dd>Gewerbeordnung (GewO), abrufbar unter <a href="https://www.ris.bka.gv.at" target="_blank" rel="noopener">www.ris.bka.gv.at</a></dd>
          </dl>
        </div>

        <div class="block">
          <h2>Grundlegende Richtung der Website</h2>
          <p>
            Information über die Leistungen und Produkte von Dimit (Webentwicklung, Web-Apps,
            Software, IT-Dienstleistungen) sowie Kontaktmöglichkeit für Interessenten.
          </p>
        </div>

        <div class="block">
          <h2>Online-Streitbeilegung</h2>
          <p>
            Verbraucher haben die Möglichkeit, Beschwerden an die Online-Streitbeilegungsplattform
            der EU zu richten:
            <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener">ec.europa.eu/consumers/odr</a>.
            Sie können Beschwerden auch an die oben angegebene E-Mail-Adresse richten.
          </p>
        </div>

        <div class="block">
          <h2>Haftung für Inhalte und Links</h2>
          <p>
            Die Inhalte dieser Website wurden mit größter Sorgfalt erstellt. Für die Richtigkeit,
            Vollständigkeit und Aktualität kann jedoch keine Gewähr übernommen werden.
          </p>
          <p>
            Diese Website enthält Links zu externen Websites (z. B. Kundenprojekte, Social Media).
            Auf deren Inhalte habe ich keinen Einfluss; verantwortlich ist der jeweilige Anbieter.
            Bei Bekanntwerden von Rechtsverletzungen werden entsprechende Links umgehend entfernt.
          </p>
        </div>

        <div class="block">
          <h2>Urheberrecht</h2>
          <p>
            Alle Inhalte dieser Website (Texte, Bilder, Logos, Code) unterliegen dem Urheberrecht.
            Eine Verwendung ist nur mit ausdrücklicher Zustimmung erlaubt.
          </p>
        </div>

        <p class="updated">Stand: November 2026</p>
      </div>
    </section>
  `,
})
export class ImpressumPage {
  lang = inject(LanguageService);
}
