import { Component, inject } from '@angular/core';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';
import { LanguageService } from '../../services/language.service';

/** „So arbeite ich" – 5 Schritte (Texte: process.<n>.title|text) */
@Component({
  selector: 'app-process',
  standalone: true,
  imports: [ScrollAnimateDirective],
  styleUrl: './process.scss',
  template: `
    <section class="section process-section" id="process">
      <div class="container">
        <header class="section-header" scrollAnimate="up">
          <span class="tag">{{ lang.t()['process.tag'] }}</span>
          <h2>{{ lang.t()['process.title'] }}</h2>
          <p>{{ lang.t()['process.subtitle'] }}</p>
        </header>

        <ol class="steps">
          @for (n of steps; track n) {
            <li class="step" scrollAnimate="up" [saDelay]="n * 100">
              <span class="step-num">{{ n }}</span>
              <h3>{{ lang.t()['process.' + n + '.title'] }}</h3>
              <p>{{ lang.t()['process.' + n + '.text'] }}</p>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
})
export class ProcessComponent {
  lang = inject(LanguageService);
  readonly steps = [1, 2, 3, 4, 5];
}
