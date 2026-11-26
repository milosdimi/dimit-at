import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../services/language.service';

/**
 * Datenschutzerklärung nach DSGVO / DSG.
 * Bei Änderungen (z. B. Statistik-Tool, neue externe Dienste) hier ergänzen!
 */
@Component({
  selector: 'app-datenschutz-page',
  standalone: true,
  imports: [RouterLink],
  styleUrl: './legal.scss',
  template: `
    <section class="legal">
      <div class="container legal-inner">
        <a [routerLink]="lang.link('/')" class="back">← {{ lang.t()['legal.back'] }}</a>
        <span class="tag">{{ lang.t()['footer.legal'] }}</span>
        <h1>Datenschutzerklärung</h1>
        <p class="intro">
          Der Schutz deiner persönlichen Daten ist mir wichtig. Ich verarbeite Daten ausschließlich
          auf Grundlage der gesetzlichen Bestimmungen (DSGVO, DSG, TKG 2021). Hier erfährst du,
          welche Daten beim Besuch dieser Website verarbeitet werden.
        </p>

        @if (lang.lang() !== 'de') {
          <p class="note">{{ lang.t()['legal.germanOnly'] }}</p>
        }

        <div class="block">
          <h2>1. Verantwortlicher</h2>
          <p>
            Miloš Dimitrijević (Dimit)<br>
            Feldgasse 70/2, 6330 Kufstein, Österreich<br>
            E-Mail: <a href="mailto:dm@dimit.at">dm&#64;dimit.at</a> · Telefon: +43 664 2178313
          </p>
        </div>

        <div class="block">
          <h2>2. Hosting & Server-Logfiles</h2>
          <!-- TODO Milos: Sobald der unterschriebene AVV (inkl. EU-Standardvertragsklauseln)
               von SkyHosting da ist, hier ergänzen:
               „Mit dem Anbieter wurde ein Auftragsverarbeitungsvertrag nach Art. 28 DSGVO inkl.
               EU-Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO) abgeschlossen." -->
          <p>
            Diese Website wird bei <strong>SkyHosting</strong> gehostet, einem Angebot der
            Skyneting d.o.o., Vožda Karađorđa 2A, 18000 Niš, Serbien
            (<a href="https://www.skyhosting.rs" target="_blank" rel="noopener">www.skyhosting.rs</a>).
            Die Server und das E-Mail-System stehen in zertifizierten Rechenzentren in der
            <strong>Europäischen Union</strong> (Scaleway, Frankreich/Niederlande). Der Anbieter
            verarbeitet die Daten nur in meinem Auftrag und nur zur technischen Bereitstellung der
            Website. Die Übertragung ist durchgehend verschlüsselt (HTTPS/TLS).
          </p>
          <p>
            Beim Aufruf der Website speichert der Webserver automatisch technisch notwendige Daten
            in Logfiles:
          </p>
          <ul>
            <li>IP-Adresse des anfragenden Geräts</li>
            <li>Datum und Uhrzeit des Zugriffs</li>
            <li>aufgerufene Seite bzw. Datei</li>
            <li>Browser, Betriebssystem und Referrer-URL</li>
          </ul>
          <p>
            Diese Daten sind zur sicheren und stabilen Bereitstellung der Website notwendig
            (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO). Sie werden nicht mit anderen
            Daten zusammengeführt und nach kurzer Zeit automatisch gelöscht.
          </p>
        </div>

        <div class="block">
          <h2>3. Kontaktformular & E-Mail</h2>
          <p>
            Wenn du mir über das Kontaktformular oder per E-Mail schreibst, verarbeite ich deinen
            Namen, deine E-Mail-Adresse und deine Nachricht, um deine Anfrage zu beantworten
            (Art. 6 Abs. 1 lit. b DSGVO – vorvertragliche Maßnahmen, bzw. lit. f DSGVO).
          </p>
          <p>
            Die Daten aus dem Formular werden direkt vom Webserver (SkyHosting, siehe Punkt 2)
            per E-Mail an mich gesendet.
            Es wird kein externer Formular-Dienst verwendet. Zum Schutz vor Spam wird deine
            IP-Adresse kurzzeitig in pseudonymisierter Form (Hashwert) auf dem Server gespeichert
            und nur zur Begrenzung der Anfragen pro Stunde verwendet.
          </p>
          <p>
            Deine Anfrage bewahre ich so lange auf, wie es für die Bearbeitung nötig ist. Kommt es
            zu einem Auftrag, gelten die gesetzlichen Aufbewahrungsfristen (z. B. 7 Jahre nach § 132 BAO).
            Ohne deine Zustimmung gebe ich deine Daten nicht weiter.
          </p>
        </div>

        <div class="block">
          <h2>4. WhatsApp, Telegram & Telefon</h2>
          <p>
            Wenn du mich über WhatsApp oder Telegram kontaktierst, gelten zusätzlich die
            Datenschutzbestimmungen des jeweiligen Anbieters (WhatsApp: Meta Platforms Ireland Ltd.;
            Telegram: Telegram FZ-LLC). Die Links auf dieser Website öffnen die Dienste erst,
            wenn du sie anklickst – vorher werden keine Daten übertragen.
          </p>
        </div>

        <div class="block">
          <h2>5. Cookies, Tracking & lokale Speicherung</h2>
          <p>
            Diese Website verwendet <strong>keine Cookies</strong>, keine Analyse- oder Tracking-Tools
            und keine Werbung. Deshalb gibt es auch keinen Cookie-Banner.
          </p>
          <p>
            Deine Sprachauswahl (DE/EN/SR) kann im lokalen Speicher deines Browsers (localStorage)
            abgelegt werden, damit die Seite beim nächsten Besuch in deiner Sprache erscheint.
            Diese Information verlässt dein Gerät nicht und kann jederzeit im Browser gelöscht werden.
          </p>
        </div>

        <div class="block">
          <h2>6. Schriftarten</h2>
          <p>
            Die verwendeten Schriftarten (Inter, Space Grotesk) sind lokal auf diesem Server
            gespeichert. Es wird keine Verbindung zu Google Fonts oder anderen Drittanbietern aufgebaut.
          </p>
        </div>

        <div class="block">
          <h2>7. Links zu externen Websites & Social Media</h2>
          <p>
            Auf dieser Website befinden sich nur einfache Links (keine eingebetteten Plugins) zu
            LinkedIn, GitHub, Instagram, Facebook, X sowie zu Projekten und Produkten wie Fakturio.
            Erst wenn du einen Link anklickst, wirst du zum jeweiligen Anbieter weitergeleitet;
            dort gilt dessen Datenschutzerklärung.
          </p>
        </div>

        <div class="block">
          <h2>8. Datensicherheit</h2>
          <p>
            Die Übertragung dieser Website erfolgt verschlüsselt über HTTPS (SSL/TLS).
          </p>
        </div>

        <div class="block">
          <h2>9. Deine Rechte</h2>
          <p>Du hast grundsätzlich das Recht auf:</p>
          <ul>
            <li>Auskunft über deine gespeicherten Daten (Art. 15 DSGVO)</li>
            <li>Berichtigung (Art. 16) und Löschung (Art. 17)</li>
            <li>Einschränkung der Verarbeitung (Art. 18)</li>
            <li>Datenübertragbarkeit (Art. 20)</li>
            <li>Widerspruch gegen die Verarbeitung (Art. 21)</li>
            <li>Widerruf einer erteilten Einwilligung mit Wirkung für die Zukunft</li>
          </ul>
          <p>
            Schreib mir dazu einfach an <a href="mailto:dm@dimit.at">dm&#64;dimit.at</a>.
            Wenn du glaubst, dass die Verarbeitung deiner Daten gegen das Datenschutzrecht verstößt,
            kannst du dich bei der österreichischen Datenschutzbehörde beschweren:
            Barichgasse 40–42, 1030 Wien,
            <a href="https://www.dsb.gv.at" target="_blank" rel="noopener">www.dsb.gv.at</a>.
          </p>
        </div>

        <p class="updated">Stand: November 2026</p>
      </div>
    </section>
  `,
})
export class DatenschutzPage {
  lang = inject(LanguageService);
}
