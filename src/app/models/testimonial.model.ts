/**
 * Kundenstimmen. Nur echte Bewertungen eintragen – mit Erlaubnis des Kunden!
 *
 * Beispiel:
 *   {
 *     quote: { de: 'Super Zusammenarbeit …', en: 'Great collaboration …', sr: 'Odlična saradnja …' },  // en/sr optional
 *     name: 'Max Muster',
 *     company: 'Muster GmbH, Kufstein',
 *     url: 'https://muster.at',          // optional
 *     stars: 5,                           // optional
 *   },
 *
 * Solange die Liste leer ist, wird die Sektion auf der Live-Seite NICHT angezeigt
 * (lokal mit `npm start` siehst du Platzhalter).
 */
export interface Testimonial {
  quote: { de: string; en?: string; sr?: string };
  name: string;
  company?: string;
  url?: string;
  stars?: number;
}

export const TESTIMONIALS: Testimonial[] = [];
