import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';
import { FaqComponent } from '../../components/faq/faq';
import { LanguageService } from '../../services/language.service';
import { ContactRequestService } from '../../services/contact-request.service';

/** Produktseite Fakturio – Texte unter `fk.*` in i18n/<sprache>.ts */
@Component({
  selector: 'app-fakturio-page',
  standalone: true,
  imports: [RouterLink, ScrollAnimateDirective, FaqComponent],
  templateUrl: './fakturio.html',
  styleUrl: './fakturio.scss',
})
export class FakturioPage {
  lang    = inject(LanguageService);
  contact = inject(ContactRequestService);

  readonly url = 'https://fakturio.at/';

  readonly features = [
    { n: 1, icon: 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6 M16 13H8 M16 17H8' },
    { n: 2, icon: 'M4 4h16v16H4z M4 9h16 M9 20V9' },
    { n: 3, icon: 'M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9 M13.73 21a2 2 0 01-3.46 0' },
    { n: 4, icon: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h3v3h-3z M20 20h1v1h-1z' },
    { n: 5, icon: 'M9 11l3 3L22 4 M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11' },
    { n: 6, icon: 'M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z M3.27 6.96L12 12.01l8.73-5.05 M12 22.08V12' },
    { n: 7, icon: 'M18 20V10 M12 20V4 M6 20v-6' },
    { n: 8, icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' },
    { n: 9, icon: 'M5 8l6 6 M4 14l6-6 2-3 M2 5h12 M7 2h1 M22 22l-5-10-5 10 M14 18h6' },
  ];

  readonly countries = [
    { code: 'at' },
    { code: 'de' },
    { code: 'rs' },
  ];

  readonly shots = [
    { src: 'assets/products/fakturio/invoice-paid-720.webp' },
    { src: 'assets/products/fakturio/designs-720.webp' },
    { src: 'assets/products/fakturio/reports-720.webp' },
  ];
}
