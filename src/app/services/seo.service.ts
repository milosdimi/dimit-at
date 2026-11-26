import { Injectable, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

const BASE_URL = 'https://dimit.at';

/**
 * Setzt bei jedem Seitenwechsel Description, Canonical und Open-Graph-Tags
 * aus den Routen-Daten (app.routes.ts → data.description).
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private router = inject(Router);
  private meta   = inject(Meta);
  private title  = inject(Title);
  private doc    = inject(DOCUMENT);

  init(): void {
    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe(() => this.update());
  }

  private update(): void {
    let route: ActivatedRouteSnapshot = this.router.routerState.snapshot.root;
    while (route.firstChild) route = route.firstChild;

    const description: string | undefined = route.data['description'];
    const noindex: boolean = !!route.data['noindex'];
    const path = this.router.url.split(/[?#]/)[0];
    const url  = BASE_URL + (path === '/' ? '/' : path);

    if (description) {
      this.meta.updateTag({ name: 'description', content: description });
      this.meta.updateTag({ property: 'og:description', content: description });
    }
    this.meta.updateTag({ property: 'og:title', content: this.title.getTitle() });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ name: 'robots', content: noindex ? 'noindex, follow' : 'index, follow' });

    let canonical = this.doc.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = this.doc.createElement('link');
      canonical.rel = 'canonical';
      this.doc.head.appendChild(canonical);
    }
    canonical.href = url;
  }
}
