import { Routes } from '@angular/router';
import { Lang } from './i18n/types';
import { HomePage } from './pages/home/home';

/**
 * Jede Seite gibt es in 3 Sprachen:
 *   Deutsch  → /           /produkte/fakturio  …
 *   Englisch → /en         /en/produkte/fakturio …
 *   Serbisch → /sr         /sr/produkte/fakturio …
 *
 * data.lang → Sprache der Seite (setzt LanguageService)
 * data.seo  → Schlüssel für Titel + Beschreibung (seo.<key>.title|desc in i18n/<sprache>.ts)
 * data.legal / data.germanOnly → Inhalt nur auf Deutsch: EN/SR-Version ist noindex + canonical auf DE
 *
 * Neue Seite? Hier eintragen + Texte + public/sitemap.xml
 */
const pages = (lang: Lang): Routes => [
  {
    path: '',
    pathMatch: 'full',
    component: HomePage,
    data: { lang, seo: 'home' },
  },
  {
    path: 'produkte/fakturio',
    loadComponent: () => import('./pages/fakturio/fakturio').then(m => m.FakturioPage),
    data: { lang, seo: 'fakturio' },
  },
  { path: 'produkte', redirectTo: lang === 'de' ? '/' : `/${lang}`, pathMatch: 'full' },
  {
    path: 'blog',
    loadComponent: () => import('./pages/blog/blog-list').then(m => m.BlogListPage),
    data: { lang, seo: 'blog', germanOnly: true },
  },
  {
    path: 'blog/:slug',
    loadComponent: () => import('./pages/blog/blog-post').then(m => m.BlogPostPage),
    data: { lang, seo: 'post', germanOnly: true },
  },
  {
    path: 'impressum',
    loadComponent: () => import('./pages/legal/impressum').then(m => m.ImpressumPage),
    data: { lang, seo: 'impressum', legal: true },
  },
  {
    path: 'datenschutz',
    loadComponent: () => import('./pages/legal/datenschutz').then(m => m.DatenschutzPage),
    data: { lang, seo: 'datenschutz', legal: true },
  },
];

const notFound = (lang: Lang) => ({
  path: '**',
  loadComponent: () => import('./pages/not-found/not-found').then(m => m.NotFoundPage),
  data: { lang, seo: 'notfound', noindex: true },
});

export const routes: Routes = [
  { path: 'en', children: [...pages('en'), notFound('en')] },
  { path: 'sr', children: [...pages('sr'), notFound('sr')] },
  ...pages('de'),
  notFound('de'),
];
