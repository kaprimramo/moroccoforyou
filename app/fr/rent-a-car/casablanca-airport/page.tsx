import type { Metadata } from 'next';
import { RentACarView } from '@/components/views/RentACarView';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Location de voiture aéroport de Casablanca (CMN)',
  description:
    'Location à l’aéroport de Casablanca (CMN) dès 250 MAD/jour. Accueil 24/7, kilométrage illimité, annulation gratuite 48 h.',
  path: '/rent-a-car/casablanca-airport/',
  locale: 'fr',
});

export default function Page() {
  return <RentACarView locale="fr" />;
}
