/**
 * Single source of truth for facts that appear in markup, schema and links.
 * Human-readable copy lives in `src/assets/i18n/ro.json` — this file holds only
 * values that are language-independent or machine-consumed.
 */
export const SITE = {
  name: 'Best Studios Târgu Mureș',
  shortName: 'Best Studios',
  url: 'https://beststudiostargumures.ro',
  locale: 'ro_RO',
  lang: 'ro',
  email: 'contact@beststudiostargumures.ro',
  phone: '+40749324369',
  phoneDisplay: '+40 749 324 369',
  ogImage: 'images/og-cover.svg',
  social: {
    tiktok: 'https://www.tiktok.com/',
    facebook: 'https://www.facebook.com/',
    instagram: 'https://www.instagram.com/',
  },
  /** Mon–Fri 10–22, Sat 10–20, Sun 12–18 (as published on the current site). */
  openingHours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '10:00', closes: '22:00' },
    { days: ['Saturday'], opens: '10:00', closes: '20:00' },
    { days: ['Sunday'], opens: '12:00', closes: '18:00' },
  ],
} as const;

export interface StudioLocation {
  id: string;
  /** True when every field below is confirmed real data. */
  confirmed: boolean;
  city: string;
  region: string;
  street: string;
  postalCode?: string;
  phone?: string;
  mapsUrl?: string;
  mapEmbedUrl?: string;
  photos: { src: string; width: number; height: number }[];
}

export const LOCATIONS: StudioLocation[] = [
  {
    id: 'targu-mures',
    confirmed: true,
    city: 'Târgu Mureș',
    region: 'Mureș',
    street: 'Strada Fabricii de Zahăr nr. 8',
    phone: SITE.phone,
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Strada+Fabricii+de+Zahar+8,+Targu+Mures',
    mapEmbedUrl:
      'https://www.google.com/maps?q=Strada+Fabricii+de+Zahar+8,+Targu+Mures,+Romania&output=embed',
    photos: [
      { src: 'images/studio/targu-mures-1.svg', width: 800, height: 600 },
      { src: 'images/studio/targu-mures-2.svg', width: 800, height: 600 },
      { src: 'images/studio/targu-mures-3.svg', width: 800, height: 600 },
    ],
  },
  {
    // Placeholder — awaiting real address, phone and photos (Plan.md §0 item 5).
    id: 'brasov',
    confirmed: false,
    city: 'Brașov',
    region: 'Brașov',
    street: '',
    photos: [{ src: 'images/studio/brasov-1.svg', width: 800, height: 600 }],
  },
];
