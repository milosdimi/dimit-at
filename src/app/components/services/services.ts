import { Component, inject } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ScrollAnimateDirective } from '../../directives/scroll-animate.directive';
import { LanguageService } from '../../services/language.service';
import { ContactRequestService } from '../../services/contact-request.service';
import { SERVICES, ServiceItem } from '../../models/service.model';

interface ServiceCard extends ServiceItem {
  safeIcon: SafeHtml;
  bulletKeys: string[];
}

// Feather-Icon-Stil, Schlüssel = Leistungs-id
const ICON_MAP: Record<string, string> = {
  web:        `<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
               <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>`,
  webapp:     `<rect x="3" y="3" width="18" height="18" rx="2"/>
               <line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>`,
  app:        `<rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>`,
  automation: `<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>`,
  backend:    `<ellipse cx="12" cy="5" rx="9" ry="3"/>
               <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>`,
  seo:        `<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>`,
  hosting:    `<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/>
               <line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>`,
  care:       `<path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>`,
};

const SVG_WRAP = (inner: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
     stroke="currentColor" stroke-width="1.5"
     stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [ScrollAnimateDirective],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class ServicesComponent {
  lang    = inject(LanguageService);
  contact = inject(ContactRequestService);
  private san = inject(DomSanitizer);

  // Icons sind feste Strings aus diesem File (keine Benutzereingabe) → bypass ist hier sicher
  readonly cards: ServiceCard[] = SERVICES.map(s => ({
    ...s,
    safeIcon:   this.san.bypassSecurityTrustHtml(SVG_WRAP(ICON_MAP[s.id] ?? '')),
    bulletKeys: Array.from({ length: s.bullets }, (_, i) => `svc.${s.id}.b${i + 1}`),
  }));
}
