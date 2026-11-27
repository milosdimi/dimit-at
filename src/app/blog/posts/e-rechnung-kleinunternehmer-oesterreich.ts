import { BlogContent } from '../blog.model';

/** Inhalt – Titel, Datum usw. stehen in ../posts.ts */
export const CONTENT: BlogContent = {
  tldr: [
    'In Österreich gibt es derzeit (Stand November 2026) keine allgemeine E-Rechnung-Pflicht zwischen Unternehmen.',
    'Pflicht ist die E-Rechnung nur bei Rechnungen an den Bund – seit 2014 über e-rechnung.gv.at.',
    'Eine PDF-Rechnung ist keine E-Rechnung. Gemeint sind strukturierte Formate wie ZUGFeRD, XRechnung oder ebInterface.',
    'Kunden in Deutschland müssen E-Rechnungen seit 2025 empfangen können und fragen immer öfter danach – auch bei Lieferanten aus Österreich.',
    'Mit dem EU-Paket ViDA wird die E-Rechnung für grenzüberschreitende Geschäfte zwischen Unternehmen in der EU ab Juli 2030 Pflicht.',
  ],

  sections: [
    {
      id: 'was-ist',
      heading: 'Was ist eine E-Rechnung – und was nicht?',
      html: `
        <p>Eine E-Rechnung ist eine Rechnung in einem <strong>strukturierten, maschinenlesbaren Format</strong>
        nach der europäischen Norm EN 16931. Die Buchhaltungssoftware deines Kunden kann sie einlesen,
        ohne dass jemand Beträge abtippen muss.</p>
        <p>Eine PDF-Datei per E-Mail ist zwar „elektronisch“, aber <strong>keine E-Rechnung</strong> in diesem
        Sinn. Gängige Formate sind:</p>
        <ul>
          <li><strong>ZUGFeRD / Factur-X:</strong> eine normale PDF mit eingebetteten Daten – Mensch und Software
          können sie lesen. Für die meisten Kleinunternehmer die praktischste Lösung.</li>
          <li><strong>XRechnung:</strong> reines XML, Standard für deutsche Behörden.</li>
          <li><strong>ebInterface</strong> und <strong>PEPPOL</strong>: Formate für Rechnungen an den österreichischen Bund.</li>
        </ul>`,
    },
    {
      id: 'oesterreich',
      heading: 'Was gilt aktuell in Österreich?',
      html: `
        <p>Zwischen Unternehmen (B2B) und an Privatkunden (B2C) gibt es in Österreich derzeit
        <strong>keine allgemeine Pflicht</strong>, E-Rechnungen zu schreiben. Eine PDF per E-Mail oder eine
        Papierrechnung ist weiterhin erlaubt – solange alle Pflichtangaben drauf sind.</p>
        <p>Die Ausnahme: <strong>Rechnungen an Bundesdienststellen</strong> müssen seit 2014 elektronisch
        eingebracht werden, über das Portal <a href="https://www.e-rechnung.gv.at/" target="_blank" rel="noopener">e-rechnung.gv.at</a>
        (Anmeldung über das Unternehmensserviceportal). Für Länder und Gemeinden gelten teils eigene Regeln.</p>`,
    },
    {
      id: 'kleinunternehmer',
      heading: 'Gilt das auch für Kleinunternehmer?',
      html: `
        <p>Ja – für Kleinunternehmer gelten dieselben Regeln. Seit 2025 bist du in Österreich Kleinunternehmer,
        wenn dein Umsatz <strong>55.000 € brutto pro Jahr</strong> nicht übersteigt. Du verrechnest dann keine
        Umsatzsteuer und schreibst stattdessen einen Hinweis auf die Rechnung, z. B.
        „Umsatzsteuerbefreit gemäß § 6 Abs. 1 Z 27 UStG (Kleinunternehmerregelung)“.</p>
        <p>An der E-Rechnung ändert das nichts: Für Kunden in Österreich ist sie heute freiwillig, für den Bund
        Pflicht. Alle Details zu Grenzen und Hinweisen findest du im Ratgeber
        <a href="https://fakturio.at/ratgeber/kleinunternehmer-rechnung" target="_blank" rel="noopener">Rechnung als Kleinunternehmer</a>.</p>`,
    },
    {
      id: 'deutschland',
      heading: 'Was ist mit Kunden in Deutschland?',
      html: `
        <p>Deutschland hat die E-Rechnung zwischen Unternehmen Schritt für Schritt zur Pflicht gemacht:
        Seit 1. Jänner 2025 müssen alle deutschen Unternehmen E-Rechnungen <strong>empfangen</strong> können,
        das Ausstellen wird bis 2028 für alle verpflichtend.</p>
        <p>Diese Pflicht gilt nur, wenn <strong>beide Seiten in Deutschland ansässig</strong> sind. Als
        österreichisches Unternehmen musst du deutschen Kunden also keine E-Rechnung schicken. In der Praxis
        fragen deutsche Firmen aber immer öfter danach, weil ihre Buchhaltung umgestellt ist. Mit ZUGFeRD
        bist du auf der sicheren Seite: Der Kunde bekommt eine normale PDF, seine Software zusätzlich die Daten.</p>
        <p>Mehr dazu: <a href="https://fakturio.at/ratgeber/e-rechnung-pflicht-deutschland" target="_blank" rel="noopener">E-Rechnung-Pflicht in Deutschland</a>
        und <a href="https://fakturio.at/ratgeber/rechnung-oesterreich-nach-deutschland" target="_blank" rel="noopener">Rechnung von Österreich nach Deutschland</a>.</p>`,
    },
    {
      id: 'vida',
      heading: 'Was kommt mit ViDA ab 2030?',
      html: `
        <p>Mit dem EU-Paket <strong>„VAT in the Digital Age“ (ViDA)</strong>, beschlossen 2025, wird die
        E-Rechnung für <strong>grenzüberschreitende Umsätze zwischen Unternehmen in der EU ab 1. Juli 2030</strong>
        Pflicht – verbunden mit einer digitalen Meldung an die Steuerbehörden.</p>
        <p>Außerdem dürfen die Mitgliedstaaten seitdem eigene, nationale E-Rechnung-Pflichten einführen, ohne
        dafür eine Genehmigung der EU zu brauchen. Ob und wann Österreich das macht, ist noch offen. Es lohnt
        sich also, die eigenen Rechnungen schon jetzt so zu schreiben, dass ein Umstieg später kein Problem ist.</p>`,
    },
    {
      id: 'jetzt-tun',
      heading: 'Was solltest du jetzt tun?',
      html: `
        <ol>
          <li><strong>Pflichtangaben prüfen:</strong> Fortlaufende Nummer, Datum, Leistung, UID-Nummer (falls vorhanden),
          bei Kleinunternehmern der richtige Hinweis.</li>
          <li><strong>Keine Word- oder Excel-Vorlagen mehr:</strong> Damit lassen sich keine E-Rechnungen erzeugen,
          und Fehler bei Nummern und Steuer passieren leicht.</li>
          <li><strong>Rechnungsprogramm mit E-Rechnung wählen:</strong> eines, das ZUGFeRD und XRechnung nach
          EN 16931 erstellen kann – dann bist du für deutsche Kunden, den Bund und die Zukunft bereit.</li>
          <li><strong>Empfang klären:</strong> Wenn Lieferanten dir E-Rechnungen schicken, sollte deine
          Buchhaltung bzw. Steuerberatung sie verarbeiten können.</li>
        </ol>
        <p>Diese Übersicht ersetzt keine Steuerberatung. Für deine konkrete Situation frag am besten deine
        Steuerberaterin oder deinen Steuerberater.</p>`,
    },
  ],

  faq: [
    {
      q: 'Muss ich als Kleinunternehmer in Österreich E-Rechnungen schreiben?',
      a: 'Derzeit nicht – außer bei Rechnungen an den Bund. Zwischen Unternehmen in Österreich ist eine PDF- oder Papierrechnung mit allen Pflichtangaben weiterhin erlaubt (Stand November 2026).',
    },
    {
      q: 'Ist eine PDF-Rechnung eine E-Rechnung?',
      a: 'Nein. Eine E-Rechnung ist strukturiert und maschinenlesbar, etwa ZUGFeRD, XRechnung oder ebInterface. Eine reine PDF zählt nicht dazu.',
    },
    {
      q: 'Muss ich deutschen Kunden eine E-Rechnung schicken?',
      a: 'Nein, die deutsche Pflicht gilt nur, wenn beide Unternehmen in Deutschland ansässig sind. Viele deutsche Kunden wünschen sich aber eine E-Rechnung – ZUGFeRD ist dafür die einfachste Lösung.',
    },
    {
      q: 'Ab wann wird die E-Rechnung in der EU Pflicht?',
      a: 'Für grenzüberschreitende Geschäfte zwischen Unternehmen in der EU ab 1. Juli 2030 (ViDA). Nationale Pflichten können einzelne Länder schon früher einführen.',
    },
  ],
};
