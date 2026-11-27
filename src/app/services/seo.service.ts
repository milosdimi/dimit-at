import { Injectable, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { LANGUAGES, LanguageService } from './language.service';
import { findPost } from '../blog/posts';

const BASE_URL = 'https://dimit.at';

/**
 * Setzt bei jedem Seitenwechsel (auch beim Vorrendern!):
 *  - <title> + description in der Sprache der Seite (seo.<key>.title|desc)
 *  - canonical + hreflang-Verweise auf die anderen Sprachversionen
 *  - Open-Graph-Tags (og:title, og:description, og:url, og:locale)
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private router = inject(Router);
  private meta   = inject(Meta);
  private title  = inject(Title);
  private doc    = inject(DOCUMENT);
  private lang   = inject(LanguageService);

  init(): void {
    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe(() => this.update());
  }

  private update(): void {
    let route: ActivatedRouteSnapshot = this.router.routerState.snapshot.root;
    while (route.firstChild) route = route.firstChild;

    const t       = this.lang.t();
    const key     = route.data['seo'] as string | undefined;
    // nur auf Deutsch vorhanden (Rechtstexte, Blog)
    const legal   = !!route.data['legal'] || !!route.data['germanOnly'];
    const noindex = !!route.data['noindex'];
    const current = this.lang.lang();
    const path    = LanguageService.stripPrefix(this.router.url);   // Pfad ohne /en, /sr

    let title = key ? t[`seo.${key}.title`] : undefined;
    let desc  = key ? t[`seo.${key}.desc`]  : undefined;

    // Blog-Artikel: Titel + Beschreibung kommen aus dem Artikel selbst
    if (key === 'post') {
      const post = findPost(route.paramMap.get('slug'));
      title = post ? `${post.seoTitle} | Dimit` : t['seo.notfound.title'];
      desc  = post?.description ?? t['seo.notfound.desc'];
    }
    const url   = (lang: string) => BASE_URL + this.lang.link(path, lang as never);

    if (title) {
      this.title.setTitle(title);
      this.meta.updateTag({ property: 'og:title', content: title });
    }
    if (desc) {
      this.meta.updateTag({ name: 'description', content: desc });
      this.meta.updateTag({ property: 'og:description', content: desc });
    }

    // Rechtstexte gibt es nur auf Deutsch → EN/SR-Kopien nicht indexieren, canonical auf DE
    const hideCopy = noindex || (legal && current !== 'de');
    this.meta.updateTag({ name: 'robots', content: hideCopy ? 'noindex, follow' : 'index, follow' });

    const canonical = legal ? url('de') : url(current);
    this.setLink('canonical', canonical);
    this.meta.updateTag({ property: 'og:url', content: canonical });
    this.meta.updateTag({ property: 'og:locale', content: LANGUAGES.find(l => l.code === current)?.og ?? 'de_AT' });

    // hreflang: welche Sprachversionen es von dieser Seite gibt
    this.doc.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach(el => el.remove());
    if (!noindex && !legal) {
      for (const l of LANGUAGES) this.addAlternate(l.html, url(l.code));
      this.addAlternate('x-default', url('de'));
    }
  }

  private setLink(rel: string, href: string): void {
    let el = this.doc.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
    if (!el) {
      el = this.doc.createElement('link');
      el.setAttribute('rel', rel);
      this.doc.head.appendChild(el);
    }
    el.setAttribute('href', href);
  }

  private addAlternate(hreflang: string, href: string): void {
    const el = this.doc.createElement('link');
    el.setAttribute('rel', 'alternate');
    el.setAttribute('hreflang', hreflang);
    el.setAttribute('href', href);
    this.doc.head.appendChild(el);
  }
}
