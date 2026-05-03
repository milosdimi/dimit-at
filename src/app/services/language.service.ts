import { Injectable, computed, signal } from '@angular/core';

export type Lang = 'de' | 'en';
export type Translations = Record<string, string>;

const T: Record<Lang, Translations> = {
  de: {
    // Navigation
    'nav.about':    'Über mich',
    'nav.services': 'Leistungen',
    'nav.projects': 'Projekte',
    'nav.contact':  'Kontakt',

    // Hero
    'hero.subtitle':     'Milos Dimitrijević — Fullstack Developer',
    'hero.tagline':      'Web. Apps. IT. — Aus Kufstein für die Welt.',
    'hero.cta.primary':  'Projekte ansehen',
    'hero.cta.secondary':'Kontakt',

    // About
    'about.tag':       'Wer ich bin',
    'about.title':     'Über mich',
    'about.text':      'Ich bin Milos, Fullstack Developer aus Kufstein, Österreich. Ich entwickle moderne Webseiten, Web-Apps und Android-Apps – von der Domain bis zum Deployment. Alles aus einer Hand.',
    'about.available': 'Verfügbar für Projekte',
    'about.stack':     'Tech Stack',
    'about.stat.exp':        '5+',
    'about.stat.exp.label':  'Jahre Erfahrung',
    'about.stat.proj':       '20+',
    'about.stat.proj.label': 'Projekte',
    'about.stat.tech':       '15+',
    'about.stat.tech.label': 'Technologien',

    // Services
    'services.tag':      'Was ich tue',
    'services.title':    'Leistungen',
    'services.subtitle': 'Alles aus einer Hand – von der Idee bis zur Veröffentlichung.',
    's1.title': 'Webentwicklung',
    's1.desc':  'Moderne Webseiten & Landingpages – von der Domain bis zum Hosting. Vollprogramm.',
    's2.title': 'Web Apps',
    's2.desc':  'Komplexe Web-Applikationen mit Angular, Firebase & Supabase.',
    's3.title': 'Android Apps',
    's3.desc':  'Native Android-Apps entwickelt mit modernen Tools & Best Practices.',
    's4.title': 'SEO Optimierung',
    's4.desc':  'Technische & inhaltliche SEO-Optimierung für bessere Sichtbarkeit.',
    's5.title': 'Social Media Setup',
    's5.desc':  'Google Business, Facebook, Instagram – professionell eingerichtet.',
    's6.title': 'IP Streaming',
    's6.desc':  'Setup & Konfiguration von IP-basierten Streaming-Lösungen.',
    's7.title': 'IT Allgemein',
    's7.desc':  'Allgemeine IT-Dienstleistungen, Support & Beratung.',
    's8.title': 'Hosting & Domains',
    's8.desc':  'Domain-Registrierung, Hosting-Setup, SSL, E-Mail-Konfiguration.',

    // Projects
    'projects.tag':      'Meine Arbeit',
    'projects.title':    'Projekte',
    'projects.subtitle': 'Ausgewählte Projekte – von der Idee bis zur Umsetzung.',
    'projects.live':     'Live Demo',
    'projects.github':   'GitHub',
    'p1.name': 'Join',
    'p1.desc': 'Projektmanagement-Tool mit Drag & Drop Kanban-Board.',
    'p2.name': 'El Pollo Loco',
    'p2.desc': 'Browser-basiertes Jump & Run Spiel mit OOP JavaScript.',
    'p3.name': 'PollApp',
    'p3.desc': 'Angular-basierte Echtzeit-Umfrage-Applikation.',

    // Contact
    'contact.info.location': 'Adresse',
    'contact.info.email':    'E-Mail',
    'contact.info.phone':    'Telefon',
    'contact.info.chat':     'WhatsApp / Telegram',
    'contact.tag':          'Lass uns reden',
    'contact.title':        'Kontakt',
    'contact.subtitle':     'Hast du ein Projekt im Kopf? Schreib mir – ich antworte schnell.',
    'contact.form.name':    'Name',
    'contact.form.email':   'E-Mail',
    'contact.form.message': 'Nachricht',
    'contact.form.send':    'Nachricht senden',
    'contact.form.sending': 'Wird gesendet…',
    'contact.form.sent':    'Nachricht gesendet! Ich melde mich bald.',
    'contact.err.name':     'Name ist erforderlich.',
    'contact.err.email':    'Gültige E-Mail erforderlich.',
    'contact.err.message':  'Nachricht ist erforderlich.',

    // Footer
    'footer.copyright':  '© 2025 Dimit – Milos Dimitrijević',
    'footer.legal':      'Impressum',
    'footer.links':      'Quick Links',
    'footer.follow':     'Social Media',
    'footer.operator':   'Webseitenbetreiber: Milos Dimitrijevic',
    'footer.address':    'Feldgasse 70, 6330 Kufstein, Österreich',
    'footer.uid':        'UID-Nr.: ATU 79325758',
    'footer.authority':  'Gewerbeaufsichtbehörde: Bezirkshauptmannschaft Kufstein',
    'footer.profession': 'Berufsbezeichnung: Web Developer',
  },

  en: {
    'nav.about':    'About',
    'nav.services': 'Services',
    'nav.projects': 'Projects',
    'nav.contact':  'Contact',

    'hero.subtitle':      'Milos Dimitrijević — Fullstack Developer',
    'hero.tagline':       'Web. Apps. IT. — From Kufstein to the world.',
    'hero.cta.primary':   'View Projects',
    'hero.cta.secondary': 'Contact',

    'about.tag':       'Who I am',
    'about.title':     'About Me',
    'about.text':      "I'm Milos, a Fullstack Developer based in Kufstein, Austria. I build modern websites, web apps and Android apps – from domain to deployment. Everything from one hand.",
    'about.available': 'Available for projects',
    'about.stack':     'Tech Stack',
    'about.stat.exp':        '5+',
    'about.stat.exp.label':  'Years Experience',
    'about.stat.proj':       '20+',
    'about.stat.proj.label': 'Projects',
    'about.stat.tech':       '15+',
    'about.stat.tech.label': 'Technologies',

    'services.tag':      'What I do',
    'services.title':    'Services',
    'services.subtitle': 'Everything from one hand – from idea to launch.',
    's1.title': 'Web Development',
    's1.desc':  'Modern websites & landing pages – from domain to hosting. Full package.',
    's2.title': 'Web Applications',
    's2.desc':  'Complex web applications with Angular, Firebase & Supabase.',
    's3.title': 'Android Apps',
    's3.desc':  'Native Android apps built with modern tools & best practices.',
    's4.title': 'SEO Optimization',
    's4.desc':  'Technical & content SEO optimization for better visibility.',
    's5.title': 'Social Media Setup',
    's5.desc':  'Google Business, Facebook, Instagram – set up professionally.',
    's6.title': 'IP Streaming',
    's6.desc':  'Setup & configuration of IP-based streaming solutions.',
    's7.title': 'IT Services',
    's7.desc':  'General IT services, support & consulting.',
    's8.title': 'Hosting & Domains',
    's8.desc':  'Domain registration, hosting setup, SSL, email configuration.',

    'projects.tag':      'My Work',
    'projects.title':    'Projects',
    'projects.subtitle': 'Selected projects – from idea to execution.',
    'projects.live':     'Live Demo',
    'projects.github':   'GitHub',
    'p1.name': 'Join',
    'p1.desc': 'Project management tool with drag & drop Kanban board.',
    'p2.name': 'El Pollo Loco',
    'p2.desc': 'Browser-based jump & run game built with OOP JavaScript.',
    'p3.name': 'PollApp',
    'p3.desc': 'Angular-based real-time polling application.',

    'contact.info.location': 'Address',
    'contact.info.email':    'Email',
    'contact.info.phone':    'Phone',
    'contact.info.chat':     'WhatsApp / Telegram',
    'contact.tag':          "Let's talk",
    'contact.title':        'Contact',
    'contact.subtitle':     'Got a project in mind? Write me – I reply fast.',
    'contact.form.name':    'Name',
    'contact.form.email':   'Email',
    'contact.form.message': 'Message',
    'contact.form.send':    'Send Message',
    'contact.form.sending': 'Sending…',
    'contact.form.sent':    "Message sent! I'll get back to you soon.",
    'contact.err.name':     'Name is required.',
    'contact.err.email':    'Valid email required.',
    'contact.err.message':  'Message is required.',

    'footer.copyright':  '© 2025 Dimit – Milos Dimitrijević',
    'footer.legal':      'Legal Notice',
    'footer.links':      'Quick Links',
    'footer.follow':     'Social Media',
    'footer.operator':   'Operator: Milos Dimitrijevic',
    'footer.address':    'Feldgasse 70, 6330 Kufstein, Austria',
    'footer.uid':        'VAT No.: ATU 79325758',
    'footer.authority':  'Supervisory Authority: District Authority Kufstein',
    'footer.profession': 'Professional title: Web Developer',
  },
};

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private _lang = signal<Lang>('de');

  readonly lang = this._lang.asReadonly();
  readonly t    = computed<Translations>(() => T[this._lang()]);

  toggle(): void {
    this._lang.set(this._lang() === 'de' ? 'en' : 'de');
  }
}
