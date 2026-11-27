import { Component, inject } from '@angular/core';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';
import { LanguageService } from '../../services/language.service';
import { TECH_STACK } from '../../models/tech.model';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [ScrollAnimateDirective],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class AboutComponent {
  lang = inject(LanguageService);

  // Icons + Farben: src/app/models/tech.model.ts
  readonly tech = TECH_STACK;
}
