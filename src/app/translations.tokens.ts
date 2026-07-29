import { makeStateKey } from '@angular/core';
import { TranslationObject } from '@ngx-translate/core';

/** Carries the prerendered translations to the browser so it never refetches. */
export const TRANSLATIONS_KEY = makeStateKey<TranslationObject>('translations');
