import { Component, HostListener, inject, signal } from '@angular/core';
import { LANGUAGES, LanguageService } from '../../services/language.service';
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class NavbarComponent {
  lang     = inject(LanguageService);
  private scroll = inject(ScrollService);
  readonly languages = LANGUAGES;
  scrolled  = signal(false);
  menuOpen  = signal(false);

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 60);
  }

  // Escape-Taste schließt das Mobile-Menu
  @HostListener('window:keydown.escape')
  onEscape(): void {
    if (this.menuOpen()) this.closeMenu();
  }

  toggleMenu(): void {
    this.menuOpen() ? this.closeMenu() : this.openMenu();
  }

  private openMenu(): void {
    this.menuOpen.set(true);
    document.body.style.overflow = 'hidden';
  }

  closeMenu(): void {
    this.menuOpen.set(false);
    document.body.style.overflow = '';
  }

  scrollTo(id: string): void {
    this.closeMenu();
    // Kleiner Delay damit das Menu erst zuklappt, dann gescrollt wird
    setTimeout(() => this.scroll.to(id), 50);
  }
}
