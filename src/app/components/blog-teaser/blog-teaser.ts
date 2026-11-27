import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';
import { LanguageService } from '../../services/language.service';
import { BlogCardComponent } from '../../blog/blog-card';
import { BLOG_POSTS } from '../../blog/posts';

/** Startseite: „Aus dem Blog" – die neuesten Artikel */
@Component({
  selector: 'app-blog-teaser',
  standalone: true,
  imports: [RouterLink, ScrollAnimateDirective, BlogCardComponent],
  template: `
    @if (posts.length) {
      <section class="section" id="blog">
        <div class="container">
          <header class="section-header" scrollAnimate="up">
            <span class="tag">Blog</span>
            <h2>{{ lang.t()['blog.teaser.title'] }}</h2>
            <p>{{ lang.t()['blog.teaser.subtitle'] }}</p>
          </header>

          <div class="teaser-grid">
            @for (p of posts; track p.slug; let i = $index) {
              <app-blog-card [post]="p" scrollAnimate="up" [saDelay]="i * 100" />
            }
          </div>

          <p class="teaser-all" scrollAnimate="up">
            <a class="btn-line" [routerLink]="lang.link('/blog')">{{ lang.t()['blog.all'] }}</a>
          </p>
        </div>
      </section>
    }
  `,
  styles: [`
    .teaser-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; }
    @media (max-width: 760px) { .teaser-grid { grid-template-columns: 1fr; } }
    .teaser-all { margin-top: 36px; text-align: center; }
  `],
})
export class BlogTeaserComponent {
  lang = inject(LanguageService);
  readonly posts = BLOG_POSTS.slice(0, 2);
}
