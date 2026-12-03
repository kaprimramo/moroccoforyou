import type { Metadata, Viewport } from 'next';
import { SITE_URL } from '@/lib/i18n';
import { RootHtml } from '@/components/RootHtml';

// Root layout for the English pages (the (en) group adds nothing to the URL).
// /fr and /ar have their own root layouts, so each language gets the right
// <html lang> in the HTML itself.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'MoroccoForYou — Tailor-made trips, drivers & car rental in Morocco',
    template: '%s · MoroccoForYou',
  },
  description:
    'Car rental at Rabat-Salé Airport (RBA) and Casablanca Airport (CMN), plus Morocco trips planned with AI and private drivers. WhatsApp booking, EN / FR / AR support.',
  applicationName: 'MoroccoForYou',
  authors: [{ name: 'MoroccoForYou' }],
  formatDetection: { email: false, telephone: false },
  icons: { icon: '/favicon.ico' },
};

export const viewport: Viewport = {
  themeColor: '#0F1B2D',
  width: 'device-width',
  initialScale: 1,
};

export default function EnRootLayout({ children }: { children: React.ReactNode }) {
  return <RootHtml locale="en">{children}</RootHtml>;
}
