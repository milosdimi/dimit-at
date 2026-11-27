import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../services/language.service';
import { BlogCardComponent } from '../../blog/blog-card';
import { BLOG_POSTS } from '../../blog/posts';

/** /blog – Übersicht aller Artikel */
@Component({
  selector: 'app-blog-list-page',
  standalone: true,
  imports: [RouterLink, BlogCardComponent],
  styleUrl: './blog.scss',
  template: `
    <section class="blog-page">
      <div class="container">
        <nav class="crumbs" aria-label="Breadcrumb">
          <a [routerLink]="lang.link('/')">{{ lang.t()['blog.home'] }}</a>
          <span aria-hidden="true">›</span>
          <span aria-current="page">Blog</span>
        </nav>

        <header class="blog-head">
          <span class="tag">Blog</span>
          <h1>{{ lang.t()['blog.title'] }}</h1>
          <p>{{ lang.t()['blog.subtitle'] }}</p>
        </header>

        @if (lang.lang() !== 'de') {
          <p class="note">{{ lang.t()['blog.germanOnly'] }}</p>
        }

        <div class="blog-grid">
          @for (p of posts; track p.slug) {
            <app-blog-card [post]="p" [level]="2" />
          }
        </div>
      </div>
    </section>
  `,
})
export class BlogListPage {
  lang = inject(LanguageService);
  readonly posts = BLOG_POSTS;
}
