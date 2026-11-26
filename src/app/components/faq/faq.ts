import { Component, Input, inject } from '@angular/core';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';
import { LanguageService } from '../../services/language.service';

/**
 * Aufklappbare FAQ-Liste (natives <details>, funktioniert auch ohne JavaScript
 * und Suchmaschinen/KI lesen den Text direkt).
 *
 * Nutzung: <app-faq prefix="faq" [count]="6" />  → Texte faq.q1/faq.a1 …
 */
@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [ScrollAnimateDirective],
  styleUrl: './faq.scss',
  template: `
    <div class="faq-list">
      @for (n of numbers; track n) {
        <details class="faq-item" scrollAnimate="up" [saDelay]="n * 50" [open]="n === 1">
          <summary>
            <span>{{ lang.t()[prefix + '.q' + n] }}</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                 stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
          </summary>
          <p>{{ lang.t()[prefix + '.a' + n] }}</p>
        </details>
      }
    </div>
  `,
})
export class FaqComponent {
  lang = inject(LanguageService);

  @Input() prefix = 'faq';
  @Input() set count(c: number) { this.numbers = Array.from({ length: c }, (_, i) => i + 1); }

  numbers: number[] = [];
}
