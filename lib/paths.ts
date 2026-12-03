import { localePath, type Locale } from './i18n';

// Re-export the canonical implementation from i18n.ts. Callers can keep
// importing `localePath` from `@/lib/paths` for backwards compatibility.
export { localePath };

export function homePath(locale: Locale) {
  return localePath(locale, '/');
}

export function destinationPath(locale: Locale, slug: string) {
  return localePath(locale, `/destinations/${slug}/`);
}

/** Main car-rental page. Rabat-Salé Airport (RBA) is the primary location;
 * every generic "Rent a car" link on the site points here. */
export function rentACarPath(locale: Locale) {
  return localePath(locale, '/rent-a-car/rabat-airport/');
}

/** Secondary car-rental page at Casablanca Mohammed V Airport (CMN). */
export function casablancaRentACarPath(locale: Locale) {
  return localePath(locale, '/rent-a-car/casablanca-airport/');
}

export function plannerPath(locale: Locale) {
  return localePath(locale, '/planner/');
}

/** Blog index for a locale: /blog/, /fr/blog/ or /ar/blog/. */
export function blogIndexPath(locale: Locale) {
  return localePath(locale, '/blog/');
}
