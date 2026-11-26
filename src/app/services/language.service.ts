import { Injectable, computed, effect, signal } from '@angular/core';
import { Lang, Translations } from '../i18n/types';
import { DE } from '../i18n/de';
import { EN } from '../i18n/en';
import { SR } from '../i18n/sr';

export type { Lang, Translations };

/** Alle Texte liegen in src/app/i18n/<sprache>.ts */
const T: Record<Lang, Translations> = { de: DE, en: EN, sr: SR };

/** Reihenfolge = Reihenfolge im Sprach-Umschalter */
export const LANGUAGES: { code: Lang; label: string; name: string; html: string }[] = [
  { code: 'de', label: 'DE', name: 'Deutsch', html: 'de'      },
  { code: 'en', label: 'EN', name: 'English', html: 'en'      },
  { code: 'sr', label: 'SR', name: 'Srpski',  html: 'sr-Latn' },
];

const STORAGE_KEY = 'dimit.lang';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private _lang = signal<Lang>(this.initialLang());

  readonly lang = this._lang.asReadonly();
  readonly t    = computed<Translations>(() => T[this._lang()]);

  constructor() {
    // <html lang="…"> mitwechseln (Screenreader + Google)
    effect(() => {
      const l = LANGUAGES.find(x => x.code === this._lang());
      document.documentElement.lang = l?.html ?? 'de';
    });
  }

  set(lang: Lang): void {
    this._lang.set(lang);
    try { localStorage.setItem(STORAGE_KEY, lang); } catch { /* privater Modus o. ä. – egal */ }
  }

  /**
   * 1. gespeicherte Wahl  2. Browsersprache  3. Deutsch.
   * Suchmaschinen-Bots bekommen immer Deutsch (Hauptsprache der Seite).
   */
  private initialLang(): Lang {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'de' || saved === 'en' || saved === 'sr') return saved;
    } catch { /* kein Zugriff auf localStorage */ }

    if (typeof navigator === 'undefined' || /bot|crawl|spider|slurp|lighthouse|headless/i.test(navigator.userAgent)) {
      return 'de';
    }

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
