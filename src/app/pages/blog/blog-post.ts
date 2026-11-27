import { Component, DestroyRef, computed, effect, inject, resource } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { LanguageService } from '../../services/language.service';
import { ContactRequestService } from '../../services/contact-request.service';
import { BlogCardComponent, formatDate } from '../../blog/blog-card';
import { BLOG_POSTS, findPost } from '../../blog/posts';
import { BlogContent, BlogPost } from '../../blog/blog.model';

const BASE_URL = 'https://dimit.at';

/** /blog/:slug – ein Artikel */
@Component({
  selector: 'app-blog-post-page',
  standalone: true,
  imports: [RouterLink, BlogCardComponent],
  styleUrl: './blog.scss',
  templateUrl: './blog-post.html',
})
export class BlogPostPage {
  lang    = inject(LanguageService);
  contact = inject(ContactRequestService);
  private doc = inject(DOCUMENT);

  private slug = toSignal(inject(ActivatedRoute).paramMap.pipe(map(p => p.get('slug'))));

  readonly post   = computed(() => findPost(this.slug()));
  /** Artikeltext wird erst hier nachgeladen (das Vorrendern wartet darauf) */
  readonly content = resource({
    params: () => this.post(),
    loader: ({ params }) => params.load(),
  });
  readonly others = computed(() => BLOG_POSTS.filter(p => p.slug !== this.slug()).slice(0, 2));
  readonly url    = computed(() => this.lang.link('/blog/' + (this.slug() ?? '')));

  readonly date = formatDate;

  constructor() {
    // Strukturierte Daten (JSON-LD) – landen beim Vorrendern direkt im HTML
    effect(() => this.writeJsonLd(this.post(), this.content.value()));
    inject(DestroyRef).onDestroy(() => this.removeJsonLd());
  }

  /** auch das vorgerenderte Script entfernen, sonst steht es nach dem Laden doppelt drin */
  private removeJsonLd(): void {
    this.doc.head.querySelectorAll('script[data-blog-ld]').forEach(el => el.remove());
  }

  private writeJsonLd(post: BlogPost | undefined, content: BlogContent | undefined): void {
    this.removeJsonLd();
    if (!post || !content) return;

    const url = `${BASE_URL}/blog/${post.slug}`;
    const data = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.description,
          datePublished: post.published,
          dateModified: post.updated,
          inLanguage: 'de-AT',
          mainEntityOfPage: url,
          url,
          image: `${BASE_URL}/og-image.png`,
          author: { '@id': `${BASE_URL}/#person` },
          publisher: { '@id': `${BASE_URL}/#business` },
        },
        {
          '@type': 'FAQPage',
          mainEntity: content.faq.map(f => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Dimit', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE_URL}/blog` },
            { '@type': 'ListItem', position: 3, name: post.title, item: url },
          ],
        },
      ],
    };

    const script = this.doc.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-blog-ld', '');
    script.textContent = JSON.stringify(data);
    this.doc.head.appendChild(script);

  }
}
