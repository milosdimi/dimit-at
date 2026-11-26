import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Normale URLs (/impressum) statt Hash-URLs (/#/impressum) → besser für Google.
    // Auf dem Server sorgt public/.htaccess dafür, dass alle URLs index.html laden.
    provideRouter(
      routes,
      withInMemoryScrolling({
        anchorScrolling: 'enabled',            // /#contact scrollt zur Sektion
        scrollPositionRestoration: 'enabled',  // neue Seite startet oben
      }),
    ),
    provideHttpClient(withFetch()),            // für das Kontaktformular (contact.php)
  ],
};
