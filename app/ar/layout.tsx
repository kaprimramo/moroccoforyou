import type { Metadata } from 'next';
import type { Viewport } from 'next';
import { SITE_URL } from '@/lib/i18n';
import { RootHtml } from '@/components/RootHtml';

// Root layout for every /ar/* page: sets <html lang="ar"> in the HTML.
// Chrome (Header/Footer/etc) is rendered inside each view via <LocaleShell>.
// See lib/seo.ts for shared schemas.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'MoroccoForYou — رحلات مخصصة وسائقون وتأجير سيارات في المغرب',
    template: '%s · MoroccoForYou',
  },
  description:
    'تأجير السيارات في مطار الرباط-سلا (RBA) ومطار الدار البيضاء (CMN)، ورحلات في المغرب مخططة بالذكاء الاصطناعي مع سائقين خاصين. الحجز عبر واتساب.',
  applicationName: 'MoroccoForYou',
  icons: { icon: '/favicon.ico' },
  verification: {
    other: {
      'p:domain_verify': ['f7c5b602d0c7d2b75897061267efa5dc'],
    },
  },
};

export const viewport: Viewport = {
  themeColor: '#0F1B2D',
  width: 'device-width',
  initialScale: 1,
};

export default function ArLayout({ children }: { children: React.ReactNode }) {
  return <RootHtml locale="ar">{children}</RootHtml>;
}
