/**
 * Leistungen. Texte stehen in src/app/i18n/<sprache>.ts unter `svc.<id>.title|desc|b1..b3`.
 * Neue Leistung: hier eintragen + Texte + Icon in services.ts (ICON_MAP).
 */
export interface ServiceItem {
  id: string;
  bullets: number; // Anzahl Aufzählungspunkte (svc.<id>.b1 … bN)
}

export const SERVICES: ServiceItem[] = [
  { id: 'web',        bullets: 3 },
  { id: 'webapp',     bullets: 3 },
  { id: 'app',        bullets: 3 },
  { id: 'automation', bullets: 3 },
  { id: 'backend',    bullets: 3 },
  { id: 'seo',        bullets: 3 },
  { id: 'hosting',    bullets: 3 },
  { id: 'care',       bullets: 3 },
];

/**
 * Auswahl „Worum geht es?" im Kontaktformular.
 * Die Leistungen nutzen ihre Titel (svc.<id>.title), der Rest topic.<id>.
 */
export const CONTACT_TOPICS: { id: string; labelKey: string }[] = [
  ...SERVICES.map(s => ({ id: s.id, labelKey: `svc.${s.id}.title` })),
  { id: 'fakturio', labelKey: 'topic.fakturio' },
  { id: 'custom',   labelKey: 'topic.custom'   },
  { id: 'other',    labelKey: 'topic.other'    },
];
