import { ApplicationConfig, TransferState, inject, mergeApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { TranslateLoader, TranslationObject } from '@ngx-translate/core';
import { Observable, of } from 'rxjs';

import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';
import { TRANSLATIONS_KEY } from './translations.tokens';
import roTranslations from '../assets/i18n/ro.json';

/** Prerendering has no HTTP server to fetch from, so the dictionary is inlined. */
class InlineTranslateLoader implements TranslateLoader {
  private readonly transferState = inject(TransferState);

  getTranslation(): Observable<TranslationObject> {
    const translations = roTranslations as unknown as TranslationObject;
    this.transferState.set(TRANSLATIONS_KEY, translations);
    return of(translations);
  }
}

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(withRoutes(serverRoutes)),
    { provide: TranslateLoader, useClass: InlineTranslateLoader },
  ],
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
