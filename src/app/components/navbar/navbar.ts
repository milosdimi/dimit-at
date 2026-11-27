import { Component, ElementRef, HostListener, ViewChild, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LANGUAGES, LanguageService } from '../../services/language.service';
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class NavbarComponent {
  lang     = inject(LanguageService);
  private scroll = inject(ScrollService);
  readonly languages = LANGUAGES;
  scrolled  = signal(false);
  menuOpen  = signal(false);

  @ViewChild('burgerBtn') private burger?: ElementRef<HTMLButtonElement>;
  @ViewChild('menuPanel') private panel?: ElementRef<HTMLElement>;

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 60);
  }

  // Escape-Taste schließt das Mobile-Menu
  @HostListener('window:keydown.escape')
  onEscape(): void {
    if (this.menuOpen()) this.closeMenu();
  }

  /**
   * Tastatur-Falle (Focus Trap): Solange das Mobile-Menu offen ist,
   * springt Tab nur zwischen Menü-Button und den Links im Menü hin und her.
   */
  @HostListener('document:keydown', ['$event'])
  onKeydown(e: KeyboardEvent): void {
    if (!this.menuOpen() || e.key !== 'Tab') return;

    const items = [this.burger?.nativeElement, ...this.panelFocusables()].filter(Boolean) as HTMLElement[];
    if (!items.length) return;

    const current = items.indexOf(document.activeElement as HTMLElement);
    const next = e.shiftKey
      ? (current <= 0 ? items.length - 1 : current - 1)
      : (current === -1 || current === items.length - 1 ? 0 : current + 1);

    e.preventDefault();
    items[next].focus();
  }

  toggleMenu(): void {
    this.menuOpen() ? this.closeMenu() : this.openMenu();
  }

  private openMenu(): void {
    this.menuOpen.set(true);
    document.body.style.overflow = 'hidden';
    // Fokus auf den ersten Link, sobald das Menü sichtbar ist
    setTimeout(() => this.panelFocusables()[0]?.focus(), 60);
  }

  /** @param returnFocus Fokus zurück auf den Menü-Button (nicht bei Klick auf einen Link) */
  closeMenu(returnFocus = true): void {
    const wasOpen = this.menuOpen();
    this.menuOpen.set(false);
    document.body.style.overflow = '';
    if (wasOpen && returnFocus) this.burger?.nativeElement.focus();
  }

  scrollTo(id: string): void {
    this.closeMenu(false);
    // Kleiner Delay damit das Menu erst zuklappt, dann gescrollt wird
    setTimeout(() => this.scroll.to(id), 50);
  }

  private panelFocusables(): HTMLElement[] {
    return Array.from(
      this.panel?.nativeElement.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [],
    );
  }
}
