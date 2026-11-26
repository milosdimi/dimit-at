import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';

/**
 * Scrollt zu einer Sektion der Startseite.
 * Ist man gerade auf einer anderen Seite (z. B. /impressum),
 * wird zuerst zur Startseite navigiert und dann gescrollt.
 */
@Injectable({ providedIn: 'root' })
export class ScrollService {
  private router = inject(Router);

  to(id: string): void {
    const onHome = this.router.url.split(/[?#]/)[0] === '/';

    if (onHome) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      this.router.navigate(['/'], { fragment: id });
    }
  }
}
