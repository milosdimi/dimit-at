import { Component, inject, isDevMode } from '@angular/core';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';
import { LanguageService } from '../../services/language.service';
import { TESTIMONIALS, Testimonial } from '../../models/testimonial.model';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [ScrollAnimateDirective],
  styleUrl: './testimonials.scss',
  template: `
    @if (items.length || showPlaceholders) {
      <section class="section testimonials-section" id="testimonials">
        <div class="container">
          <header class="section-header" scrollAnimate="up">
            <span class="tag">{{ lang.t()['testimonials.tag'] }}</span>
            <h2>{{ lang.t()['testimonials.title'] }}</h2>
          </header>

          <div class="t-grid">
            @if (items.length) {
              @for (t of items; track t.name; let i = $index) {
                <figure class="t-card" scrollAnimate="up" [saDelay]="i * 100">
                  @if (t.stars) {
                    <div class="stars" [attr.aria-label]="t.stars + ' / 5'">{{ '★'.repeat(t.stars) }}</div>
                  }
                  <blockquote>„{{ t.quote[lang.lang()] ?? t.quote.de }}“</blockquote>
                  <figcaption>
                    <strong>{{ t.name }}</strong>
                    @if (t.company) {
                      @if (t.url) {
                        <a [href]="t.url" target="_blank" rel="noopener">{{ t.company }}</a>
                      } @else {
                        <span>{{ t.company }}</span>
                      }
                    }
                  </figcaption>
                </figure>
              }
            } @else {
              @for (n of [1, 2, 3]; track n) {
                <figure class="t-card t-card--placeholder">
                  <div class="stars">★★★★★</div>
                  <blockquote>{{ lang.t()['testimonials.placeholder'] }}</blockquote>
                  <figcaption><strong>Kunde {{ n }}</strong><span>Firma, Ort</span></figcaption>
                </figure>
              }
            }
          </div>
        </div>
      </section>
    }
  `,
})
export class TestimonialsComponent {
  lang = inject(LanguageService);
  readonly items: Testimonial[] = TESTIMONIALS;
  /** Platzhalter nur beim Entwickeln (npm start), nie im Production-Build */
  readonly showPlaceholders = isDevMode();
}
