import { inject } from '@angular/core';

import { PageKey, SchemaService } from './schema.service';
import { SeoService } from './seo.service';

export type { PageKey };

/**
 * Sets meta tags and JSON-LD for a route in one call. Must run inside an
 * injection context — call it from a component field initializer.
 */
export function applyPageMeta(key: PageKey, path: string): void {
  inject(SeoService).apply(key, path);
  inject(SchemaService).apply(key, path);
}
