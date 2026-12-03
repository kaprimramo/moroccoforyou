import type { Metadata } from 'next';
import { InfoPageView } from '@/components/views/InfoPageView';
import { INFO_PAGES, INFO_PAGE_PATHS } from '@/lib/info-pages';
import { buildMetadata } from '@/lib/seo';

const PAGE = 'privacy' as const;
const LOCALE = 'fr' as const;

export const metadata: Metadata = buildMetadata({
  title: INFO_PAGES[PAGE][LOCALE].metaTitle,
  description: INFO_PAGES[PAGE][LOCALE].metaDescription,
  path: INFO_PAGE_PATHS[PAGE],
  locale: LOCALE,
});

export default function Page() {
  return <InfoPageView page={PAGE} locale={LOCALE} />;
}
