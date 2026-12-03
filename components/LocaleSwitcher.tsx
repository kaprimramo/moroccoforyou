'use client';

import { usePathname } from 'next/navigation';
import { LOCALES, LOCALE_LABELS, DEFAULT_LOCALE, type Locale } from '@/lib/i18n';

function stripLocale(pathname: string): string {
  const match = pathname.match(/^\/(fr|ar)(\/.*)?$/);
  if (match) return match[2] || '/';
  return pathname || '/';
}

function pathForLocale(locale: Locale, basePath: string): string {
  const clean = basePath.startsWith('/') ? basePath : `/${basePath}`;
  return locale === DEFAULT_LOCALE ? clean : `/${locale}${clean}`;
}

export function LocaleSwitcher({ 
  currentLocale,
  alternates: propsAlternates,
  variant = 'dropdown',
}: { 
  currentLocale: Locale;
  alternates?: Partial<Record<Locale, string>>;
  /** `inline` shows the three languages side by side (mobile menu), so the
   * choice is never hidden inside a scrolling panel. */
  variant?: 'dropdown' | 'inline';
}) {
  const pathname = usePathname() || '/';
  const naked = stripLocale(pathname);

  const alternates = propsAlternates;

  function getHref(l: Locale): string {
    // 1. Ila alternates fiha l-data s7i7a (Slugs dyal l-articlât)
    if (alternates && alternates[l]) {
      const val = alternates[l]!;
      if (val.startsWith('/')) return val;
      if (l === 'en') return `/blog/${val}/`;
      return `/${l}/blog/${val}/`;
    }

    // 2. Article without a translation in this language: send the reader to
    // that language's blog index instead of a URL that does not exist (a 404
    // link on every untranslated post).
    if (naked.startsWith('/blog/') && naked !== '/blog/') {
      if (l === currentLocale) return pathname;
      return pathForLocale(l, '/blog/');
    }

    // Error pages have no translated twin: go to the locale's home page.
    if (naked.includes('_not-found')) return pathForLocale(l, '/');

    // 3. Pour les pages l-3adin (Home, Cars...)
    return pathForLocale(l, naked);
  }

  if (variant === 'inline') {
    return (
      <ul className="flex w-full items-center justify-center gap-2" aria-label="Language">
        {LOCALES.map((l) => (
          <li key={l} className="flex-1">
            <a
              hrefLang={l}
              href={getHref(l)}
              aria-current={l === currentLocale ? 'true' : undefined}
              className={`block rounded-full border px-3 py-2 text-center text-sm font-semibold ${
                l === currentLocale
                  ? 'border-brand-terracotta bg-brand-terracotta text-white'
                  : 'border-brand-night/20 text-brand-night hover:border-brand-terracotta'
              }`}
            >
              {LOCALE_LABELS[l]}
            </a>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <details className="group relative">
      <summary className="cursor-pointer list-none rounded-full border border-brand-night/20 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-night hover:border-brand-terracotta">
        {currentLocale}
      </summary>
      <ul className="absolute right-0 z-10 mt-2 w-36 rounded-md border border-brand-night/10 bg-white p-1 shadow-lg">
        {LOCALES.map((l) => (
          <li key={l}>
            {/* 💡 Slla7na hna: Beddelna Link b <a> tag normal bach dynamic router fresh reload i-wqe3 smoothly */}
            <a
              hrefLang={l}
              href={getHref(l)}
              className={`block rounded px-3 py-2 text-sm hover:bg-brand-cream ${
                l === currentLocale ? 'font-semibold text-brand-terracotta' : ''
              }`}
            >
              {LOCALE_LABELS[l]}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}