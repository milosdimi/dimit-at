import { Routes } from '@angular/router';
import { HomePage } from './pages/home/home';

/**
 * title       → <title> der Seite
 * data.description → <meta name="description"> (siehe SeoService)
 * Neue Seite? Auch in public/sitemap.xml eintragen!
 */
export const routes: Routes = [
  {
    path: '',
    component: HomePage,
    title: 'Dimit – Fullstack Developer in Kufstein | Websites, Web-Apps & Software',
    data: {
      description: 'Dimit – Milos Dimitrijević, Fullstack Developer aus Kufstein (Tirol). Websites, Web-Apps, Software & Apps für Unternehmen und Privatpersonen – alles aus einer Hand. Entwickler der Rechnungssoftware Fakturio.',
    },
  },
  {
    path: 'produkte/fakturio',
    loadComponent: () => import('./pages/fakturio/fakturio').then(m => m.FakturioPage),
    title: 'Fakturio – Rechnungsprogramm für Österreich, Deutschland & Serbien | Dimit',
    data: {
      description: 'Fakturio: einfache Rechnungs-App für Selbstständige und kleine Firmen. Angebote, Rechnungen, Mahnungen, E-Rechnung & QR-Code. Basic gratis, Premium 120 € pro Jahr. Server in der EU.',
    },
  },
  { path: 'produkte', redirectTo: '', pathMatch: 'full' },
  {
    path: 'impressum',
    loadComponent: () => import('./pages/legal/impressum').then(m => m.ImpressumPage),
    title: 'Impressum | Dimit',
    data: { description: 'Impressum von Dimit – Miloš Dimitrijević, Feldgasse 70/2, 6330 Kufstein, Österreich.' },
  },
  {
    path: 'datenschutz',
    loadComponent: () => import('./pages/legal/datenschutz').then(m => m.DatenschutzPage),
    title: 'Datenschutzerklärung | Dimit',
    data: { description: 'Datenschutzerklärung von Dimit: welche Daten beim Besuch von dimit.at verarbeitet werden.' },
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found').then(m => m.NotFoundPage),
    title: 'Seite nicht gefunden | Dimit',
    data: { noindex: true },
  },
];
