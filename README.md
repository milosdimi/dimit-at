# Dimit – dimit.at

Business-Website von Miloš Dimitrijević (Dimit), Fullstack Developer aus Kufstein.
Angular 21 (Standalone Components, Signals), vorgerendert als statische Seiten, 3 Sprachen (DE/EN/SR).

## Entwickeln

```bash
npm install
npm start          # http://localhost:4200
```

Hinweis: Das Kontaktformular (`public/contact.php`) funktioniert lokal nicht, weil kein PHP läuft.
Lokal erscheint deshalb nach dem Absenden die Fehlermeldung – das ist normal.

## Bauen

```bash
npm run build
```

Ergebnis: `dist/dimit-at/browser/` – jede Seite als fertiges HTML (gut für Google & KI-Suchen):

```
index.html                     → /
en/index.html                  → /en
sr/index.html                  → /sr
produkte/fakturio/index.html   → /produkte/fakturio  (+ en/…, sr/…)
impressum/, datenschutz/       → Rechtliches (+ en/…, sr/…)
index.csr.html                 → Fallback für unbekannte Adressen (404)
.htaccess, contact.php, robots.txt, sitemap.xml, llms.txt, Favicons
```

## Hochladen (Skyhosting / cPanel)

1. `npm run build`
2. cPanel → Dateimanager → Ordner `/dimit.at`
3. **Alte Dateien löschen** (außer Ordnern, die nicht von der Website stammen, z. B. `.well-known`)
4. **Gesamten Inhalt** von `dist/dimit-at/browser/` hochladen – **inklusive aller Unterordner**
   (`en`, `sr`, `produkte`, `impressum`, `datenschutz`, `assets`, `media`)
   Tipp: lokal als ZIP packen, hochladen und im Dateimanager „Extract“.
5. Prüfen, dass `.htaccess` mit oben ist (Dateimanager → Einstellungen → „Versteckte Dateien anzeigen“)

## Inhalte pflegen

| Was | Wo |
|---|---|
| Texte (alle Sprachen) | `src/app/i18n/de.ts`, `en.ts`, `sr.ts` – Schlüssel müssen in allen 3 gleich sein |
| Leistungen | `src/app/models/service.model.ts` (+ Texte `svc.<id>.*`, Icon in `services.ts`) |
| Projekte | `src/app/models/project.model.ts` – Platzhalter ersetzen (Beispiel steht in der Datei) |
| Kundenstimmen | `src/app/models/testimonial.model.ts` – Sektion erscheint automatisch |
| Neue Seite | `src/app/app.routes.ts` + SEO-Texte `seo.<key>.*` + `public/sitemap.xml` |
| **Blog-Artikel** | Text: `src/app/blog/posts/<slug>.ts` (bestehenden kopieren) · Eintrag mit Titel/Datum/`load`: `src/app/blog/posts.ts` · dann `public/sitemap.xml` + `public/llms.txt`. Routen, Vorrendern, SEO + JSON-LD passieren automatisch. |
| Farben | `src/styles/_variables.scss` |
| Kontaktformular (Empfänger, Themen) | `public/contact.php` |

## Bilder & Schriften

- **Bilder** als WebP, z. B. mit ffmpeg: `ffmpeg -i bild.png -vf scale=760:-1 -c:v libwebp -quality 82 bild-760.webp`
  Immer `width`/`height` im `<img>` angeben (kein Springen beim Laden) und `loading="lazy"` unterhalb des Hero.
- **Schriften**: Inter + Space Grotesk als variable WOFF2, nur Latein (inkl. ä ö ü ß š č ć đ ž).
  Neu erzeugen aus den Original-TTFs mit fontTools:
  `pyftsubset Original.ttf --unicodes="U+0000-00FF,U+0100-017F,U+2000-206F,U+20AC,U+2190-21FF" --layout-features='*' --flavor=woff2 --output-file=Name.woff2`
- **Logo-Kit** (`src/assets/logo/kit/`) bleibt im Projekt, wird aber nicht hochgeladen – nur das verwendete SVG
  (Einstellung `assets` in `angular.json`).

## Technik

- **Sprachen**: Sprache steckt in der URL (`/`, `/en`, `/sr`), Wahl wird im Browser gespeichert,
  beim ersten Besuch der Startseite wird die Browsersprache erkannt.
- **SEO**: Titel, Beschreibung, Canonical und hreflang pro Seite und Sprache (`SeoService`),
  strukturierte Daten (JSON-LD) in `src/index.html`, `sitemap.xml` mit Sprachverweisen.
- **Prerendering**: `outputMode: "static"` in `angular.json` – kein Node-Server nötig.
