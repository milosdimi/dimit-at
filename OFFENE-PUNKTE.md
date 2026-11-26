# Offene Punkte – Entscheidungen & Infos von Milos

Stand: 26.11.2026
Diese Fragen muss **Milos** beantworten, bevor die passenden TODO-Punkte gebaut werden können.
Antwort einfach direkt unter die Frage schreiben ✍️

---

## ✅ Entschieden (Stand 26.11.2026)

| Thema | Entscheidung |
|---|---|
| Kontaktformular | **PHP-Mailer** auf Skyhosting → Empfänger `dm@dimit.at` |
| Domain | Neue Seite = **dimit.at**. dimit.cc bleibt dein Portfolio (wird nur verlinkt) |
| E-Mail auf der Seite | Nur **dm@dimit.at** |
| Projekte | Erstmal **6 Platzhalter-Karten**, Inhalte später |
| Produkte | **Fakturio** + „Lösungen“ (Websites für Firmen/Private, Software, Apps). Stream Mini Player + tvtable → **raus** |
| Über-mich-Zahlen | 5+ / 20+ / 15+ stimmen ✅ |
| Sprachen | **DE · EN · SR** |
| Preise | Keine Preise → **„Preis auf Anfrage“** / „Angebot anfordern“ |
| Leistungen | **IP Streaming raus**, neue Leistungen dazu (n8n, Backend/API, Wartung, KI) |
| Impressum | WKO Tirol, Mitglieds-Nr. 7485521, GISA 35918103, freies Gewerbe „Dienstleistungen in der automatischen Datenverarbeitung und Informationstechnik“, BH Kufstein, Adresse **Feldgasse 70/2** darf öffentlich sein |
| Logo | Neues Logo-Kit in `src/assets/logo/kit/` („DIMIT – DOES IT“) |
| Blog | **Ja** (für SEO + GEO), kommt nach den Hauptseiten |
| Statistik | Nice to have, später |
| Hosting | **Skyhosting**, Upload per cPanel Dateimanager nach `/dimit.at` |

> ℹ️ **Geburtsdatum kommt NICHT ins Impressum.** Das ist dort keine Pflicht. Die GISA-Zahl darf rein, muss aber nicht.
> ℹ️ Fachgruppe: Bei diesem Gewerbe ist es normalerweise **UBIT** (Unternehmensberatung, Buchhaltung und IT). Bitte kurz im WKO Firmen A–Z kontrollieren.

## ❓ Noch offen

Alle Punkte vom 26.11. sind beantwortet ✅ (Fakturio live, 120 €/Jahr oder 10 €/Monat netto · neue Farben · DOES IT bleibt · Hero mit Animation statt Foto · Kundenstimmen mit Platzhaltern).

Erledigt am 26.11.: ✅ `noreply@dimit.at` angelegt · ✅ Hosting = SkyHosting (Skyneting d.o.o., Niš, Serbien) in der Datenschutzerklärung · ✅ WKO-Fachgruppe UBIT bestätigt

Neu offen:
1. **AVV mit SkyHosting – fast erledigt** 🟢
   - ✅ SkyHosting hat geantwortet: Server + Mail liegen in der **EU** (Scaleway FR/NL), Schutzmaßnahmen (TLS, 2FA, Firewall, verschlüsselte Backups) beschrieben → Datenschutzerklärung angepasst
   - ⏳ Es fehlt nur noch der **unterschriebene AVV/DPA als Dokument**, inkl. SCC, weil die Firma selbst in Serbien sitzt und von dort auf die Server zugreift. Wenn er da ist: Satz in `datenschutz.ts` ergänzen (TODO-Kommentar)

---

## 🔴 Wichtig (blockiert Arbeit)

### 1. Kontaktformular – wie soll die Mail verschickt werden?
- **A)** PHP-Script auf deinem cPanel-Hosting (einfach, gratis, wie alte `send_mail` Lösung) -->
- **B)** EmailJS (kein Server nötig, Gratis-Limit 200 Mails/Monat, externer Dienst → Datenschutz erwähnen)
- **C)** Supabase Edge Function + Resend (wie bei Fakturio – Know-how ist schon da)

Empfehlung: **A** wenn die Seite auf cPanel läuft, sonst **C**.
> Antwort:    ja machen wir mit php mailer ist auch gratis besse wie formspre oder wie das heist, egal
    mail adresse dm@dimit.at

### 2. Welche Domain ist die Hauptdomain?
Projektordner heißt `dimit-at`, die alte Seite ist `dimit.cc`, E-Mails gibt es für beide.
- Wo soll die neue Seite laufen? `dimit.at`, `dimit.cc` oder beide (eine leitet weiter)?
- Was passiert mit der alten dimit.cc Seite?
> Antwort: So dimit.cc ist mein portfolio profil das bleib so, und diese meine webseite wird auf dimit.at 

### 3. Welche E-Mail soll überall stehen?
Aktuell: `dm@dimit.at` **und** `dm@dimit.cc` – im Mobile-Menü nur `.at`.
Empfehlung: **eine** Haupt-Adresse zeigen (wirkt klarer).
> Antwort: ja wir werden dm@dimit.at dimit.cc bleib nur für portfolio

### 4. Welche Kundenprojekte dürfen ins Portfolio?
Von der alten dimit.cc Seite: carclean.cc, ku-le.cc, mixa-krusevac.com, schwarzdecker.cc, game.dimit.cc, poke.dimit.cc

In `C:\DEV` liegen noch Ordner, die nach Kundenprojekten aussehen – bitte ankreuzen, was live ist und gezeigt werden darf:
- [ ] audorfer
- [ ] goldfeder
- [ ] humanost-naupare
- [ ] kufsteiner / kufsteiner-at
- [ ] dijamant
- [ ] knezholz
- [ ] pecenje
- [ ] danijela-dimit
- [ ] andere: …
> Antwort: lass bitte da noch offen ich muss kurz überlegen welche projekte wir in diese section hinzufügen werden, kanns gern zB 6 card leer lassen das wir später mit projekte befüllen


Pro Projekt brauche ich: **Live-URL, 1–2 Sätze was gemacht wurde, Jahr**, und ob der Kundenname genannt werden darf.
> Antwort: ja genau, wie gesagt, ich weis noch nicht was wir für projekte nehmem sollen

### 5. Welche Produkte willst du anbieten?
- **Fakturio** ✅ (fakturio.at) – Preis / Abo-Modell? Gibt es eine Demo oder Test-Zugang? Status: live oder noch in Entwicklung?
- Stream Mini Player – Produkt oder nur Projekt?
- Kundenverwaltung (`tvtable`) – Produkt oder nur intern?
- Weitere Ideen / geplante Produkte?
> Antwort: Da wir allefelle fakturio kommen, Stream Mini Player ,tvtable weg damit, das habe ich nicht mehr...(ilegal :D ), da kommen noch weseiten, für untenehmem/private personen, einfach einfach jede art von software solution, apk apps, kA was wir da noch rein packen werden

### 6. Stimmen die Zahlen bei „Über mich"?
Aktuell: **5+ Jahre Erfahrung · 20+ Projekte · 15+ Technologien**
> Antwort: ja das stimt 

---

## 🟠 Wichtig (für Inhalte)

### 7. Sprachen
DE + EN gibt es. Soll **Serbisch (sr)** dazu? (Fakturio hat es auch, du hast Kunden aus Serbien – z. B. mixa-krusevac)
> Antwort: ja DE EN SR

### 8. Preise auf der Website zeigen?
- Gar keine Preise („Angebot auf Anfrage")
- „ab € …" pro Leistung
- Feste Pakete (Starter / Business / Web-App)
> Antwort: prise anfragen oder so

### 9. Leistungen – was bleibt, was kommt dazu?
Aktuell 8: Webentwicklung, Web Apps, Android Apps, SEO, Social Media Setup, IP Streaming, IT Allgemein, Hosting & Domains

Vorschläge neu: n8n-Automatisierung, Backend/API (Python/Django), Wartung & Betreuung, KI-Integration
- Soll **IP Streaming** öffentlich bleiben? (kann je nach Formulierung rechtlich heikel wirken)
- Bietest du Android-Apps wirklich aktiv an?
> Antwort: ja genau Ip Streaming ist ilegal, da muss ich mir was einfallenlassen, aber wegdamit

### 10. Impressum-Daten
- Bei welcher **Fachgruppe der WKO** bist du Mitglied? (z. B. UBIT) 
- Genauer **Gewerbewortlaut** (z. B. „Dienstleistungen in der automatischen Datenverarbeitung und Informationstechnik")
- Soll die Wohnadresse (Feldgasse 70) öffentlich sichtbar bleiben? (im Impressum Pflicht, im Kontaktbereich optional)
> Antwort: ich habe alle inforationen von wko Zugeordnete Unternehmen Miloš Dimitrijević Mitglieds-Nr: 7485521 - Tirol --> GISA --> Behörde: Bezirkshauptmannschaft Kufstein
>GISA-Zahl: 35918103
>DATEN ZUR GEWERBEBERECHTIGUNG
>Entstehung: 23.04.2023
>GEWERBEBERECHTIGTE PERSON
>Zuname: Dimitrijević
>Vorname: Miloš
>geboren am: 02.02.1986
>GEWERBEWORTLAUT (Gewerbeart: freies Gewerbe)
>Dienstleistungen in der automatischen Datenverarbeitung und Informationstechnik
>STANDORT der GEWERBEBERECHTIGUNG
>Entstehung: 23.04.2023
>Gemeinde: Kufstein
>Anschrift: 6330 Kufstein, Feldgasse 70/2
> adresse darf öffentlich sein kein problem





### 11. Kundenstimmen
Hast du 2–3 Kunden, die ein kurzes Zitat geben würden (mit Namen/Firma)?
> Antwort: als bewertung meins oder so? ja ich habe schon ein parr kunde für webseite und so?

---

## 🟢 Später / Ideen

### 12. Design
- Logo: Navbar = grau, Footer = mint. Final so?
- Profilfoto ist doppelt (Hero + Über mich) – beides behalten oder im Hero etwas anderes (z. B. Code-/Produkt-Visual)?
> Antwort: Für logo, ich habe in zwischen mein logo geändert, ich werde dann in src/assets/logo alle meine logo reinpacken ich habe ein logo-kit ordner das wird alles drinen sein, ich habe bereits alle logo gelöscht und ein ordner kit hinzugefügt das schauen wir später welche logo wird am besten rein passen

### 13. Blog / News
Lust auf einen kleinen Blog (gut für SEO in Kufstein/Tirol)? Oder erstmal nicht?
> Antwort: ja warum nicht zu mindest wegen SEO und GEO 

### 14. Statistik
Willst du Besucherzahlen sehen? (Empfehlung: Plausible oder Umami – ohne Cookie-Banner)
> Antwort: naja ich bin mir da nicht sicher, muss nicht unbedingt sein/nice to have?

### 15. Hosting der neuen Seite
cPanel/Skyhosting wie Fakturio? Deployment per Git?
> Antwort: gena dimit.at wird bei skyhosting gehostet, deployen werde ich über cPanel in filemanager --> /dimit.at
