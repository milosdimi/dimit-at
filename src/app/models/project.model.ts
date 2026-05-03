export interface Project {
  id: string;
  nameKey: string;
  descKey: string;
  tech: string[];
  liveUrl: string;
  githubUrl: string;
  color: string;
  screenshot: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'join',
    nameKey: 'p1.name',
    descKey: 'p1.desc',
    tech: ['JavaScript', 'HTML', 'CSS'],
    liveUrl: 'https://join.dimit.cc/',
    githubUrl: 'https://github.com/milosdimi/join-kanban',
    color: '#78d7c3',
    screenshot: 'assets/projects/join-kanban.png',
  },
  {
    id: 'pollo',
    nameKey: 'p2.name',
    descKey: 'p2.desc',
    tech: ['JavaScript', 'HTML', 'CSS', 'OOP'],
    liveUrl: 'https://pollo.dimit.cc/',
    githubUrl: 'https://github.com/milosdimi/el_pollo_final',
    color: '#f6c94e',
    screenshot: 'assets/projects/el-pollo-loco-game.png',
  },
  {
    id: 'pollapp',
    nameKey: 'p3.name',
    descKey: 'p3.desc',
    tech: ['Angular', 'TypeScript', 'Firebase'],
    liveUrl: 'https://pollapp.dimit.cc/',
    githubUrl: 'https://github.com/milosdimi/angular-pollapp',
    color: '#78d7c3',
    screenshot: 'assets/projects/pollapp.png',
  },
];
