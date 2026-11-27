import { Component, inject } from '@angular/core';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';
import { LanguageService } from '../../services/language.service';

export interface TechItem {
  name: string;
  icon?: string; // Pfad zur SVG-Datei; fehlt = Text-Chip
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [ScrollAnimateDirective],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class AboutComponent {
  lang = inject(LanguageService);

  // SVGs aus assets/tech-icons/ wo vorhanden, sonst nur Text-Chip
  readonly tech: TechItem[] = [
    { name: 'HTML',            icon: 'assets/tech-icons/html.svg'                 },
    { name: 'CSS',             icon: 'assets/tech-icons/css.svg'                  },
    { name: 'JavaScript',      icon: 'assets/tech-icons/js.svg'                   },
    { name: 'TypeScript',      icon: 'assets/tech-icons/ts.svg'                   },
    { name: 'Angular',         icon: 'assets/tech-icons/angular.svg'              },
    { name: 'Firebase',        icon: 'assets/tech-icons/fb.svg'                   },
    { name: 'Supabase',        icon: 'assets/tech-icons/supabase-logo-icon.svg'   },
    { name: 'Material Design', icon: 'assets/tech-icons/md.svg'                   },
    { name: 'REST API',        icon: 'assets/tech-icons/api.svg'                  },
    { name: 'Git',             icon: 'assets/tech-icons/git.svg'                  },
    { name: 'Python'                                                              },
    { name: 'Django'                                                              },
    { name: 'DRF'                                                                 },
    { name: 'N8N'                                                                 },
    { name: 'Linux'                                                               },
    { name: 'C#'                                                                  },
    { name: 'Android'                                                             },
  ];
}
