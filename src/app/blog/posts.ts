import { BlogPost } from './blog.model';

/**
 * Alle Artikel – neueste zuerst (Sortierung nach `published`).
 * Nur Eckdaten hier; der Text liegt in posts/<slug>.ts und wird erst beim Öffnen geladen.
 */
const POSTS: BlogPost[] = [
  {
    slug: 'website-erstellen-lassen-kufstein',
    title: 'Website erstellen lassen in Kufstein & Tirol – Kosten, Ablauf und Tipps',
    seoTitle: 'Website erstellen lassen in Kufstein: Kosten & Ablauf',
    description:
      'Was kostet eine Website in Tirol, wie läuft die Erstellung ab und was ist in Österreich Pflicht? Ehrlicher Überblick von einem Webentwickler aus Kufstein.',
    published: '2026-11-27',
    updated: '2026-11-27',
    readingMinutes: 7,
    category: 'Websites',
    cta: 'website',
    load: () => import('./posts/website-erstellen-lassen-kufstein').then(m => m.CONTENT),
  },
  {
    slug: 'e-rechnung-kleinunternehmer-oesterreich',
    title: 'E-Rechnung für Kleinunternehmer in Österreich – was gilt jetzt, was kommt?',
    seoTitle: 'E-Rechnung für Kleinunternehmer in Österreich',
    description:
      'Muss ich als Kleinunternehmer in Österreich E-Rechnungen schreiben? Was heute gilt, was deutsche Kunden verlangen und was mit ViDA ab 2030 kommt.',
    published: '2026-11-27',
    updated: '2026-11-27',
    readingMinutes: 6,
    category: 'Rechnungen',
    cta: 'fakturio',
    load: () => import('./posts/e-rechnung-kleinunternehmer-oesterreich').then(m => m.CONTENT),
  },
];

export const BLOG_POSTS: BlogPost[] = [...POSTS].sort((a, b) => b.published.localeCompare(a.published));

export const findPost = (slug: string | null | undefined): BlogPost | undefined =>
  BLOG_POSTS.find(p => p.slug === slug);
