import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

import { LOCATIONS, SITE, StudioLocation } from '../site.config';

export type PageKey =
  | 'home'
  | 'about'
  | 'studio'
  | 'training'
  | 'testimonials'
  | 'contact'
  | 'cookies'
  | 'gdpr'
  | 'terms';

@Injectable({ providedIn: 'root' })
export class SchemaService {
  private readonly document = inject(DOCUMENT);
  private readonly translate = inject(TranslateService);
  private readonly injectedIds = new Set<string>();

  /** Replaces every JSON-LD node from the previous route with this route's set. */
  apply(page: PageKey, path: string): void {
    this.clear();

    if (path !== '/') {
      this.write('schema-breadcrumb', this.breadcrumb(page, path));
    }

    switch (page) {
      case 'home':
        this.write('schema-organization', this.organization());
        this.write('schema-website', this.website());
        break;
      case 'studio':
        this.write('schema-locations', {
          '@context': 'https://schema.org',
          '@graph': LOCATIONS.filter((l) => l.confirmed).map((l) => this.localBusiness(l)),
        });
        break;
      case 'contact':
        this.write('schema-localbusiness', this.localBusiness(LOCATIONS[0]));
        break;
      case 'testimonials':
        this.write('schema-reviews', this.reviews());
        break;
    }
  }

  // ── Writer ────────────────────────────────────────────────────────────────

  private write(id: string, data: object): void {
    let el = this.document.getElementById(id) as HTMLScriptElement | null;
    if (!el) {
      el = this.document.createElement('script');
      el.type = 'application/ld+json';
      el.id = id;
      this.document.head.appendChild(el);
    }
    el.textContent = JSON.stringify(data);
    this.injectedIds.add(id);
  }

  private clear(): void {
    this.injectedIds.forEach((id) => this.document.getElementById(id)?.remove());
    this.injectedIds.clear();
  }

  // ── Builders ──────────────────────────────────────────────────────────────

  private organization(): object {
    return {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${SITE.url}/#organization`,
      name: SITE.name,
      alternateName: SITE.shortName,
      url: SITE.url,
      email: SITE.email,
      telephone: SITE.phone,
      description: this.translate.instant('seo.home.description'),
      logo: {
        '@type': 'ImageObject',
        url: `${SITE.url}/images/logo.png`,
        width: 512,
        height: 512,
      },
      address: this.postalAddress(LOCATIONS[0]),
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: SITE.phone,
        email: SITE.email,
        contactType: 'customer service',
        availableLanguage: ['Romanian'],
      },
      sameAs: Object.values(SITE.social),
      areaServed: { '@type': 'Country', name: 'România' },
    };
  }

  private website(): object {
    return {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      description: this.translate.instant('seo.home.description'),
      inLanguage: 'ro-RO',
      publisher: { '@id': `${SITE.url}/#organization` },
    };
  }

  private localBusiness(location: StudioLocation): object {
    return {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      '@id': `${SITE.url}/#location-${location.id}`,
      name: `${SITE.name} — ${location.city}`,
      url: `${SITE.url}/studio`,
      telephone: location.phone ?? SITE.phone,
      email: SITE.email,
      image: `${SITE.url}/${location.photos[0].src}`,
      address: this.postalAddress(location),
      hasMap: location.mapsUrl,
      openingHoursSpecification: SITE.openingHours.map((slot) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: slot.days,
        opens: slot.opens,
        closes: slot.closes,
      })),
      parentOrganization: { '@id': `${SITE.url}/#organization` },
    };
  }

  private postalAddress(location: StudioLocation): object {
    return {
      '@type': 'PostalAddress',
      streetAddress: location.street,
      addressLocality: location.city,
      addressRegion: location.region,
      addressCountry: 'RO',
    };
  }

  private reviews(): object {
    const items = this.translate.instant('testimonials.items') as {
      name: string;
      quote: string;
    }[];
    return {
      '@context': 'https://schema.org',
      '@graph': items.map((item) => ({
        '@type': 'Review',
        itemReviewed: { '@id': `${SITE.url}/#organization` },
        author: { '@type': 'Person', name: item.name },
        reviewBody: item.quote,
        inLanguage: 'ro-RO',
      })),
    };
  }

  private breadcrumb(page: PageKey, path: string): object {
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: this.translate.instant('nav.home'),
          item: SITE.url,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: this.translate.instant(`breadcrumb.${page}`),
          item: `${SITE.url}${path}`,
        },
      ],
    };
  }
}
