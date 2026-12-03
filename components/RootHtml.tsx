import '@/app/globals.css';
import { GoogleAnalytics } from '@next/third-parties/google';
import type { Locale } from '@/lib/i18n';

/**
 * The <html> shell shared by the three root layouts: app/(en), app/fr and
 * app/ar. Each one passes its own locale, so the HTML sent to Google already
 * says lang="fr" / lang="ar" dir="rtl" instead of being fixed by a script.
 */
export function RootHtml({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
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
        {children}
        <GoogleAnalytics gaId="G-GM2BJLWEF1" />
      </body>
    </html>
  );
}
