import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Normale URLs (/impressum) statt Hash-URLs (/#/impressum) → besser für Google.
    // Auf dem Server sorgt public/.htaccess dafür, dass die vorgerenderten Seiten geladen werden.
    provideRouter(
      routes,
      withInMemoryScrolling({
        anchorScrolling: 'enabled',            // /#contact scrollt zur Sektion
        scrollPositionRestoration: 'enabled',  // neue Seite startet oben
      }),
    ),
    provideHttpClient(withFetch()),            // für das Kontaktformular (contact.php)
    // Seiten werden beim Build vorgerendert (fertiges HTML für Google),
    // im Browser übernimmt Angular dieses HTML, statt alles neu zu zeichnen.
    provideClientHydration(withEventReplay()),
  ],
};
