import type { Metadata } from 'next';
import { LOCALES, SITE_URL, localizedUrl, type Locale } from './i18n';
import { stripInlineHtml } from './inline-html';

export const SITE_NAME = 'MoroccoForYou';

type BuildMetadataArgs = {
  title: string;
  description: string;
  /** Locale-neutral path, e.g. `/blog/my-post/`. A leading `/{locale}` segment
   * is stripped before the prefix for `locale` is applied, so passing an
   * already-prefixed path can never produce `/fr/fr/...`. */
  path: string;
  locale?: Locale;
  image?: string;
  /** Override the canonical and og:url. Use when the page's URL isn't simply
   * `path` under a locale prefix — e.g. blog posts whose legacy slugs stay
   * mounted at `/blog/{slug}/` in every language. */
  canonicalUrl?: string;
  /** Override the hreflang map. Keys are hreflang codes; `x-default` is filled
   * in from the EN entry when absent. */
  languages?: Record<string, string>;
  /** Optional coordinates for the legacy geo.position / ICBM tags. Only pass
   * this on pages that are really about one place (e.g. the Rabat airport
   * page). Without it, no position tag is emitted, so the whole site no longer
   * claims to be located at one Casablanca point. */
  geo?: { lat: number; lng: number; placename?: string };
};

export function buildMetadata({
  title,
  description,
  path,
  locale = 'en',
  image,
  canonicalUrl,
  languages: languagesOverride,
  geo,
}: BuildMetadataArgs): Metadata {
  const canonical = canonicalUrl ?? localizedUrl(locale, path);
  const languages =
    languagesOverride ??
    (Object.fromEntries(
      LOCALES.map((l) => [l, localizedUrl(l, path)]),
    ) as Record<string, string>);
  const ogImage = image ?? `${SITE_URL}/og-default.jpg`;

  // Titles that already carry the brand would otherwise get the layout's
  // "%s · MoroccoForYou" template appended a second time.
  // Long titles drop the brand so Google can show the whole title (about 60
  // characters fit in a result).
  const pageTitle: Metadata['title'] =
    title.includes(SITE_NAME) || title.length > 48 ? { absolute: title } : title;

  return {
    title: pageTitle,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical,
      languages: {
        ...languages,
        'x-default': languages['x-default'] ?? languages['en'] ?? canonical,
      },
    },
    // Legacy geotagging tags. Search engines ignore them (Google has said so
    // explicitly, and Bing doesn't document them), so they describe the
    // subject rather than target an audience: MoroccoForYou sells Morocco, to
    // travellers from anywhere. Real international targeting is done by the
    // hreflang annotations above — language-only codes (`en`, not `en-US`), so
    // the English pages are offered to English speakers in every country —
    // plus the generic .com domain and the LocalBusiness JSON-LD.
    //
    // Do not reintroduce a per-market tag here. There was a `target-market`
    // (USA / Europe / GCC) and a matching `geo.region` (US / EU / AE) on all
    // 269 pages; both were inert, and both claimed a single-country audience
    // this business does not have. `geo.region` is the ISO code of the region
    // the content is *about*, hence MA.
    other: {
      'geo.region': 'MA',
      'geo.placename': geo?.placename ?? 'Morocco',
      ...(geo
        ? {
            'geo.position': `${geo.lat};${geo.lng}`,
            ICBM: `${geo.lat}, ${geo.lng}`,
          }
        : {}),
      'content-language': locale,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale,
      type: 'website',
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function touristDestinationJsonLd(args: {
  name: string;
  description: string;
  url: string;
  image?: string;
  geo?: { lat: number; lng: number };
  containsPlace?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristDestination',
    name: args.name,
    description: args.description,
    url: args.url,
    ...(args.image ? { image: args.image } : {}),
    ...(args.geo
      ? {
          geo: {
            '@type': 'GeoCoordinates',
            latitude: args.geo.lat,
            longitude: args.geo.lng,
          },
        }
      : {}),
    ...(args.containsPlace && args.containsPlace.length > 0
      ? {
          containsPlace: args.containsPlace.map((name) => ({
            '@type': 'TouristAttraction',
            name,
          })),
        }
      : {}),
    isPartOf: {
      '@type': 'Country',
      name: 'Morocco',
    },
  };
}

export function faqJsonLd(
  faqs: { question: string; answer: string }[],
  locale: Locale = 'en',
) {
  const langMap: Record<Locale, string> = { en: 'en', fr: 'fr', ar: 'ar' };
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: langMap[locale],
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['[itemprop="acceptedAnswer"]'],
    },
    // Answers may carry inline links for the rendered page; schema.org wants
    // the plain text.
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: stripInlineHtml(f.question),
      acceptedAnswer: {
        '@type': 'Answer',
        text: stripInlineHtml(f.answer),
        inLanguage: langMap[locale],
      },
    })),
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    url: SITE_URL,
    name: SITE_NAME,
    publisher: { '@type': 'Organization', name: SITE_NAME },
    inLanguage: ['en', 'fr', 'ar'],
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

/** Canonical LocalBusiness node. Stable @id so multiple pages can reference
 * the same entity without producing duplicate or conflicting business cards
 * in search results. */
export const LOCAL_BUSINESS_ID = `${SITE_URL}/#localbusiness`;

export function localBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': LOCAL_BUSINESS_ID,
    name: 'MoroccoForYou Cars',
    image: `${SITE_URL}/logo.svg`,
    url: `${SITE_URL}/rent-a-car/casablanca-airport/`,
    telephone: '+212634276534',
    email: 'hello@moroccoforyou.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Aéroport Mohammed V',
      addressLocality: 'Casablanca',
      postalCode: '20250',
      addressCountry: 'MA',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 33.376427683483136,
      longitude: -7.567062446346052,
    },
    openingHours: 'Mo-Su 00:00-23:59',
    priceRange: 'MAD 250 - MAD 1100',
    areaServed: [
      { '@type': 'Airport', name: 'Rabat-Salé Airport', iataCode: 'RBA' },
      { '@type': 'City', name: 'Rabat' },
      { '@type': 'City', name: 'Salé' },
      { '@type': 'Airport', name: 'Casablanca Mohammed V Airport', iataCode: 'CMN' },
      { '@type': 'City', name: 'Casablanca' },
      { '@type': 'City', name: 'Marrakech' },
      { '@type': 'City', name: 'Fes' },
      { '@type': 'City', name: 'Tangier' },
      { '@type': 'City', name: 'Agadir' },
    ],
    hasMap: 'https://share.google/lppJQBuy1u0qTgtqi',
  };
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.svg`,
    description:
      'MoroccoForYou is a Morocco-based travel agency offering AI-planned itineraries, private drivers, riad bookings, and car rental at Rabat-Salé (RBA) and Casablanca (CMN) airports.',
    areaServed: { '@type': 'Country', name: 'Morocco' },
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'MA',
      addressLocality: 'Casablanca',
    },
    availableLanguage: ['en', 'fr', 'ar'],
    knowsAbout: [
      'Morocco travel',
      'Marrakech itineraries',
      'Sahara desert tours',
      'Morocco car rental',
      'Car rental at Rabat-Salé Airport (RBA)',
      'Fes guided tours',
      'Chefchaouen travel guide',
      'Atlas Mountains trekking',
    ],
    sameAs: [],
  };
}

/** Shortens text for a meta description: whole sentences when they fit,
 * otherwise cut at a word with an ellipsis. */
export function clipMeta(text: string, max = 155): string {
  const t = text.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const sentences = t.match(/[^.!?؟]+[.!?؟]+/g) ?? [];
  let out = '';
  for (const s of sentences) {
    if ((out + s).trim().length > max) break;
    out += s;
  }
  if (out.trim().length >= max * 0.6) return out.trim();
  const cut = t.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:—–-]\s*$/, '') + '…';
}
