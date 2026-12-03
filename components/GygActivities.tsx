'use client';

import { useEffect, useRef } from 'react';
import { GYG_PARTNER_ID, gygLocale, gygSearchUrl } from '@/lib/gyg';

const SCRIPT_SRC = 'https://widget.getyourguide.com/dist/pa.umd.production.min.js';

const COPY = {
  en: {
    title: 'Top-rated tours and activities',
    compact: 'Recommended activities',
    partner: 'Partner',
    sub: 'Free cancellation on most experiences. Booked securely on GetYourGuide.',
    more: 'See all activities',
  },
  fr: {
    title: 'Activités et excursions les mieux notées',
    compact: 'Activités recommandées',
    partner: 'Partenaire',
    sub: 'Annulation gratuite sur la plupart des activités. Réservation sécurisée sur GetYourGuide.',
    more: 'Voir toutes les activités',
  },
  ar: {
    title: 'أفضل الجولات والأنشطة',
    compact: 'أنشطة مقترحة',
    partner: 'شريك',
    sub: 'إلغاء مجاني لمعظم الأنشطة. حجز آمن عبر GetYourGuide.',
    more: 'عرض كل الأنشطة',
  },
} as const;

type Props = {
  locale: 'en' | 'fr' | 'ar';
  /** Search term, used by the compact widget and the "see all" link. */
  query: string;
  /**
   * compact: 3 activities for `query`, small block under the Quick answer.
   * auto: GetYourGuide reads the page and picks the activities itself.
   */
  variant?: 'compact' | 'auto';
  className?: string;
};

/**
 * GetYourGuide widget. The partner script in app/layout.tsx only scans the
 * DOM on first load, so after client-side navigation we load it again when
 * this widget is still empty.
 */
export function GygActivities({ locale, query, variant = 'auto', className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const t = COPY[locale] ?? COPY.en;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const el = ref.current;
      if (!el || el.childElementCount > 0) return;
      // Two widgets on one page share a single rescan.
      const w = window as unknown as { __gygRescan?: number };
      if (w.__gygRescan && Date.now() - w.__gygRescan < 3000) return;
      w.__gygRescan = Date.now();
      const s = document.createElement('script');
      s.src = SCRIPT_SRC;
      s.async = true;
      s.setAttribute('data-gyg-partner-id', GYG_PARTNER_ID);
      document.head.appendChild(s);
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [query, locale, variant]);

  if (variant === 'compact') {
    return (
      <aside
        aria-label={t.compact}
        className={`not-prose mt-8 rounded-2xl border border-brand-night/10 bg-white/70 p-4 ${className}`}
      >
        <p className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-brand-night/60">
          <span>{t.compact}</span>
          <span className="font-normal normal-case tracking-normal">{t.partner} · GetYourGuide</span>
        </p>
        {/* Height reserved up front so the article does not jump when the widget loads. */}
        <div
          key={`compact-${query}-${locale}`}
          ref={ref}
          className="mt-3 min-h-[320px] sm:min-h-[260px]"
          data-gyg-widget="activities"
          data-gyg-href="https://widget.getyourguide.com/default/activities.frame"
          data-gyg-partner-id={GYG_PARTNER_ID}
          data-gyg-locale-code={gygLocale(locale)}
          data-gyg-number-of-items="3"
          data-gyg-cmp={`moroccoforyou-top-${locale}`}
          data-gyg-q={query}
        />
      </aside>
    );
  }

  return (
    <section className={`mx-auto max-w-6xl px-4 py-10 ${className}`}>
      <h2 className="font-display text-2xl font-bold text-brand-night">{t.title}</h2>
      <p className="mt-1 text-sm text-brand-night/70">
        {t.sub} <span className="text-brand-night/50">({t.partner})</span>
      </p>
      <div
        key={`auto-${locale}`}
        ref={ref}
        className="mt-5 min-h-[300px]"
        data-gyg-widget="auto"
        data-gyg-partner-id={GYG_PARTNER_ID}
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
