import { Component, OnInit, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { LanguageService } from '../../services/language.service';
import { ScrollService } from '../../services/scroll.service';

interface TermLine {
  type: 'cmd' | 'ok';
  key: string;
}

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class HeroComponent implements OnInit {
  lang   = inject(LanguageService);
  scroll = inject(ScrollService);
  ready  = signal(false);

  readonly letters = ['D', 'I', 'M', 'I', 'T'];
  readonly slogan  = ['D', 'O', 'E', 'S', ' ', 'I', 'T'];

  // Zeilen im animierten Terminal (Texte in language.service.ts)
  readonly termLines: TermLine[] = [
    { type: 'cmd', key: 'hero.term.1' },
    { type: 'ok',  key: 'hero.term.2' },
    { type: 'cmd', key: 'hero.term.3' },
    { type: 'ok',  key: 'hero.term.4' },
  ];

  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  ngOnInit(): void {
    if (!this.isBrowser) return;   // Animation startet erst im Browser
    // Kurzer Delay, damit der Browser den Startzustand malt, bevor animiert wird
    requestAnimationFrame(() => setTimeout(() => this.ready.set(true), 80));
  }
}
