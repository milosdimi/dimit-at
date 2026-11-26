import { Injectable, inject, signal } from '@angular/core';
import { ScrollService } from './scroll.service';

/**
 * „Preis anfragen" / „Angebot anfordern":
 * merkt sich das Thema, springt zum Kontaktformular –
 * das Formular übernimmt das Thema automatisch.
 */
@Injectable({ providedIn: 'root' })
export class ContactRequestService {
  private scroll = inject(ScrollService);

  /** Gewünschtes Thema (id aus CONTACT_TOPICS), wird vom Formular abgeholt. */
  readonly topic = signal<string | null>(null);

  request(topic: string): void {
    this.topic.set(topic);
    this.scroll.to('contact');
  }
}
