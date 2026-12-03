import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/i18n';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        // Explicit allow rules so Search Console cannot misinterpret the
        // default `Allow: /` and report key sections as blocked.
        allow: [
          '/',
          '/blog/',
          '/destinations/',
          '/rent-a-car/',
          '/fr/',
          '/ar/',
        ],
        // Only the API is blocked. /_next/ must stay crawlable: it holds the
        // CSS and JavaScript Google needs to render the pages.
        disallow: ['/api/'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
