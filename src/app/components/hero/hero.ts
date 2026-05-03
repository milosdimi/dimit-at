import { Component, OnInit, inject, signal } from '@angular/core';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class HeroComponent implements OnInit {
  lang  = inject(LanguageService);
  ready = signal(false);

  readonly letters = ['D', 'I', 'M', 'I', 'T'];

  ngOnInit(): void {
    // Small delay so the browser paints the initial state before animating
    requestAnimationFrame(() => setTimeout(() => this.ready.set(true), 80));
  }

  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}
