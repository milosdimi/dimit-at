import {
  Component,
  ElementRef,
  HostListener,
  OnInit,
  ViewChild,
} from '@angular/core';
import { NavbarComponent }  from './components/navbar/navbar';
import { HeroComponent }    from './components/hero/hero';
import { AboutComponent }   from './components/about/about';
import { ServicesComponent } from './components/services/services';
import { ProjectsComponent } from './components/projects/projects';
import { ContactComponent } from './components/contact/contact';
import { FooterComponent }  from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroComponent,
    AboutComponent,
    ServicesComponent,
    ProjectsComponent,
    ContactComponent,
    FooterComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  @ViewChild('cursorDot',  { static: true }) cursorDot!:  ElementRef<HTMLElement>;
  @ViewChild('cursorRing', { static: true }) cursorRing!: ElementRef<HTMLElement>;

  private isMobile = false;

  ngOnInit(): void {
    this.isMobile = window.matchMedia('(max-width: 768px)').matches;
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
