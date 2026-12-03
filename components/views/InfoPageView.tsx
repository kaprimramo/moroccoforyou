import Link from 'next/link';
import { dict } from '@/lib/dictionaries';
import { localizedUrl, SITE_URL, type Locale } from '@/lib/i18n';
import { homePath } from '@/lib/paths';
import { renderRichText } from '@/lib/rich-text';
import { INFO_PAGES, INFO_PAGE_PATHS, INFO_PAGES_UPDATED, type InfoPageKey } from '@/lib/info-pages';
import { breadcrumbJsonLd, LOCAL_BUSINESS_ID } from '@/lib/seo';
import { stripInlineHtml } from '@/lib/inline-html';
import { JsonLd } from '@/components/JsonLd';
import { LocaleShell } from '@/components/LocaleShell';
import { WhatsAppCTA } from '@/components/WhatsAppCTA';

const SCHEMA_TYPE: Record<InfoPageKey, string> = {
  about: 'AboutPage',
  contact: 'ContactPage',
  privacy: 'WebPage',
};

const WA_LABEL: Record<Locale, string> = {
  en: 'Message us on WhatsApp',
  fr: 'Nous écrire sur WhatsApp',
  ar: 'راسلنا عبر واتساب',
};

const DATE_LOCALE: Record<Locale, string> = { en: 'en-GB', fr: 'fr-FR', ar: 'ar-MA' };

export function InfoPageView({ page, locale }: { page: InfoPageKey; locale: Locale }) {
  const c = INFO_PAGES[page][locale];
  const path = INFO_PAGE_PATHS[page];
  const url = localizedUrl(locale, path);
  const updated = new Date(INFO_PAGES_UPDATED).toLocaleDateString(DATE_LOCALE[locale], {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <LocaleShell locale={locale}>
      <JsonLd
        id={`ld-${page}`}
        data={{
          '@context': 'https://schema.org',
          '@type': SCHEMA_TYPE[page],
          name: c.title,
          description: c.metaDescription,
          url,
          inLanguage: locale,
          dateModified: INFO_PAGES_UPDATED,
          about: { '@id': LOCAL_BUSINESS_ID },
          isPartOf: { '@type': 'WebSite', url: SITE_URL, name: 'MoroccoForYou' },
          ...(page === 'about'
            ? {
                mainEntity: {
                  '@type': 'Person',
                  name: 'Omar L.',
                  description: stripInlineHtml(c.intro),
                  worksFor: { '@id': LOCAL_BUSINESS_ID },
                },
              }
            : {}),
        }}
      />
      <JsonLd
        id={`ld-breadcrumb-${page}`}
        data={breadcrumbJsonLd([
          { name: dict(locale).notFound.home, url: localizedUrl(locale, '/') },
          { name: c.title, url },
        ])}
      />

      <nav aria-label="Breadcrumb" className="mx-auto max-w-3xl px-4 pt-6 text-sm text-brand-night/60">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href={homePath(locale)} className="hover:underline">
              {dict(locale).notFound.home}
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="font-medium text-brand-night">{c.title}</li>
        </ol>
      </nav>

      <article className="mx-auto max-w-3xl px-4 py-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-terracotta">{c.eyebrow}</p>
        <h1 className="mt-2 font-display text-4xl font-bold leading-tight text-brand-night">{c.title}</h1>
        <p className="mt-2 text-xs text-brand-night/60">
          {c.updatedLabel}: <time dateTime={INFO_PAGES_UPDATED}>{updated}</time>
        </p>
        <p className="mt-6 text-lg leading-relaxed text-brand-night/85">{renderRichText(c.intro, 'intro')}</p>

        {c.sections.map((s, i) => (
          <section key={s.heading} className="mt-10">
            <h2 className="font-display text-2xl font-bold text-brand-night">{s.heading}</h2>
            {s.paragraphs.map((p, j) => (
              <p key={j} className="mt-3 leading-relaxed text-brand-night/80">
                {renderRichText(p, `s${i}p${j}`)}
              </p>
            ))}
          </section>
        ))}

        {page !== 'privacy' && (
          <div className="mt-10">
            <WhatsAppCTA message="Hi MoroccoForYou!" label={WA_LABEL[locale]} />
          </div>
        )}
      </article>
    </LocaleShell>
  );
}
