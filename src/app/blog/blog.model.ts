/**
 * Blog-Artikel (nur Deutsch).
 *
 * Aufteilung (damit Artikeltexte nicht auf jeder Seite mitgeladen werden):
 *  - src/app/blog/posts.ts           → Liste mit Titel, Beschreibung, Datum … (klein)
 *  - src/app/blog/posts/<slug>.ts    → der eigentliche Inhalt (wird erst beim Öffnen geladen)
 *
 * Neuen Artikel anlegen:
 *  1. Inhalt: src/app/blog/posts/<slug>.ts (Vorlage: bestehenden Artikel kopieren)
 *  2. Eintrag in src/app/blog/posts.ts (BLOG_POSTS) inkl. `load`
 *  3. public/sitemap.xml + public/llms.txt ergänzen
 *  (Routen, Vorrendern, SEO und strukturierte Daten passieren automatisch.)
 *
 * `html` darf einfache Tags enthalten: p, h3, ul/ol/li, strong, em, a, table.
 */
export interface BlogSection {
  /** Anker für das Inhaltsverzeichnis, z. B. 'kosten' → /blog/…#kosten */
  id: string;
  heading: string;
  html: string;
}

/** Der Inhalt eines Artikels */
export interface BlogContent {
  /** „Kurz gesagt"-Kasten oben – die wichtigsten Antworten in 3–5 Punkten */
  tldr: string[];
  sections: BlogSection[];
  faq: { q: string; a: string }[];
}

/** Eckdaten eines Artikels (für Übersicht, SEO, Sitemap) */
export interface BlogPost {
  slug: string;
  title: string;
  /** <title> für Google (max. ~60 Zeichen, „| Dimit" wird angehängt) */
  seoTitle: string;
  /** Meta-Description + Teaser (max. ~155 Zeichen) */
  description: string;
  /** Veröffentlicht + zuletzt inhaltlich geprüft (ISO-Datum) */
  published: string;
  updated: string;
  readingMinutes: number;
  category: string;
  /** Aufruf am Ende */
  cta: 'website' | 'fakturio';
  /** lädt den Inhalt erst bei Bedarf */
  load: () => Promise<BlogContent>;
}
