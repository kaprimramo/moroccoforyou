'use client';

import { useEffect, useRef } from 'react';
import { GYG_PARTNER_ID, gygLocale, gygSearchUrl } from '@/lib/gyg';

const SCRIPT_SRC = 'https://widget.getyourguide.com/dist/pa.umd.production.min.js';

const COPY = {
  en: {
    title: (q: string) => `Top-rated tours & activities: ${q}`,
    sub: 'Free cancellation on most experiences. Booked securely on GetYourGuide.',
    more: 'See all activities',
  },
  fr: {
    title: (q: string) => `Activités et excursions les mieux notées : ${q}`,
    sub: 'Annulation gratuite sur la plupart des activités. Réservation sécurisée sur GetYourGuide.',
    more: 'Voir toutes les activités',
  },
  ar: {
    title: (q: string) => `أفضل الجولات والأنشطة: ${q}`,
    sub: 'إلغاء مجاني لمعظم الأنشطة. حجز آمن عبر GetYourGuide.',
    more: 'عرض كل الأنشطة',
  },
} as const;

type Props = {
  query: string;
  locale: 'en' | 'fr' | 'ar';
  items?: number;
  className?: string;
};

/**
 * GetYourGuide activities widget. The partner script in app/layout.tsx only
 * scans the DOM once on first load, so after client-side navigation we load
 * it again when this widget is still empty.
 */
export function GygActivities({ query, locale, items = 3, className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const t = COPY[locale] ?? COPY.en;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const el = ref.current;
      if (!el || el.childElementCount > 0) return;
      const s = document.createElement('script');
      s.src = SCRIPT_SRC;
      s.async = true;
      s.setAttribute('data-gyg-partner-id', GYG_PARTNER_ID);
      document.body.appendChild(s);
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [query, locale]);

  return (
    <section className={`mx-auto max-w-6xl px-4 py-10 ${className}`}>
      <h2 className="font-display text-2xl font-bold text-brand-night">{t.title(query)}</h2>
      <p className="mt-1 text-sm text-brand-night/70">{t.sub}</p>
      <div
        key={`${query}-${locale}`}
        ref={ref}
        className="mt-5 min-h-[200px]"
        data-gyg-widget="activities"
        data-gyg-href="https://widget.getyourguide.com/default/activities.frame"
        data-gyg-partner-id={GYG_PARTNER_ID}
        data-gyg-locale-code={gygLocale(locale)}
        data-gyg-number-of-items={String(items)}
        data-gyg-cmp={`moroccoforyou-${locale}`}
        data-gyg-q={query}
      />
      <p className="mt-4">
        <a
          href={gygSearchUrl(query)}
          target="_blank"
          rel="sponsored noopener"
          className="text-sm font-semibold text-brand-terracotta hover:underline"
        >
          {t.more} →
        </a>
      </p>
    </section>
  );
}
