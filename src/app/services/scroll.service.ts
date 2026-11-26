import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { LanguageService } from './language.service';

/**
 * Scrollt zu einer Sektion der Startseite.
 * Ist man gerade auf einer anderen Seite (z. B. /impressum oder /en/produkte/fakturio),
 * wird zuerst zur Startseite der aktuellen Sprache navigiert und dann gescrollt.
 */
@Injectable({ providedIn: 'root' })
export class ScrollService {
  private router = inject(Router);
  private lang   = inject(LanguageService);

  to(id: string): void {
    const onHome = LanguageService.stripPrefix(this.router.url) === '/';

    if (onHome) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      this.router.navigateByUrl(`${this.lang.link('/')}#${id}`);
    }
  }
}
