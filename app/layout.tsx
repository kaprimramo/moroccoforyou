import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SITE_URL } from '@/lib/i18n';
import { GoogleAnalytics } from '@next/third-parties/google';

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

const LANG_DIR_BOOTSTRAP = `(function(){try{var p=location.pathname;var l=(p==='/ar'||p.indexOf('/ar/')===0)?'ar':(p==='/fr'||p.indexOf('/fr/')===0)?'fr':'en';var e=document.documentElement;if(e.lang!==l)e.lang=l;var d=l==='ar'?'rtl':'ltr';if(e.dir!==d)e.dir=d;}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        {/* GetYourGuide Analytics */}
        <script
          async
          defer
          src="https://widget.getyourguide.com/dist/pa.umd.production.min.js"
          data-gyg-partner-id="FMSVUZD"
        />
      </head>
      <body>
        <script dangerouslySetInnerHTML={{ __html: LANG_DIR_BOOTSTRAP }} />
        {children}
        <GoogleAnalytics gaId="G-GM2BJLWEF1" />
      </body>
    </html>
  );
}