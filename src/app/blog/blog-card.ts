import { Component, Input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../services/language.service';
import { BlogPost } from './blog.model';

/** Datum ISO → 27.11.2026 */
export const formatDate = (iso: string): string => {
  const [y, m, d] = iso.split('-');
  return `${+d}.${+m}.${y}`;
};

@Component({
  selector: 'app-blog-card',
  standalone: true,
  imports: [RouterLink],
  template: `
    <article class="blog-card">
      <div class="bc-meta">
        <span class="bc-cat">{{ post.category }}</span>
        <span>{{ date }} · {{ post.readingMinutes }} {{ lang.t()['blog.minutes'] }}</span>
      </div>
      <!-- Überschriften-Ebene je nach Seite (Übersicht: h2, sonst h3) -->
      @if (level === 2) {
        <h2 class="bc-title"><a [routerLink]="lang.link('/blog/' + post.slug)">{{ post.title }}</a></h2>
      } @else {
        <h3 class="bc-title"><a [routerLink]="lang.link('/blog/' + post.slug)">{{ post.title }}</a></h3>
      }
      <p class="bc-desc">{{ post.description }}</p>
      <span class="bc-more" aria-hidden="true">
        {{ lang.t()['blog.readMore'] }}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
             stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
      </span>
    </article>
  `,
  styles: [`
    :host { display: block; }
    .blog-card {
      position: relative;
      height: 100%;
      display: flex;
      flex-direction: column;
      padding: 28px;
      background: var(--glass-bg);
      border: 1px solid var(--glass-border);
      border-radius: var(--r-lg);
      transition: border-color var(--t-normal), transform var(--t-normal) var(--ease-spring);
    }
    .blog-card:hover { border-color: rgba(var(--accent-rgb), 0.35); transform: translateY(-4px); }
    .blog-card:hover .bc-more svg { transform: translateX(4px); }
    .bc-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; font-size: 0.78rem; color: var(--muted); margin-bottom: 14px; }
    .bc-cat {
      padding: 3px 10px; border-radius: var(--r-full);
      background: var(--accent-10); color: var(--accent);
      font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; font-size: 0.74rem;
    }
    .bc-title { font-size: 1.15rem; line-height: 1.35; margin-bottom: 10px; }
    /* ganze Karte klickbar, ohne verschachtelte Links */
    .bc-title a { color: var(--text); }
    .bc-title a::after { content: ''; position: absolute; inset: 0; border-radius: inherit; }
    .bc-title a:focus-visible { outline: none; }
    .blog-card:has(a:focus-visible) { outline: 2px solid var(--accent); outline-offset: 3px; }
    .bc-desc { flex: 1; font-size: 0.92rem; margin-bottom: 18px; }
    .bc-more { display: inline-flex; align-items: center; gap: 6px; font-size: 0.85rem; font-weight: 600; color: var(--accent); }
    .bc-more svg { transition: transform var(--t-fast) var(--ease-spring); }
  `],
})
export class BlogCardComponent {
  lang = inject(LanguageService);
  @Input({ required: true }) post!: BlogPost;
  @Input() level: 2 | 3 = 3;
  get date(): string { return formatDate(this.post.published); }
}
