import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-not-found-page',
  standalone: true,
  imports: [RouterLink],
  styleUrl: '../legal/legal.scss',
  template: `
    <section class="legal">
      <div class="container legal-inner">
        <span class="tag">404</span>
        <h1>{{ lang.t()['notfound.title'] }}</h1>
        <p class="intro">{{ lang.t()['notfound.text'] }}</p>
        <a [routerLink]="lang.link('/')" class="back">← {{ lang.t()['legal.back'] }}</a>
      </div>
    </section>
  `,
})
export class NotFoundPage {
  lang = inject(LanguageService);
}
