import { Injectable, PLATFORM_ID, computed, effect, inject, signal } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { Lang, Translations } from '../i18n/types';
import { DE } from '../i18n/de';
import { EN } from '../i18n/en';
import { SR } from '../i18n/sr';

export type { Lang, Translations };

/** Alle Texte liegen in src/app/i18n/<sprache>.ts */
const T: Record<Lang, Translations> = { de: DE, en: EN, sr: SR };

/** Reihenfolge = Reihenfolge im Sprach-Umschalter */
export const LANGUAGES: { code: Lang; label: string; name: string; html: string; og: string }[] = [
  { code: 'de', label: 'DE', name: 'Deutsch', html: 'de',      og: 'de_AT' },
  { code: 'en', label: 'EN', name: 'English', html: 'en',      og: 'en_US' },
  { code: 'sr', label: 'SR', name: 'Srpski',  html: 'sr-Latn', og: 'sr_RS' },
];

const STORAGE_KEY = 'dimit.lang';

/**
 * Die Sprache steckt in der URL: /  (DE)  ·  /en/…  ·  /sr/…
 * Dadurch hat jede Sprache eigene, von Google indexierbare Seiten.
 */
@Injectable({ providedIn: 'root' })
export class LanguageService {
  private router    = inject(Router);
  private doc       = inject(DOCUMENT);
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private _lang = signal<Lang>('de');
  private firstNavigation = true;

  readonly lang = this._lang.asReadonly();
  readonly t    = computed<Translations>(() => T[this._lang()]);

  constructor() {
    // <html lang="…"> mitwechseln (Screenreader + Google; landet auch im vorgerenderten HTML)
    effect(() => {
      const l = LANGUAGES.find(x => x.code === this._lang());
      this.doc.documentElement.lang = l?.html ?? 'de';
    });

    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe(() => {
        let route: ActivatedRouteSnapshot = this.router.routerState.snapshot.root;
        while (route.firstChild) route = route.firstChild;
        this._lang.set((route.data['lang'] as Lang) ?? 'de');

        if (this.firstNavigation) {
          this.firstNavigation = false;
          this.redirectToPreferredLanguage();
        }
      });
  }

  /** Pfad ohne Sprach-Präfix, z. B. '/en/produkte/fakturio' → '/produkte/fakturio' */
  static stripPrefix(path: string): string {
    const clean = path.split(/[?#]/)[0];
    const m = clean.match(/^\/(en|sr)(\/.*)?$/);
    return m ? (m[2] || '/') : (clean || '/');
  }

  /** Link in der aktuellen (oder angegebenen) Sprache: link('/produkte/fakturio') → '/en/produkte/fakturio' */
  link(path: string, lang: Lang = this._lang()): string {
    const p = path.startsWith('/') ? path : '/' + path;
    if (lang === 'de') return p;
    return p === '/' ? `/${lang}` : `/${lang}${p}`;
  }

  /** Sprache wechseln = dieselbe Seite in der anderen Sprache öffnen */
  set(lang: Lang): void {
    this.savePreference(lang);
    if (lang === this._lang()) return;

    const target = this.link(LanguageService.stripPrefix(this.router.url), lang);
    const y = this.isBrowser ? window.scrollY : 0;
    this.router.navigateByUrl(target).then(() => {
      // an derselben Stelle weiterlesen statt nach oben zu springen
      if (this.isBrowser) setTimeout(() => window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior }));
    });
  }

  private savePreference(lang: Lang): void {
    if (!this.isBrowser) return;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch { /* privater Modus o. ä. */ }
  }

  /**
   * Nur beim allerersten Aufruf der deutschen Startseite (/):
   * gespeicherte Wahl oder Browsersprache EN/SR → zur passenden Startseite.
   * Direkte Links (z. B. /impressum, /en/…) bleiben unangetastet.
   */
  private redirectToPreferredLanguage(): void {
    if (!this.isBrowser || this.router.url.split(/[?#]/)[0] !== '/') return;

    const preferred = this.preferredLanguage();
    if (preferred !== 'de') {
      this.router.navigateByUrl(this.link('/', preferred), { replaceUrl: true });
    }
  }

  private preferredLanguage(): Lang {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'de' || saved === 'en' || saved === 'sr') return saved;
    } catch { /* kein Zugriff */ }

    if (/bot|crawl|spider|slurp|lighthouse/i.test(navigator.userAgent)) return 'de';

    for (const raw of navigator.languages ?? [navigator.language]) {
      const code = raw.toLowerCase().split('-')[0];
      if (code === 'de') return 'de';
      // Serbisch + Nachbarsprachen (Kroatisch, Bosnisch, Montenegrinisch) verstehen Latinica
      if (['sr', 'hr', 'bs', 'sh', 'cnr'].includes(code)) return 'sr';
      if (code === 'en') return 'en';
    }
    return 'en'; // andere Sprachen → Englisch ist am verständlichsten
  }
}
