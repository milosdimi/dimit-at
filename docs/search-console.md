# Google Search Console & Bing einrichten – dimit.at

Dauer: ca. 15 Minuten. Danach weiß Google sicher von allen Seiten (DE/EN/SR, Fakturio, Blog)
und du siehst, wofür dimit.at gefunden wird.

---

## 1. Google Search Console – Domain hinzufügen

1. Öffne **https://search.google.com/search-console** und melde dich mit deinem Google-Konto an
   (am besten dasselbe wie für dein Google-Unternehmensprofil, falls vorhanden).
2. „Property hinzufügen“ → links **„Domain“** wählen (nicht „URL-Präfix“).
3. Eingeben: `dimit.at` (ohne https, ohne www) → **Weiter**.
4. Google zeigt einen **TXT-Eintrag** an, z. B. `google-site-verification=abc123…` → **kopieren**.
   Das Fenster offen lassen!

> Warum „Domain“? Dann zählen `https://`, `http://` und `www.` automatisch mit – eine Bestätigung für alles.

## 2. TXT-Eintrag bei SkyHosting setzen (cPanel)

1. cPanel öffnen → Bereich **„Domains“** → **„Zone Editor“**.
2. Bei `dimit.at` auf **„Verwalten“** (Manage).
3. **„+ Datensatz hinzufügen“** → Typ **TXT**:
   - **Name:** `dimit.at.` (oder leer / `@` – je nachdem, was cPanel vorschlägt)
   - **TTL:** Standard lassen
   - **Datensatz / Record:** den kopierten Text `google-site-verification=…` einfügen
4. Speichern.

> Falls der Zone Editor bei dir nicht verfügbar ist (DNS liegt woanders): kurz Bescheid geben,
> dann machen wir die Alternative mit einer HTML-Datei.

## 3. Bestätigen

1. Zurück in der Search Console → **„Bestätigen“**.
2. Klappt es nicht sofort: 10–30 Minuten warten (DNS braucht etwas) und nochmal klicken.

## 4. Sitemap einreichen

1. Links im Menü **„Sitemaps“**.
2. Eingeben: `https://dimit.at/sitemap.xml` → **Senden**.
3. Status sollte nach kurzer Zeit **„Erfolgreich“** sein (11 Adressen gefunden).

## 5. Wichtige Seiten zur Indexierung anmelden (optional, beschleunigt)

Oben in der Suchleiste „URL prüfen“ jeweils eingeben und **„Indexierung beantragen“** klicken:

- `https://dimit.at/`
- `https://dimit.at/produkte/fakturio`
- `https://dimit.at/blog/website-erstellen-lassen-kufstein`
- `https://dimit.at/blog/e-rechnung-kleinunternehmer-oesterreich`
- `https://dimit.at/sr`
- `https://dimit.at/en`

Pro Tag geht nur eine begrenzte Anzahl – der Rest kommt über die Sitemap von selbst.

## 6. Bing Webmaster Tools (auch für ChatGPT & Copilot wichtig)

1. Öffne **https://www.bing.com/webmasters** → mit Microsoft- oder Google-Konto anmelden.
2. **„Aus Google Search Console importieren“** wählen → Google-Konto erlauben → `dimit.at` auswählen.
   Fertig – Bestätigung und Sitemap werden übernommen.

> Bing liefert die Suchergebnisse für ChatGPT-Suche und Microsoft Copilot – für GEO also wichtig.

---

## Was du danach siehst (nach ein paar Tagen)

- **Leistung:** Bei welchen Suchbegriffen dimit.at angezeigt und angeklickt wird.
- **Seiten:** Welche Seiten im Google-Index sind. Hinweis: Die EN/SR-Kopien von Impressum,
  Datenschutz und Blog stehen absichtlich unter „Ausgeschlossen durch noindex“ – das ist richtig so.
- **Verbesserungen:** Prüfung der strukturierten Daten (FAQ, Breadcrumbs) und der Seitengeschwindigkeit.

## Später

- **Google-Unternehmensprofil** (https://business.google.com) für „Dimit“ in Kufstein anlegen bzw. prüfen
  und dort `https://dimit.at` als Website eintragen – wichtig für Google Maps und lokale Suche.
- Einmal im Monat in die Search Console schauen: neue Fehler? Wofür wirst du gefunden?
  → daraus ergeben sich gute Themen für neue Blog-Artikel.
