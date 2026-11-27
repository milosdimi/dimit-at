import { BlogContent } from '../blog.model';

/** Inhalt – Titel, Datum usw. stehen in ../posts.ts */
export const CONTENT: BlogContent = {
  tldr: [
    'Der Preis einer Website hängt vor allem von Umfang, Funktionen und Inhalten ab – nicht von der Anzahl der Seiten allein.',
    'Laufende Kosten sind überschaubar: Domain (.at) etwa 10–30 € pro Jahr, Hosting meist ab ca. 5–20 € pro Monat.',
    'In Österreich Pflicht: Impressum, Datenschutzerklärung und – bei Tracking oder Marketing-Cookies – eine Einwilligung.',
    'Eine kleine Firmen-Website ist meist in 2–4 Wochen online, wenn Texte und Bilder bereitliegen.',
    'Wichtiger als ein „schönes Design“: schnell laden, am Handy gut bedienbar sein und bei Google gefunden werden.',
  ],

  sections: [
    {
      id: 'wer-braucht',
      heading: 'Brauche ich überhaupt eine eigene Website?',
      html: `
        <p>Viele kleine Betriebe in Kufstein und Umgebung starten mit einer Facebook- oder Instagram-Seite.
        Das ist ein guter Anfang – aber du baust dein Geschäft damit auf fremdem Grund: Reichweite,
        Design und Regeln bestimmt die Plattform. Eine eigene Website gehört dir, wird bei Google gefunden
        und ist oft das Erste, was neue Kunden von dir sehen.</p>
        <p>Spätestens wenn Kunden nach Öffnungszeiten, Preisen, Referenzen oder einer Kontaktmöglichkeit
        suchen, lohnt sich eine eigene Seite. Sie muss nicht groß sein – eine klare Startseite mit Leistungen,
        Über-uns, Kontakt und den Rechtstexten reicht für viele Betriebe völlig.</p>`,
    },
    {
      id: 'kosten',
      heading: 'Was kostet eine Website in Tirol?',
      html: `
        <p>Die ehrliche Antwort: <strong>Es kommt darauf an</strong> – und zwar weniger auf die Anzahl der Seiten
        als auf diese Punkte:</p>
        <ul>
          <li><strong>Umfang:</strong> Eine einzelne Landingpage ist schneller gebaut als eine Seite mit
          vielen Leistungen, Teamseiten und Galerie.</li>
          <li><strong>Funktionen:</strong> Kontaktformular, Online-Terminbuchung, Mehrsprachigkeit, Shop
          oder Kundenbereich machen jeweils einen deutlichen Unterschied.</li>
          <li><strong>Inhalte:</strong> Lieferst du Texte und Fotos selbst, oder sollen sie erstellt werden?</li>
          <li><strong>Design:</strong> Vorlage angepasst oder komplett individuell?</li>
          <li><strong>Technik dahinter:</strong> Baukasten, WordPress oder eine individuell programmierte Seite.</li>
        </ul>
        <h3>Laufende Kosten</h3>
        <p>Unabhängig davon, wer die Seite baut, fallen jedes Jahr ein paar fixe Posten an:</p>
        <table>
          <thead><tr><th>Posten</th><th>Richtwert</th></tr></thead>
          <tbody>
            <tr><td>Domain (z. B. deinname.at)</td><td>ca. 10–30 € pro Jahr</td></tr>
            <tr><td>Hosting inkl. SSL-Zertifikat</td><td>meist ab ca. 5–20 € pro Monat</td></tr>
            <tr><td>E-Mail-Postfächer</td><td>oft im Hosting enthalten</td></tr>
            <tr><td>Wartung &amp; Updates (optional)</td><td>je nach Umfang</td></tr>
          </tbody>
        </table>
        <p>Mein Tipp: Lass dir ein Angebot geben, in dem <strong>Umfang, Preis und laufende Kosten getrennt
        aufgeschlüsselt</strong> sind. Dann siehst du sofort, was einmalig und was jährlich anfällt.</p>`,
    },
    {
      id: 'moeglichkeiten',
      heading: 'Baukasten, WordPress oder individuell programmiert?',
      html: `
        <ul>
          <li><strong>Baukasten</strong> (z. B. Wix, Jimdo): schnell und günstig zum Starten, aber du bist an
          den Anbieter gebunden, und Ladezeit sowie Gestaltung sind begrenzt.</li>
          <li><strong>WordPress:</strong> sehr verbreitet und flexibel, braucht aber regelmäßige Updates von
          Plugins und Themes – sonst wird es unsicher.</li>
          <li><strong>Individuell programmiert:</strong> sehr schnell, sicher und genau auf dich zugeschnitten.
          Ideal, wenn die Seite gut ranken soll oder spezielle Funktionen braucht.</li>
        </ul>
        <p>Es gibt keine „beste“ Lösung für alle. Für einen Verein reicht vielleicht ein Baukasten, ein
        Handwerksbetrieb, der über Google neue Aufträge bekommen will, profitiert von einer schnellen,
        sauber gebauten Seite.</p>`,
    },
    {
      id: 'ablauf',
      heading: 'Wie läuft die Erstellung ab?',
      html: `
        <ol>
          <li><strong>Erstgespräch:</strong> Was willst du erreichen, wer sind deine Kunden, was soll die Seite können?</li>
          <li><strong>Angebot:</strong> Umfang, Preis und Zeitplan schwarz auf weiß.</li>
          <li><strong>Inhalte sammeln:</strong> Texte, Fotos, Logo, Leistungen – hier dauert es in der Praxis am längsten.</li>
          <li><strong>Design &amp; Umsetzung:</strong> erst ein Entwurf, dann die fertige Seite – mit deinem Feedback dazwischen.</li>
          <li><strong>Go-Live:</strong> Domain verbinden, testen, online stellen und bei Google anmelden.</li>
          <li><strong>Betreuung:</strong> Updates, Änderungen und kleine Erweiterungen nach Bedarf.</li>
        </ol>
        <p>Eine kleine Firmen-Website ist so meist in <strong>2–4 Wochen</strong> online – vorausgesetzt,
        Texte und Bilder liegen bereit.</p>`,
    },
    {
      id: 'pflicht',
      heading: 'Was ist in Österreich Pflicht?',
      html: `
        <ul>
          <li><strong>Impressum:</strong> Für Unternehmen Pflicht (u. a. E-Commerce-Gesetz und Mediengesetz) –
          mit Name, Anschrift, Kontakt, UID-Nummer, Gewerbebehörde und Kammer.</li>
          <li><strong>Datenschutzerklärung:</strong> Sobald personenbezogene Daten verarbeitet werden – und das
          passiert spätestens mit einem Kontaktformular.</li>
          <li><strong>Cookie-Einwilligung:</strong> Nur nötig, wenn nicht unbedingt notwendige Cookies oder
          Dienste zum Einsatz kommen (z. B. Google Analytics, Facebook-Pixel, eingebettete Videos).
          Eine Seite ohne Tracking braucht keinen Cookie-Banner.</li>
          <li><strong>Barrierefreiheit:</strong> Das Barrierefreiheitsgesetz gilt seit Juni 2025 für bestimmte
          Online-Dienste wie Webshops; Kleinstunternehmen sind bei Dienstleistungen ausgenommen. Eine gut
          bedienbare Seite ist aber in jedem Fall ein Vorteil.</li>
        </ul>
        <p>Diese Punkte ersetzen keine Rechtsberatung – im Zweifel lohnt ein Blick auf die Infos der
        Wirtschaftskammer.</p>`,
    },
    {
      id: 'worauf-achten',
      heading: 'Worauf solltest du bei der Auswahl achten?',
      html: `
        <ul>
          <li><strong>Gehört dir alles?</strong> Domain, Inhalte und Zugänge sollten auf dich laufen.</li>
          <li><strong>Schnell und mobil:</strong> Die meisten Besucher kommen über das Handy. Eine langsame
          Seite verliert Kunden und Google-Plätze.</li>
          <li><strong>Gefunden werden:</strong> Seitentitel, Beschreibung, lokale Angaben (Ort, Region) und
          ein Google-Unternehmensprofil gehören dazu.</li>
          <li><strong>Ansprechpartner:</strong> Wer hilft, wenn später etwas geändert werden muss?</li>
          <li><strong>Referenzen:</strong> Lass dir Seiten zeigen, die die Person schon gebaut hat.</li>
        </ul>`,
    },
  ],

  faq: [
    {
      q: 'Wie lange dauert es, eine Website erstellen zu lassen?',
      a: 'Eine kleine Firmen-Website ist meist in 2–4 Wochen online. Größere Projekte mit Shop, Buchung oder Kundenbereich brauchen entsprechend länger. Am meisten Zeit kostet in der Praxis das Sammeln von Texten und Fotos.',
    },
    {
      q: 'Brauche ich einen Cookie-Banner?',
      a: 'Nur wenn deine Seite nicht unbedingt notwendige Cookies oder Dienste nutzt, etwa Analyse-Tools, Werbe-Pixel oder eingebettete Videos von Drittanbietern. Eine Seite ohne Tracking kommt ohne Cookie-Banner aus.',
    },
    {
      q: 'Kann ich die Website später selbst ändern?',
      a: 'Das hängt von der Technik ab. Baukästen und WordPress lassen sich selbst bearbeiten; bei individuell programmierten Seiten übernimmt meist der Entwickler Änderungen – oder es wird ein einfacher Bearbeitungsbereich eingebaut.',
    },
    {
      q: 'Wem gehört die Website nach der Erstellung?',
      a: 'Das sollte im Angebot klar geregelt sein. Fair ist: Domain, Inhalte und Zugangsdaten gehören dir, damit du nicht an einen Anbieter gebunden bist.',
    },
  ],
};
