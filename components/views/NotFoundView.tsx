import Link from 'next/link';
import { dict } from '@/lib/dictionaries';
import { destinationPath, homePath, rentACarPath } from '@/lib/paths';
import { LocaleShell } from '@/components/LocaleShell';

import type { Locale } from '@/lib/i18n';

// 404 page, rendered by the not-found.tsx of each root layout
// (app/(en), app/fr, app/ar) in that layout's language.
export function NotFoundView({ locale }: { locale: Locale }) {
  const d = dict(locale);
  const t = d.notFound;
  return (
    <LocaleShell locale={locale}>
      <section className="mx-auto max-w-2xl px-4 py-24 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-terracotta">
          {t.eyebrow}
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold text-brand-night">{t.title}</h1>
        <p className="mt-3 text-brand-night/70">{t.subtitle}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href={homePath(locale)}
            className="rounded-full bg-brand-terracotta px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-night"
          >
            {t.home}
          </Link>
          <Link
            href={destinationPath(locale, 'marrakech')}
            className="rounded-full border border-brand-night/20 px-5 py-2.5 text-sm font-semibold hover:border-brand-terracotta"
          >
            Marrakech
          </Link>
          <Link
            href={rentACarPath(locale)}
            className="rounded-full border border-brand-night/20 px-5 py-2.5 text-sm font-semibold hover:border-brand-terracotta"
          >
            {d.nav.rentACar}
          </Link>
        </div>
      </section>
    </LocaleShell>
  );
}
