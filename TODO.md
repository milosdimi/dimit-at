# TODO – Dimit Website

Stand: 26.11.2026 · Phase 0, 1, 3, 4, 5, 6, 7 + Blog erledigt ✅ (Phase 2 Routing teilweise)
Reihenfolge = Priorität. Fragen an Milos stehen in [OFFENE-PUNKTE.md](OFFENE-PUNKTE.md).

Legende: 🔴 muss vor Go-Live · 🟠 wichtig · 🟢 nice to have

---

## ✅ Was schon da ist

- Angular 21, Standalone Components, Signals, `inject()` – sauberer, moderner Stand
- Sektionen: Navbar, Hero, Über mich (mit Stats + Tech Stack), Leistungen (8 Karten), Projekte (3), Kontakt, Footer
- DE/EN Umschaltung (`language.service.ts`)
- Scroll-Animationen (`scrollAnimate` Directive), eigener Cursor, Mobile-Menü mit Escape
- Fonts lokal (DSGVO-freundlich, kein Google-CDN)
- Grundlegende Meta-Tags (Title, Description, OG)
- `ng build` läuft fehlerfrei (nur 2 Warnungen, siehe Phase 6)

---

## Phase 0 – Neues Logo-Kit einbauen (🔴 aktuell kaputt!)

- [x] 🔴 **Navbar + Footer zeigen kein Logo mehr.** Sie verweisen noch auf die gelöschten Dateien `logo_grau.png` / `logo_mint.png` → auf SVG aus `kit/logo-horizontal/` umstellen
- [x] 🔴 Favicon-Set aus `kit/favicon/` nach `public/` + in `index.html` einbinden (Angular-Standard-Favicon ersetzen)
- [x] 🔴 `og:image` = `kit/social-media/dimit-linkpreview-og.png`
- [x] 🟠 Farben an das neue Logo anpassen (Navy `#0F172A`, Grün `#34D399` / `#10B981`, siehe OFFENE-PUNKTE „Noch offen“ #2)
- [ ] 🟢 Animiertes Logo (`kit/web/dimit-logo-animiert.svg`) im Hero oder als Ladeanimation

## Phase 1 – Rechtliches & Kontakt (🔴 Pflicht vor Go-Live)

- [x] 🔴 **Kontaktformular funktioniert nicht** – schickt nichts, nur `console.log` ([contact.ts:92](src/app/components/contact/contact.ts#L92))
  - ✅ Entschieden: **PHP-Mailer** → `public/contact.php` (landet beim Build automatisch mit in `dist/`), Empfänger `dm@dimit.at`
  - Angular schickt das Formular per `HttpClient` an `contact.php`
  - Fehlerfall anzeigen (aktuell gibt es nur „Erfolg")
  - Spam-Schutz: Honeypot-Feld + einfache Zeitprüfung
  - Checkbox „Ich habe die Datenschutzerklärung gelesen"
- [x] 🔴 **Datenschutzerklärung fehlt komplett** (Pflicht laut DSGVO, besonders mit Kontaktformular)
  - Eigene Seite `/datenschutz` – Vorlage aus alter Seite `C:\DEV\dimit\datenschutzerklaerung.html` übernehmen und anpassen
- [x] 🔴 **Impressum vervollständigen + eigene Seite `/impressum`** (Daten in OFFENE-PUNKTE „Entschieden“):
  - Miloš Dimitrijević, Feldgasse 70/2, 6330 Kufstein (Adresse überall auf **70/2** korrigieren)
  - Gewerbe: Dienstleistungen in der automatischen Datenverarbeitung und Informationstechnik (freies Gewerbe)
  - Mitglied WKO Tirol (Fachgruppe UBIT), Behörde: BH Kufstein, UID ATU 79325758
  - Anwendbare Rechtsvorschriften: Gewerbeordnung – Link zu www.ris.bka.gv.at
  - Kein Geburtsdatum!
  - Vorlage: `C:\DEV\dimit\impressum.html`
- [x] 🔴 **Copyright-Jahr fest „2025"** – `year` existiert in [footer.ts:14](src/app/components/footer/footer.ts#L14), wird aber nicht benutzt → `© {{ year }}`
- [x] 🟠 **Nur noch `dm@dimit.at`** anzeigen – `dm@dimit.cc` aus Kontakt + Footer entfernen
- [x] 🟠 LinkedIn + X (@Dimitdev) fehlen bei den Social Icons (sind auf der alten dimit.cc Seite vorhanden)
- [x] 🟠 Link zum Portfolio **dimit.cc** einbauen (z. B. im Footer + bei „Über mich“)

## Phase 2 – Routing & Seitenstruktur (Grundlage für alles Weitere)

Aktuell ist alles **eine einzige Seite** und `app.routes.ts` ist leer. Für Produkte, Projekt-Details und Rechtliches brauchen wir echte Seiten.

- [x] 🔴 Routing aufbauen (Lazy Loading pro Seite) – ✅ `/`, `/impressum`, `/datenschutz`, 404. Rest folgt mit den Inhalten:
  ```
  /                     → Startseite (Hero, Kurz-Über-mich, Top-Leistungen, Top-Produkte, Top-Projekte, Kontakt)
  /leistungen           → alle Leistungen im Detail (+ evtl. Pakete/Preise)
  /produkte             → Übersicht eigene Produkte
  /produkte/fakturio    → Produktseite Fakturio
  /projekte             → alle Projekte mit Filter (Kunden / Produkte / Eigene)
  /projekte/:id         → Projekt-Detail (Case Study)
  /ueber-mich           → (optional) ausführlich, Werdegang
  /impressum
  /datenschutz
  **                    → 404-Seite
  ```
- [x] 🔴 **Hash-Routing entfernen** (`withHashLocation()` in [app.config.ts](src/app/app.config.ts)) → `/#/produkte` ist schlecht für Google. Normale URLs + `.htaccess` SPA-Fallback für cPanel
- [ ] 🟠 Navbar/Footer auf `routerLink` umbauen; Anker-Scroll auf Startseite behalten (`withInMemoryScrolling({ anchorScrolling: 'enabled' })`)
- [ ] 🟠 Aktiven Menüpunkt hervorheben (`routerLinkActive`)
- [x] 🟠 Doppelten Code entfernen: `scrollTo()` steckt in navbar, hero, footer → ein gemeinsamer Service

## Phase 3 – Neuer Inhalt: Produkte, Leistungen, Projekte

### Produkte (NEU)
- [ ] 🟢 Eigenes `product.model.ts` erst, wenn ein 2. Produkt dazukommt (Fakturio ist aktuell direkt in `products.html` + `/produkte/fakturio`)
- [x] 🔴 Sektion „Produkte" auf Startseite + Produktseite **Fakturio**:
  - Hero mit Screenshot, Nutzen in 1 Satz („Rechnungen für österreichische Kleinunternehmer – einfach, rechtssicher")
  - Features: Rechnungen & Angebote, EPC-QR-Code, Mahnwesen, Kleinunternehmer/Reverse Charge, Kunden & Artikel, PDF + E-Mail-Versand, DE/EN/SR, E-Rechnung-ready
  - ✅ Live & fertig – Preise: **120 € / Jahr netto** oder **10 € / Monat netto** (bei Fakturio werden Preise gezeigt)
  - Buttons: „Zu Fakturio“ (fakturio.at) + „Demo / Fragen“ → Kontakt mit vorausgewähltem Betreff
  - FAQ
- [x] 🟠 „Lösungen“-Bereich: Websites für Firmen & Private, individuelle Software, Apps (APK) – als Angebots-Karten mit „Angebot anfordern“

### Leistungen
- [x] 🔴 **IP Streaming entfernen** (Model, Icon, Übersetzungen)
- [x] 🟠 Leistungen überarbeiten: pro Leistung „Was du bekommst“ (Bullet-Liste) + Button **„Preis anfragen“** (keine Preise zeigen)
- [x] 🟠 Neue Leistungen ergänzen: **Automatisierung mit n8n**, **Backend/API (Python, Django, DRF)**, **Wartung & Betreuung**, **KI-Integration**
- [x] 🟠 Abschnitt **„So arbeite ich“** (Ablauf: Erstgespräch → Angebot → Design → Umsetzung → Go-Live → Betreuung)
- [x] 🟢 FAQ-Sektion (Dauer, Kosten, Hosting, Wartung, Rechnungen …)

### Projekte / Portfolio
- [x] 🔴 Project-Model erweitern: `category` (Kunde / Produkt / Lernprojekt), `githubUrl` optional (Kundenprojekte haben meist keins), `year`, `client`, `role`, `longDescKey`, mehrere Screenshots
- [x] 🔴 **6 Platzhalter-Karten** („Projekt folgt“) – Milos befüllt sie später mit Kundenprojekten
  - Pro Projekt dann nötig: Live-URL, 1–2 Sätze, Jahr, Kundenname ja/nein
- [ ] 🟠 Screenshots für alle Projekte machen (einheitliches Format, z. B. 1600×1000, als `.webp`)
- [ ] 🟠 Filter-Buttons auf `/projekte` (Alle / Kunden / Produkte / Eigene)
- [ ] 🟢 Case-Study-Detailseite: Ausgangslage → Lösung → Ergebnis, Tech, Link
- [x] 🟠 Sektion Kundenstimmen mit Platzhaltern (Texte holt Milos von Kunden / Google-Bewertungen)

### Über mich
- [x] Stats geprüft: 5+ / 20+ / 15+ stimmen
- [ ] 🟢 Werdegang/Timeline (z. B. Developer Akademie, Selbstständigkeit seit …)
- [ ] 🟢 Ungenutzte Tech-Icons einsetzen oder löschen (React.svg, scrum.svg … liegen herum)

## Phase 4 – Mehrsprachigkeit verbessern

- [x] 🟠 Gewählte Sprache in `localStorage` speichern (aktuell nach Reload wieder DE)
- [x] 🟠 Browsersprache beim ersten Besuch erkennen
- [x] 🟠 `<html lang="…">` beim Umschalten mitändern (Barrierefreiheit + SEO)
- [x] 🟠 Hardcodierte Texte übersetzen: „Kufstein, Österreich" (Hero), Adresse im Kontakt, „Crafted with ♥ in Kufstein", alle `aria-label`s (z. B. „Live Demo öffnen", „Hauptnavigation", „Back to top")
- [x] 🟠 Übersetzungen aus dem Service in eigene Dateien auslagern (`i18n/de.ts`, `en.ts`, `sr.ts`) – sonst wird die Datei riesig
- [x] 🟠 **Serbisch (SR, Latinica)** ergänzen, Umschalter DE / EN / SR (statt Toggle ein kleines Auswahl-Menü)

- [ ] 🟢 Serbische Texte von einer Muttersprachlerin/einem Muttersprachler gegenlesen lassen (`src/app/i18n/sr.ts`)

## Phase 5 – SEO & Sichtbarkeit

- [x] 🟠 **Eigene URLs pro Sprache** (`/en/…`, `/sr/…`) + `hreflang`-Tags – aktuell sieht Google nur Deutsch, EN/SR wechseln nur im Browser
- [x] 🔴 **Prerendering/SSG** (`ng add @angular/ssr`, Seiten statisch vorrendern) – sonst sieht Google beim ersten Laden nur `<app-root>`. Funktioniert weiter auf cPanel als statische Dateien
- [x] 🔴 Pro Seite eigener Title + Description (Angular `Title`/`Meta` Service)
- [x] 🟠 `og:image` (1200×630 Bild mit Logo), `og:url`, Twitter-Card, `canonical`
- [x] 🟠 `robots.txt` + `sitemap.xml` (alte Seite hat beides als Vorlage)
- [x] 🟠 JSON-LD Strukturdaten: `LocalBusiness`/`ProfessionalService` (Kufstein), `Person`, `SoftwareApplication` für Fakturio
- [x] 🟠 **Favicon ist noch das Angular-Standard-Icon!** → Favicon-Set aus `C:\DEV\dimit\img\` übernehmen (favicon.svg, apple-touch-icon, webmanifest)
- [ ] 🟢 Google Business Profil verlinken / Bewertungen
- [x] 🟠 **Blog** (`/blog`, `/blog/:slug`, nur Deutsch) – 2 Artikel: „Website erstellen lassen in Kufstein“, „E-Rechnung für Kleinunternehmer“; vorgerendert, JSON-LD (BlogPosting, FAQPage, Breadcrumb), Teaser auf der Startseite
- [ ] 🟠 Milos: Blog-Artikel gegenlesen (Fakten, Ton, Preis-Richtwerte Domain/Hosting) – `src/app/blog/posts/*.ts`
- [ ] 🟢 Weitere Artikel-Ideen: „Google-Unternehmensprofil einrichten“, „n8n: Abläufe automatisieren für kleine Firmen“, „WordPress oder individuell?“, „Rechnung schreiben als Kleinunternehmer“ (→ Fakturio)
- [ ] 🟢 Später: Sprachdateien (EN/SR) bei Bedarf nachladen statt im Hauptpaket (Budget aktuell 517 KB roh / 134 KB gzip)
- [ ] 🟢 GEO: klare FAQ-Texte + Strukturdaten, damit ChatGPT, Perplexity & Co. Dimit empfehlen können

- [x] 🟢 `llms.txt` für KI-Crawler (GEO)
- [x] 🟠 **Google Search Console** eingerichtet – Property + Sitemap ohne Fehler verarbeitet ✅ (Anleitung: [docs/search-console.md](docs/search-console.md))
- [x] 🟠 **Bing Webmaster Tools** eingerichtet ✅ (wichtig für ChatGPT-Suche / Copilot)
- [ ] 🟢 Fakturio ↔ Dimit gegenseitig verlinken (siehe `C:\DEV\fakturio\OFFEN.md`)

## Phase 6 – Performance & Technik

- [x] 🟠 Bilder optimieren: `profil1.png` 446 KB → `.webp` ~60 KB; Logos 110–230 KB PNG → SVG oder kleines webp
- [x] 🟠 Fonts `.ttf` (~1 MB) → `.woff2` (spart ca. 70 %) + `font-display: swap`
- [x] 🟠 Ungenutzte Dateien löschen: `profilbildschaten.png` (3 MB!), 11 ungenutzte Icons in `tehc-icon/` (alte Logos ✅ schon gelöscht)
- [x] 🟢 Aus dem Logo-Kit nur die Dateien behalten, die die Seite wirklich nutzt (Rest bleibt in deinem Original-Kit-Ordner)
- [x] 🟢 Ordner `tehc-icon` → `tech-icons` umbenennen (Tippfehler)
- [x] 🟠 Build-Warnungen: `hero.scss` (6,4 KB) und `navbar.scss` (5,5 KB) über 4 KB Budget → aufräumen oder Budget anheben
- [ ] 🟠 `NgOptimizedImage` (`ngSrc`) für Bilder mit `width`/`height` (kein Layout-Springen)
- [ ] 🟢 Service-Icons: statt `innerHTML` + `bypassSecurityTrustHtml` echte SVG-Templates/Komponente

- [x] 🔴 LCP: Hero-Text wartete auf JavaScript + 0,9 s Verzögerung → reine CSS-Animation (LCP 2,6 s → 0,3 s)
- [ ] 🟢 Lighthouse / PageSpeed Insights auf der Live-Seite laufen lassen (https://pagespeed.web.dev)

## Phase 7 – Barrierefreiheit & UX

- [x] 🟠 `prefers-reduced-motion` respektieren (aktuell nirgends) – Animationen, Orbs und Cursor abschalten
- [x] 🟠 Custom Cursor nur bei echter Maus (`(pointer: fine)`) statt nur Breite ≤ 768 px; Mousemove per `requestAnimationFrame`
- [x] 🟠 Mobile-Menü: Fokus im Menü halten (Focus-Trap), Fokus nach Schließen zurück auf Burger
- [ ] 🟢 Scroll-Listener in Navbar drosseln / passive
- [x] 🟢 Kontrast der Grau-Texte geprüft (axe-core) – Footer-Grau angehoben
- [x] 🟢 „Zum Inhalt springen"-Link, Footer-Überschriften h4 → h2, Tippflächen ≥ 24 px, Formular mit `aria-invalid` + verknüpften Fehlermeldungen
- [x] ✅ axe-core (WCAG 2.2 AA): **0 Verstöße** auf Startseite, Fakturio, Impressum – Desktop, Handy, Menü offen
- [ ] 🟢 Cookie-Banner nur nötig, wenn Analytics/externe Dienste kommen (aktuell nicht nötig 👍)

## Phase 8 – Qualität, Doku, Deployment

- [ ] 🟠 Test-Setup: `app.spec.ts` ist angepasst, aber **Vitest startet nicht** („failed to find the runner“) – auch mit dem alten Code → Vitest-/Angular-Konfiguration prüfen + paar einfache Tests (LanguageService, Kontaktformular-Validierung)
- [x] 🟠 `README.md` ist noch Angular-Standard → kurz beschreiben: Projekt, Start, Build, Deployment
- [x] 🟠 Deployment: Skyhosting → `npm run build` → Inhalt von `dist/dimit-at/browser/` per cPanel-Dateimanager nach `/dimit.at` hochladen (Anleitung in README)
- [x] 🟠 `.htaccess` in `public/` (SPA-Fallback, HTTPS- + www-Redirect, Caching, gzip)
- [ ] 🟠 Lighthouse-Check (Ziel: alles ≥ 90) vor Go-Live
- [ ] 🟢 Datenschutzfreundliche Statistik (z. B. Plausible / Umami) – nice to have
