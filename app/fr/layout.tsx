import type { Metadata } from 'next';
import type { Viewport } from 'next';
import { SITE_URL } from '@/lib/i18n';
import { RootHtml } from '@/components/RootHtml';

// Root layout for every /fr/* page: sets <html lang="fr"> in the HTML.
// Chrome (Header/Footer/etc) is rendered inside each view via <LocaleShell>.
// See lib/seo.ts for shared schemas.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'MoroccoForYou — Voyages sur mesure, chauffeurs et location au Maroc',
    template: '%s · MoroccoForYou',
  },
  description:
    `Location de voiture à l'aéroport Rabat-Salé (RBA) et à Casablanca (CMN), voyages au Maroc planifiés avec l'IA et chauffeurs privés. Réservation par WhatsApp.`,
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

export default function FrLayout({ children }: { children: React.ReactNode }) {
  return <RootHtml locale="fr">{children}</RootHtml>;
}
