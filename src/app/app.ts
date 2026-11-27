import {
  Component,
  ElementRef,
  HostListener,
  OnInit,
  PLATFORM_ID,
  ViewChild,
  inject,
} from '@angular/core';
import { RouterOutlet }     from '@angular/router';
import { ViewportScroller, isPlatformBrowser } from '@angular/common';
import { NavbarComponent }  from './components/navbar/navbar';
import { FooterComponent }  from './components/footer/footer';
import { SeoService }       from './services/seo.service';
import { LanguageService }  from './services/language.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  @ViewChild('cursorDot',  { static: true }) cursorDot!:  ElementRef<HTMLElement>;
  @ViewChild('cursorRing', { static: true }) cursorRing!: ElementRef<HTMLElement>;
  @ViewChild('mainEl',     { static: true }) mainEl!:     ElementRef<HTMLElement>;

  lang = inject(LanguageService);

  private isMobile = true;   // bis zum Browser-Check: kein Custom-Cursor
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  constructor() {
    inject(SeoService).init();
    // Anker-Sprünge (/#contact) landen unter der fixen Navbar (72px)
    inject(ViewportScroller).setOffset([0, 72]);
  }

  /** „Zum Inhalt springen": Fokus auf <main> (ohne die URL zu ändern) */
  skipToMain(e: Event): void {
    e.preventDefault();
    this.mainEl.nativeElement.focus();
    this.mainEl.nativeElement.scrollIntoView();
  }

  ngOnInit(): void {
    if (!this.isBrowser) return;   // beim Vorrendern gibt es kein window
    // Custom-Cursor nur mit echter Maus (nicht Touch) und breitem Bildschirm
    this.isMobile = !window.matchMedia('(pointer: fine) and (min-width: 769px)').matches;
  }

  @HostListener('document:mousemove', ['$event'])
  onMouseMove(e: MouseEvent): void {
    if (this.isMobile) return;
    const x = e.clientX;
    const y = e.clientY;

    if (this.cursorDot?.nativeElement) {
      this.cursorDot.nativeElement.style.left = x + 'px';
      this.cursorDot.nativeElement.style.top  = y + 'px';
    }
    if (this.cursorRing?.nativeElement) {
      this.cursorRing.nativeElement.style.left = x + 'px';
      this.cursorRing.nativeElement.style.top  = y + 'px';
    }
  }

  @HostListener('document:mouseleave')
  onMouseLeave(): void {
    if (this.cursorDot?.nativeElement)  this.cursorDot.nativeElement.style.opacity  = '0';
    if (this.cursorRing?.nativeElement) this.cursorRing.nativeElement.style.opacity = '0';
  }

  @HostListener('document:mouseenter')
  onMouseEnter(): void {
    if (this.cursorDot?.nativeElement)  this.cursorDot.nativeElement.style.opacity  = '1';
    if (this.cursorRing?.nativeElement) this.cursorRing.nativeElement.style.opacity = '1';
  }
}
