/**
 * Projekte im Portfolio.
 *
 * Neues Projekt eintragen = einen Platzhalter ersetzen, z. B.:
 *
 *   {
 *     id: 'carclean',
 *     category: 'client',
 *     name: 'CarClean',                       // Eigenname, wird nicht übersetzt
 *     descKey: 'proj.carclean.desc',          // Text in i18n/de.ts + en.ts
 *     tech: ['Angular', 'SCSS', 'SEO'],
 *     year: 2025,
 *     liveUrl: 'https://carclean.cc/',
 *     screenshot: 'assets/projects/carclean.webp',  // 16:9, z. B. 1280×720
 *     color: '#34D399',
 *   },
 */
export type ProjectCategory = 'client' | 'product' | 'own';

export interface Project {
  id: string;
  /** true = „Projekt folgt"-Karte */
  placeholder?: boolean;
  category?: ProjectCategory;
  name?: string;
  descKey?: string;
  tech?: string[];
  year?: number;
  liveUrl?: string;
  githubUrl?: string;   // optional – Kundenprojekte haben meist keins
  screenshot?: string;
  color?: string;
}

export const PROJECTS: Project[] = [
  { id: 'soon-1', placeholder: true },
  { id: 'soon-2', placeholder: true },
  { id: 'soon-3', placeholder: true },
  { id: 'soon-4', placeholder: true },
  { id: 'soon-5', placeholder: true },
  { id: 'soon-6', placeholder: true },
];
