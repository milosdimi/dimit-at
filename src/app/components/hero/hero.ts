import { Component, DestroyRef, afterNextRender, effect, inject, signal, untracked } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { ScrollService } from '../../services/scroll.service';

interface TermLine {
  type: 'cmd' | 'ok';
  key: string;
}

/** Zeichen, durch die die Buchstaben beim „Entschlüsseln" flackern */
const GLYPHS = '01ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#$%&@<>/=+*';
const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

/**
 * Hero
 *  - DIMIT: Matrix-Effekt – Buchstaben flackern und rasten nacheinander ein
 *  - Terminal: Befehle werden Zeichen für Zeichen getippt
 * Alle Animationen starten erst im Browser (afterNextRender) – das vorgerenderte HTML
 * zeigt DIMIT fertig an (gut für Google & ohne JavaScript).
 */
@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class HeroComponent {
  lang   = inject(LanguageService);
  scroll = inject(ScrollService);

  readonly letters = ['D', 'I', 'M', 'I', 'T'];
  readonly slogan  = ['D', 'O', 'E', 'S', ' ', 'I', 'T'];

  // Zeilen im Terminal (Texte in i18n/<sprache>.ts)
  readonly termLines: TermLine[] = [
    { type: 'cmd', key: 'hero.term.1' },
    { type: 'ok',  key: 'hero.term.2' },
    { type: 'cmd', key: 'hero.term.3' },
    { type: 'ok',  key: 'hero.term.4' },
  ];

  // ── DIMIT-Matrix ──────────────────────────────────────────────
  /** pro Buchstabe: angezeigtes Zeichen + ob er schon eingerastet ist */
  readonly glyphs   = signal<string[]>([...this.letters]);
  readonly resolved = signal<boolean[]>(this.letters.map(() => true));
  private scrambleTimer?: ReturnType<typeof setInterval>;
  private scrambling = false;

  // ── Terminal ──────────────────────────────────────────────────
  readonly typed      = signal<string[]>(this.termLines.map(() => ''));
  readonly shownLines = signal(0);       // wie viele Zeilen schon sichtbar sind
  readonly typingLine = signal(-1);      // Zeile, in der gerade getippt wird
  readonly finished   = signal(false);   // letzte Zeile mit blinkendem Cursor
  private typeTimers: ReturnType<typeof setTimeout>[] = [];

  private reducedMotion = false;

  constructor() {
    afterNextRender(() => {
      this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.scramble(250);
      this.startTyping(1500);
    });

    // Sprache gewechselt → im Terminal neu tippen (erster Lauf wird übersprungen)
    let first = true;
    effect(() => {
      this.lang.lang();
      if (first) { first = false; return; }
      untracked(() => this.startTyping(300));
    });

    inject(DestroyRef).onDestroy(() => {
      clearInterval(this.scrambleTimer);
      this.typeTimers.forEach(clearTimeout);
    });
  }

  /** Maus über DIMIT → nochmal entschlüsseln */
  replay(): void {
    if (!this.scrambling) this.scramble(0);
  }

  // ── Matrix-Effekt ─────────────────────────────────────────────
  private scramble(delay: number): void {
    if (this.reducedMotion) return;
    this.scrambling = true;
    clearInterval(this.scrambleTimer);

    const start = performance.now() + delay;
    // Buchstabe i rastet nach 450 ms + i × 230 ms ein
    const lockAt = this.letters.map((_, i) => 450 + i * 230);

    this.resolved.set(this.letters.map(() => false));
    this.glyphs.set(this.letters.map(() => randomGlyph()));

    this.scrambleTimer = setInterval(() => {
      const t = performance.now() - start;
      if (t < 0) return;
      const done = lockAt.map(ms => t >= ms);
      this.resolved.set(done);
      this.glyphs.set(this.letters.map((l, i) => (done[i] ? l : randomGlyph())));

      if (done.every(Boolean)) {
        clearInterval(this.scrambleTimer);
        this.scrambling = false;
      }
    }, 55);
  }

  // ── Tipp-Effekt ───────────────────────────────────────────────
  private startTyping(delay: number): void {
    this.typeTimers.forEach(clearTimeout);
    this.typeTimers = [];

    const texts = this.termLines.map(l => this.lang.t()[l.key] ?? '');

    if (this.reducedMotion) {
      this.typed.set(texts);
      this.shownLines.set(texts.length);
      this.typingLine.set(-1);
      this.finished.set(true);
      return;
    }

    this.typed.set(texts.map(() => ''));
    this.shownLines.set(0);
    this.typingLine.set(-1);
    this.finished.set(false);

    let t = delay;
    const at = (ms: number, fn: () => void) => this.typeTimers.push(setTimeout(fn, ms));

    this.termLines.forEach((line, i) => {
      const text = texts[i];

      if (line.type === 'cmd') {
        // neue Zeile mit Prompt, dann Zeichen für Zeichen tippen
        at(t, () => { this.shownLines.set(i + 1); this.typingLine.set(i); });
        t += 350;
        for (let c = 1; c <= text.length; c++) {
          t += 35 + Math.random() * 55;            // menschliches, leicht unregelmäßiges Tempo
          const part = text.slice(0, c);
          at(t, () => this.typed.update(arr => arr.map((v, k) => (k === i ? part : v))));
        }
        t += 380;                                  // kurz „Enter drücken"
        at(t, () => this.typingLine.set(-1));
      } else {
        // Ausgabe des Programms erscheint auf einmal
        t += 260;
        at(t, () => {
          this.typed.update(arr => arr.map((v, k) => (k === i ? text : v)));
          this.shownLines.set(i + 1);
        });
        t += 320;
      }
    });

    at(t + 200, () => this.finished.set(true));
  }
}
