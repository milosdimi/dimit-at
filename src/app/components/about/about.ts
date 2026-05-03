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

  // SVGs aus assets/tehc-icon/ wo vorhanden, sonst nur Text-Chip
  readonly tech: TechItem[] = [
    { name: 'HTML',            icon: 'assets/tehc-icon/html.svg'                 },
    { name: 'CSS',             icon: 'assets/tehc-icon/css.svg'                  },
    { name: 'JavaScript',      icon: 'assets/tehc-icon/js.svg'                   },
    { name: 'TypeScript',      icon: 'assets/tehc-icon/ts.svg'                   },
    { name: 'Angular',         icon: 'assets/tehc-icon/angular.svg'              },
    { name: 'Firebase',        icon: 'assets/tehc-icon/fb.svg'                   },
    { name: 'Supabase',        icon: 'assets/tehc-icon/supabase-logo-icon.svg'   },
    { name: 'Material Design', icon: 'assets/tehc-icon/md.svg'                   },
    { name: 'REST API',        icon: 'assets/tehc-icon/api.svg'                  },
    { name: 'Git',             icon: 'assets/tehc-icon/git.svg'                  },
    { name: 'Python'                                                              },
    { name: 'Django'                                                              },
    { name: 'DRF'                                                                 },
    { name: 'N8N'                                                                 },
    { name: 'Linux'                                                               },
    { name: 'C#'                                                                  },
    { name: 'Android'                                                             },
  ];
}
