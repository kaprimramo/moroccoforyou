import type { Metadata } from 'next';
import { HomeView } from '@/components/views/HomeView';
import { buildMetadata, localBusinessJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'Car Rental Rabat Airport (RBA) & Morocco Trips — MoroccoForYou',
  description:
    'Car rental at Rabat-Salé Airport (RBA) from MAD 250/day, handed over at arrivals. Plus Morocco trips planned with AI: Fes, Chefchaouen, Tangier, the Sahara. WhatsApp booking.',
  path: '/',
  locale: 'en',
});

export default function Page() {
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} id="ld-localbusiness" />
      <HomeView locale="en" />
    </>
  );
}
