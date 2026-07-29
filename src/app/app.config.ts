import { HttpClient, provideHttpClient, withFetch } from '@angular/common/http';
import {
  ApplicationConfig,
  TransferState,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import {
  TranslateLoader,
  TranslateService,
  TranslationObject,
  provideTranslateService,
} from '@ngx-translate/core';
import { Observable, firstValueFrom, of } from 'rxjs';

import { routes } from './app.routes';
import { TRANSLATIONS_KEY } from './translations.tokens';

/** Reuses the translations embedded during prerender; falls back to a fetch. */
class BrowserTranslateLoader implements TranslateLoader {
  private readonly http = inject(HttpClient);
  private readonly transferState = inject(TransferState);

  getTranslation(lang: string): Observable<TranslationObject> {
    const cached = this.transferState.get(TRANSLATIONS_KEY, null);
    if (cached) {
      this.transferState.remove(TRANSLATIONS_KEY);
      return of(cached);
    }
    return this.http.get<TranslationObject>(`/assets/i18n/${lang}.json`);
  }
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes, withInMemoryScrolling({ scrollPositionRestoration: 'top' })),
    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch()),
    provideAnimations(),
    provideTranslateService({
      fallbackLang: 'ro',
      loader: { provide: TranslateLoader, useClass: BrowserTranslateLoader },
    }),
    // Meta/JSON-LD are built from translations, so nothing may render before
    // the dictionary is in memory.
    provideAppInitializer(() => firstValueFrom(inject(TranslateService).use('ro'))),
  ],
};
