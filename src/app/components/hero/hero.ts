import { Component, inject } from '@angular/core';
import { LanguageService } from '../../services/language.service';
import { ScrollService } from '../../services/scroll.service';

interface TermLine {
  type: 'cmd' | 'ok';
  key: string;
}

/**
 * Hero – alle Einblend-Animationen laufen rein über CSS (hero.scss),
 * damit der Text sofort mit dem vorgerenderten HTML sichtbar wird.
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

  // Zeilen im animierten Terminal (Texte in i18n/<sprache>.ts)
  readonly termLines: TermLine[] = [
    { type: 'cmd', key: 'hero.term.1' },
    { type: 'ok',  key: 'hero.term.2' },
    { type: 'cmd', key: 'hero.term.3' },
    { type: 'ok',  key: 'hero.term.4' },
  ];
}
