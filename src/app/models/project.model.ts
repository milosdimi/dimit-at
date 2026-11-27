/**
 * Projekte im Portfolio (Reihenfolge = Anzeige).
 *
 * Neues Projekt:
 *  - Eintrag hier ergänzen
 *  - Beschreibung in i18n/de.ts, en.ts, sr.ts unter `proj.<id>.desc`
 *  - Screenshot 16:9 als WebP: src/assets/projects/<id>.webp (1280×720) + <id>-640.webp (640×360)
 *    z. B. ffmpeg -i bild.png -vf "scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720" -c:v libwebp -quality 80 <id>.webp
 *
 * `placeholder: true` zeigt eine „Projekt folgt"-Karte.
 */
export type ProjectCategory = 'client' | 'product' | 'own';

export interface Project {
  id: string;
  /** true = „Projekt folgt"-Karte */
  placeholder?: boolean;
  category?: ProjectCategory;
  name?: string;
  tech?: string[];
  year?: number;
  liveUrl?: string;
  githubUrl?: string;   // optional – Kundenprojekte haben meist keins
  /** Akzentfarbe der Karte */
  color?: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'dabubble',
    category: 'own',
    name: 'DABubble',
    tech: ['Angular', 'TypeScript', 'Firebase', 'Node.js', 'Docker'],
    year: 2026,
    liveUrl: 'https://dabubble.dimit.cc/',
    githubUrl: 'https://github.com/milosdimi/DABubbleNew',
    color: '#797EF3',
  },
  {
    id: 'join',
    category: 'own',
    name: 'Join',
    tech: ['JavaScript', 'Firebase', 'n8n'],
    year: 2026,
    liveUrl: 'https://join.dimit.cc/',
    githubUrl: 'https://github.com/milosdimi/join-kanban',
    color: '#29ABE2',
  },
  {
    id: 'code-a-cuisine',
    category: 'own',
    name: 'Code-à-Cuisine',
    tech: ['Angular', 'Firebase', 'n8n', 'Claude AI'],
    year: 2026,
    liveUrl: 'https://cuisine.dimit.cc/',
    githubUrl: 'https://github.com/milosdimi/code-a-cuisine',
    color: '#34D399',
  },
  {
    id: 'pollapp',
    category: 'own',
    name: 'PollApp',
    tech: ['Angular', 'TypeScript', 'PocketBase', 'SCSS'],
    year: 2026,
    liveUrl: 'https://pollapp.dimit.cc/',
    githubUrl: 'https://github.com/milosdimi/angular-pollapp',
    color: '#F97316',
  },
  {
    id: 'carclean',
    category: 'client',
    name: 'CarClean',
    tech: ['HTML', 'CSS', 'JavaScript', 'SEO'],
    year: 2024,
    liveUrl: 'https://carclean.cc/',
    githubUrl: 'https://github.com/milosdimi/carclean',
    color: '#E2E8F0',
  },
  {
    id: 'el-pollo-loco',
    category: 'own',
    name: 'El Pollo Loco',
    tech: ['JavaScript', 'OOP', 'HTML5 Canvas', 'CSS'],
    year: 2025,
    liveUrl: 'https://pollo.dimit.cc/',
    githubUrl: 'https://github.com/milosdimi/el_pollo_final',
    color: '#FBBF24',
  },
];
